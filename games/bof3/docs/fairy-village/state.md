# [1840] Village State and Save Layout

Scope: the US PlayStation source reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. Layout assertions and code consumers were inspected. These offsets are not verified for Japanese/PAL PlayStation releases, PSP saves, emulator wrappers, or arbitrary memory-card containers.

## [1841] Coordinate systems

The source declares a `0x10B0`-byte `SaveData` payload and places it at offset `0x200` inside the game's single save-file frame. Thus `fileOffset = payloadOffset + 0x200` for that frame. The checksum slot is file offset `0x270`, equivalent to payload offset `0x70`. The file-size constant is `0x12B0`; the larger resident work image is `0x1E00`. These are separate lengths. [Source: save constants and frame assertions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save.h), [payload declaration](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h).

An entire memory-card image needs its directory/block allocation interpreted first. Adding `0x200` to an offset in an arbitrary `.mcr`, `.vmp`, or `.psv` file does not identify the correct game payload. A future parser should require an explicit recognized container and exact release scope.

The checksum described by `save.h` sums the payload bytes into a 32-bit accumulator with the checksum halfword zeroed, then keeps the low 16 bits. This is a game save-integrity checksum, not proof of release identity or authenticity. These notes do not change or write a checksum.

## [1842] Persistent fields

All offsets below are relative to the start of `SaveData`. The source's fixed-width types and assertions describe its intended PlayStation layout. Multi-byte PlayStation fields use little-endian storage; use explicit byte reads rather than assuming a host compiler's native structure packing.

| Payload offset | Size | Source field | Inspected use |
| --- | ---: | --- | --- |
| `0x754` | 4 | `battle_count` | Shared counter used by village anchors |
| `0xCD0` | 24 | `fairy_group_timers[6]` | Six 32-bit counters; roles below |
| `0xCE8` | 2 | `fairy_visited_area_id` | Highest previously recorded village area in entry handling |
| `0xCEA` | 1 | `fairy_count` (`s8`) | Food stock in update and UI consumers; header comment calls it population |
| `0xCEB` | 1 | `fairy_job_progress` | Number of available room-type choices, progressed to 10 |
| `0xCEC` | 1 | `fairy_culture` | Culture index, progressed to 7 |
| `0xCED` | 1 | `fairy_job_sum` | Clear-work total written by the job summation routine |
| `0xCEE` | 1 | `fairy_job_target` | Build-work total through the `g_FairyBuildPowerTotal` alias |
| `0xCEF` | 1 | `fairy_return_armed` | Prevents immediate return from the village entry region; armed outside its exit-cell rectangle |
| `0xCF0` | `60 * 8` | `fairy_jobs` | Activity, assignment, task state and battle anchor |
| `0xED0` | `0x40` | `fairy_rooms` | Raw bytes also viewed as eight 8-byte room records |
| `0xF10` | `60 * 5` | `fairy_saved_names` | Five saved name bytes for each possible job/roster row |

[Source: persistent field offsets and assertions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h). Population is computed by counting nonzero `active` bytes over the 60 job records, not by reading `0xCEA`. [Source: population counter](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/shared/Fairy_CountFairies.inc.c).

| Timer | Payload offset | Role established by consumer |
| --- | --- | --- |
| 0 | `0xCD0` | Construction-stage counter advanced by the post-battle routine |
| 1 | `0xCD4` | Population joining anchor |
| 2 | `0xCD8` | Starvation-loss anchor |
| 3 | `0xCDC` | Food update anchor |
| 4 | `0xCE0` | Culture-research anchor |
| 5 | `0xCE4` | Job-research anchor |

[Source: timer consumers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c). See [mechanics](mechanics.md) for the different ways those anchors advance.

The construction counter is reached through the source's pointer from job progress minus `0x1B`, giving payload `0xCD0`. The same [post-battle routine](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_scenario_dispatch.c) advances empty-room research/room anchors. Timer values are not all timestamps with identical behavior.

