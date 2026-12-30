# [32020] Event Flags, Exits and Persistence

Story progress is spread across scenario rows, event bits, treasure markers, script variables and controller state. A flag number without its base array is incomplete. This reference follows Raul Correia and contributors' USA PlayStation `SLUS-00422` reconstruction at `b88c9bb` and the technical wiki at `62ab18d`, inspected on 2026-12-30. These are source observations, not retail save edits or gameplay tests.

## [32021] Contents

- [32022 Stored flag banks](#32022)
- [32023 Bit indexing and row boundaries](#32023)
- [32024 Saving and reset behavior](#32024)
- [32025 Script test context](#32025)
- [32026 Conditional exit records](#32026)
- [32027 Worked Cedar Woods exit](#32027)
- [32028 Chests and search spots](#32028)
- [32029 Treasure and scene relationships](#32029)
- [32030 Sources and limits](#32030)

## [32022] Stored flag banks

All payload offsets below are relative to `SaveData`, whose runtime base is `0x801448D8`. They are not offsets into an entire memory-card image. The [save chapter](../save-data/index.md) explains the single-file frame and wrapper distinction.

| Payload offset | Bytes | USA RAM address | Source field / role |
| --- | ---: | --- | --- |
| `0x000` | `0x10` | Snapshot in the payload | `scene_state`, copied from the live scenario controller |
| `0x020` | 4 | Snapshot in the payload | Four saved script-variable bytes |
| `0x5B0` | `0xA0` | `0x80144E88` | `scene_flag_rows[20][8]`, 64 stored bits per scenario |
| `0x650` | `0x28` | `0x80144F28` | `scene_event_flags`, 40 bytes |
| `0x6EC` | `0x20` | `0x80144FC4` | `search_spot_flags`, searchable-object markers |
| `0x72C` | `0x20` | `0x80145004` | `chest_flags`, chest markers |
| `0x75C` | 4 | `0x80145034` | `chests_opened`, a separate counter |
| `0x760` | 4 | `0x80145038` | `search_spots_found`, a separate counter |

The field positions and sizes have source assertions. The named `g_ChestFlags` and `g_SearchSpotFlags` aliases point into these saved arrays. A counter is not a bit-bank length or a count derived by counting set bits. [SaveData declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h), [scenario row definition](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/scenario/flags.h), [aliases](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/match/bss_aliases.h).

## [32023] Bit indexing and row boundaries

`SYS_TestFlag`, `SYS_SetFlag`, `SYS_ClearFlag` and `SYS_ToggleFlag` select byte `(index & 0xFF) >> 3` and bit `index & 7`. The least significant bit is bit zero. They mask the index to eight bits rather than checking the supplied array's length. Thus index `0x100` aliases index zero; it does not reach a 257th bit. [Flag helpers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/sys/flags/flags.c).

That behavior has two important consequences:

- An eight-byte scenario row has 64 stored bits, but these helpers can address 32 bytes from the supplied base. Index 64 reaches the next row in the declared contiguous layout. At the last row it reaches the following event-bank storage. The helper provides no per-row boundary check.
- The event bank stores 40 bytes, while a call using its base and these helpers can select only its first 32 bytes. This observation does not prove that the remaining eight bytes are unused; direct readers or a different supplied base require their own trace.

`g_SceneFlags` is the pointer to the current scenario row, not a separate saved flag bank. Record a reference as a bank plus row plus bit, or as an exact payload byte/mask. A bare label such as “flag 32” loses the context needed to distinguish scenario progress from chest or event state.

## [32024] Saving and reset behavior

Saved data can still be reset by a specific lifecycle operation. The inspected paths differ:

| Operation | Source-observed effect |
| --- | --- |
| `Scene_Start(n)` | Clears the first four bytes of row `n`, leaves that row's other four bytes untouched in this function, and points `g_SceneFlags` at the row |
| `Scene_ResetEventState` | Replaces event bytes 0-15 with its reset table; leaves event bytes 16-39 untouched in this function |
| `SAVE_BuildSlotImage` | Snapshots the live scenario and four script variables, then copies the full `0x10B0`-byte persistent block into the save work image |
| `SAVE_RunLoadRestore` | Restores the scenario snapshot and four variables, selects the saved scenario's flag-row pointer, and calls `Scene_LoadOverlay` |

The load restore calls the overlay loader rather than `Scene_Start`, so these two paths must not be treated as the same flag reset. The event reset table starts with bytes `08 00 00 0A` and twelve zeros: under the helper's bit order, bits 3, 25 and 27 are set afterward, while the other bits in that first 16-byte range are clear. These are reset values, not established quest names. [Scenario start](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/scene/scene_start.c), [event reset](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/scene/scene_event.c), [`s_EventFlagsReset`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c), [save writer](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_save_slots.c), [load restore](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_load_game.c).

## [32025] Script test context

Setup streams begin with `g_ScriptScenarioId` set to the live scenario ID. Setup control `0xF9` changes this test context to its operand; `0xFA` restores the live ID. A scene-flag condition can therefore refer to a different scenario's saved row. [Setup context and controls](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_setup_script.c).

| Selector | Setup-condition reader | Value-reader behavior for the same selector |
| ---: | --- | --- |
| 2 | `Game_TestSceneFlag`: operand is a bit in row `g_ScriptScenarioId` | `Script_ReadValue`: returns the first 32-bit word at `g_SceneFlags` |
| 9 | `Game_TestScenarioFlag`: tests live `flags_01` bit 0, inverted unless the operand is 1 | Returns that live bit 0 |
| 12 | `Game_TestEventFlag`: operand is a bit in `scene_event_flags` | Returns the event bank's first little-endian 32-bit word |

The selector name alone is insufficient: a condition handler consumes a bit operand, while the value reader can return a whole word. The live controller's `flags_01` is also distinct from the scenario-row and event arrays. [Selector definitions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/script.h), [condition consumers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/progress/game_scenario_tests.c), [value reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/script_read_value.c).

## [32026] Conditional exit records

`Area_RequestLinkAtCell` scans an area's 12-byte exit records from `last_exit` down to zero. Each covers a horizontal span when `mode == 0`, otherwise a vertical span. A normal record names its destination directly. Key `0xFFFF` selects a conditional list using the `index` halfword at exit offset `0x04`.

Each conditional row is ten bytes:

| Row offset | Type | Meaning |
| --- | --- | --- |
| `0x00` | `u16` | Destination area |
| `0x02` | `u16` | Packed destination X |
| `0x04` | `u16` | Packed destination Y |
| `0x06` | `u8` | Saved scenario row |
| `0x07` | `u8` | Bit tested in that row |
| `0x08` | `u8` | Facing/entry flags |
| `0x09` | `u8` | Padding in the source declaration |

Multi-byte record fields use the declared PlayStation little-endian layout. The first counted row with its bit set wins. If none match, the reader uses the next row after the counted rows as the default destination, without testing its flag fields. X and Y become 16.16 positions through `(packed << 8) & 0xFF8000`. [Record declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/game_00.h), [exit consumer](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_link_request.c).

There is a source conflict worth retaining: the pinned wiki's Doors description calls exit `alt` at `0x06` the conditional-list index. The inspected C reader explicitly uses `link->index` at `0x04`. This page follows the actual reader and declaration; it does not silently merge the two descriptions. [Wiki Doors section](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/systems/areas.md#doors).

[Area changes and camp returns](../maps/transitions.md) follow the caller-issued request, entry-byte split, loading gates and saved return consumers after destination lookup.

## [32027] Worked Cedar Woods exit

The reconstructed `AREA006` payload supplies a concrete example. Its exit beginning at cell `(20, 3)` spans two horizontal cells and selects conditional list zero. That list has two counted rows followed by a default:

| Priority | Condition | Destination area | Decoded destination |
| --- | --- | ---: | --- |
| 1 | Scenario row 2, bit 32 set | 12 | `(10, 47)`, facing/entry byte 1 |
| 2 | Scenario row 2, bit 28 set | 11 | Same position and facing |
| Default | Neither counted condition matched | 5 | Same position and facing |

The names in the area enum identify 6 as Cedar Woods where Ryu is found, and 5/11/12 as story variants of the house. These numeric relationships were derived from the public reconstructed table and the reader above, without extracting a game archive. [AREA006 table and count](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area006/13/payload.c), [area IDs](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/map.h).

The corresponding scenario source sets row-2 bit 28 in `Scene_RunFarmReturn`, sub-step 6 when script variable 0 equals `0x11`. `Scene_RunBunyanRecovery`, sub-step 7, sets bit 32 when that variable equals `0x0F`, clears script activity and requests chapter advancement. This connects flag writers to a later exit reader; it is not a claim that either bit alone describes every prerequisite of those scenes. [Scenario 2 writers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena02/00/scene_frame.c#L1624-L1799).

## [32028] Chests and search spots

A chest's three bytes are memory-marker index, item index and category. `Actor_LeaderExamineChest` checks that marker before giving anything. Successful ordinary item insertion sets the marker and increments `chests_opened` when the marker is not `0xFF`; a failed `Item_Add` reports no room and does neither. The zenny branch increments the counter and conditionally marks the chest before awarding `item_index * 40` zenny. Thus the counter and markers have different update rules. [Chest record](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h), [chest consumer](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/task/actor_turn_step.c).

Searchable actors use the separate `search_spot_flags` bank. Setup type 9 supplies the marker index at record byte 8. At spawn, an already marked object is hidden when its option requests removal; otherwise it selects its searched animation, and an integer-aligned object can update its cell code. `Area_SearchGive` sets the marker and increments `search_spots_found` after successful item insertion, while the no-room branch leaves those persistent values unchanged. [Search-object spawn](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/task/actor_spawn_search_spot.c), [grant and finish handlers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/collision/area_climb_ladder.c).

Both grant paths suppress setting a marker whose index is `0xFF`, but they still perform the initial flag lookup with that value. The sentinel must not be described as an unconditional bypass of every flag check. These source branches do not establish the state of bit 255 in every actual save. [Item and reward reference](../items/index.md#31310).

## [32029] Treasure and scene relationships

The early scenario code shows why treasure markers are more than a checklist:

- `Scene_RunBunyanRaid` waits for message request 2, message-state flag bit 1, and chest marker 4. It then advances its controller state; the following sub-step sets bit 6 of the active scenario row.
- `Scene_BeginCubsScene` checks active-row bit 20 before arming its scene, resets script variable 0, selects controller step `0x12`, and sets that bit. This is a directly observed one-time gate within that function, not a complete catalog of Nue quest conditions.

Both routines belong to `SCENA01`; the active-row association follows the scenario start/pointer path. Their function names and story labels are credited to the reconstruction. [Bunyan trigger](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena01/00/bunyan_before_nue.c), [Cubs gate](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena01/00/scenario_triggers.c).

Village construction flags 246-255 already have a separate [source-traced explanation](../fairy-village/mechanics.md#31832). Learned skills, genes and master rewards also have their own consumers in [characters](../characters/index.md), [dragon transformations](../dragons/index.md) and [masters](../masters/index.md). They must not be renamed as one universal quest-bit array.

## [32030] Sources and limits

This consolidates existing reconstructed code and community research. Findings `FLAG-001` through `FLAG-008` record the precise files, methods and limitations in the [finding register](../research/index.md#32502). No game files, private saves, audio or proprietary asset collections were fetched, and no flag was modified.

Remaining gaps include a complete named quest-bit catalog, original-game reproduction of these transitions, identification of every caller/reset, full per-area conditional-exit coverage, and localization/PSP comparisons. The upstream wiki is useful original research but contains narrower or conflicting interpretations; its revision stays attached to each claim. A search result for the historical GameFAQs hacking thread was not treated as reviewed discussion when direct access failed.

[Scripting index](index.md) | [Engine](../engine/index.md) | [Maps](../maps/index.md) | [Save data](../save-data/index.md) | [Credits](../credits/index.md) | [Master index](../master-index.md)