## [1843] Job records

The record for index `i` begins at payload `0xCF0 + 8*i`, with `0 <= i < 60`.

| Record offset | Type | Meaning and limits |
| --- | --- | --- |
| `+0` | `u8` | `active`; zero is inactive |
| `+1` | `u8` | Assignment: 0 idle, 1 through 8 room slots, 9 hunt, 10 clear, 11 build |
| `+2` | `u8` | `record_state`; exploration state or copy-shop item index depending on assignment |
| `+3` | `u8` | `copy_slot_state`; high nibble copy status, low nibble item category |
| `+4` | `u32` | `progress_anchor`; battle counter stamped by initialization, assignment and task completion |

[Source: asserted job layout](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/fairy.h#L73-L89). Do not confuse assignment values 1 through 8 with room types: they identify slots. The room's separate type byte selects Scholar, Merchant, Inn, Gift, Fortune, Explorer, Antiques, Music, Casino or Copy.

A pending explorer uses states 0 (not yet on the trip), 1 (away), 2 (item attempt) and 3 (nothing found). Copy requests reuse the same record differently. A parser should show the raw bytes and select their interpretation from the room/assignment context rather than globally naming `+2` as an item or result.

## [1844] Room records

`SaveData` declares sixteen four-byte rows for its 64 raw room bytes; the village code views the same storage as eight records with an eight-byte stride. Those descriptions are compatible byte counts. For room `r` in 0 through 7, its record begins at payload `0xED0 + 8*r`.

| Record offset | Read view |
| --- | --- |
| `+0` | Room type |
| `+1` | Subtype |
| `+2` | Style |
| `+3` | Progress level |
| `+4` | 32-bit battle timer |

The header's `FairyBattleSaveWindow` asserts a view beginning at `battle_count`: the first room timer is at view offset `0x780`, which is payload `0xED4`. Room routines advance that pointer by two words per room, confirming the eight-byte stride. [Source: window assertions and room views](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/commu00_00.h), [room timer consumers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L305-L385).

## [1845] Default names and statistics

The `commu00` implementation declares 60 local roster rows of nine bytes: five name bytes followed by four stat bytes. It copies a default name into the matching saved-name row when a fairy joins. The statistics remain in the overlay table; they are not four extra bytes in each eight-byte saved job record. [Source: local roster dimensions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/shared/etc.h), [name copy](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L632-L680).

| Roster byte | Source use established here |
| --- | --- |
| 5 | Hunting production and exploration-loss calculation |
| 6 | Clear/build contribution |
| 7 | Merchant-room weighted progression |
| 8 | Scholar research and copy-shop outcome calculation |

These are observed consumers, not a verified mapping to colored bars or every possible job. A header comment mentions a broader 720-entry roster, while this overlay's actual declaration and initialization contain 60 rows. Do not turn that comment into a claim that 720 fairies can live in the village. The broader archive/table interpretation remains a separate research question. [Source: header comment](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/fairy.h#L21-L28), [local table](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L800-L861).

Default names in the inspected table use `0xFF` padding for short names. Nickname handling needs its own encoding/termination review before a save editor writes those bytes.

## [1846] Transient reports and actors

The source declares separate death and joined lists of twenty bytes, plus 24 two-byte update records. Each update holds a type and a fairy index. These are runtime report queues, not fields within the persistent `SaveData` payload. `Fairy_InitVillage` clears the queue counters during its entry update. [Source: transient declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/fairy.h#L91-L107).

Actor spawning maps roster indices to twenty task slots and uses source-index modulo six to choose a resource ID. Job/room assignment, on-screen actor slot, and nine-byte roster index therefore represent different identities. A viewer should preserve all three when joining state to rendering. [Source: actor setup](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L89-L279).

## [1847] Entry flags and village areas

`WorldMap_RunFairyEntry` selects a destination using the highest set event bit in the inspected range 246 through 255, and stores the return position/area before requesting the village destination. The selected coordinate is fixed by that routine. This is an entry-selection path; it does not alone prove every story prerequisite for unlocking village management. [Source: world-map entry](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/worldmap/world_map_run_fairy_entry.c).

The earlier dolphin scenario includes a distinct scripted transition and sets bit 2 in its scenario flag row after the stream completes. A full unlock account must connect that scenario, later story progression, world-map availability and the management overlay rather than treating one bit as the complete condition. [Source: dolphin sequence](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena07/00/fairy_village_dolphin.c).

## [1848] Safe inspection and outstanding checks

A read-only inspector can report the declared fields with explicit offsets and version scope. It should distinguish raw values from semantic labels, check bounds before every read, reject unrecognized containers, and avoid modifying the source file. Capacity checks must distinguish 60 possible rows from the normal 20-fairy population limit. A structurally readable modified save is not automatically a valid gameplay state.

Still needed: original-file/container fixtures, checksum reproduction on user-supplied saves, full nickname encoding, downstream presentation and script relationships of construction flags, colored-stat labels, complete unlock prerequisites, and cross-release comparisons. The current documentation does not certify a save edit or standalone simulation.

[Back to Fairy Village](index.md) | [Source mechanics](mechanics.md) | [Research findings](../research/index.md#2502)

## [1850] Read-only state inspector

The original module `games/bof3/tools/village-state.mjs` exports `inspectVillageState(input, options)`. It accepts an `ArrayBuffer` or a view backed by an `ArrayBuffer`, including a `Uint8Array`, `DataView`, or Node `Buffer`. It reads a private byte snapshot and does not write, repair, save, upload, or execute the input.

Both options are mandatory:

| Option | Accepted value | Boundary |
| --- | --- | --- |
| `release` | `psx-us-slus-00422` | Declares the inspected source scope; the module cannot authenticate a game or identify a retail revision from the supplied bytes |
| `format` | `payload` | Exactly `0x10B0` bytes, already extracted `SaveData` |
| `format` | `save-frame` | Exactly `0x12B0` bytes with the source-defined `SC` header and payload at `0x200` |

Whole cards, padded single-block exports, PSP saves, `.psv`/`.vmp` wrappers, other regions and automatic format detection are unsupported. Matching a length and `SC` header is insufficient proof of game identity; the release choice remains a declaration by the caller. [Source: frame header writer](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/09/save_card.c#L259-L270).

```javascript
import {inspectVillageState} from './games/bof3/tools/village-state.mjs';

const report = inspectVillageState(userSuppliedBytes, {
  format: 'payload',
  release: 'psx-us-slus-00422',
});
```

The report includes food separately from active population, counters, raw job/room records, and five-byte name arrays without text decoding. Its checksum result compares the stored halfword with the source-defined byte sum. A mismatch becomes a warning so corrupted state can be inspected without changing it. [Source: checksum construction](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_save_slots.c#L52-L113), [load comparison](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_load_game.c).

The inspector preserves unusual values and warns about normal gameplay limits. For example, 21 active records are reported as 21, with a warning about the normal 20-fairy upkeep limit; it does not discard validly bounded rows from the 60-record representation. Raw bytes are evidence, and semantic warnings are a separate layer.

## [1851] Inspector validation

The synthetic tests run with this checked command:

```text
node --test tests/village-state.test.mjs
node --test tests/village-io.test.mjs
```

The suites check distinct little-endian values, the final job/room/name records, both supported formats, the header, an independent checksum vector, checksum mismatch reporting, unsupported release/format, truncated and oversized buffers, whole-card-size rejection, byte offsets in subviews, shared-memory rejection, deterministic results, warning behavior and original-byte preservation. File-wrapper tests verify rejection before a read for invalid declarations or sizes. CLI tests check input preservation, new JSON output, overwrite refusal, spaced paths, invalid options, and malformed files.

Fixtures contain constructed test values, not game assets or user saves. Passing these tests establishes the inspected layout implementation and error handling; an original save comparison remains outstanding.
