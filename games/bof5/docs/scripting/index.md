# [52000] Events and Runtime State

This chapter documents The Bozos' existing USA `SLUS-20499 v1.00` runtime research at `d96abd4`. Its host readers and comments reveal useful structures. They are not an independently reconstructed complete event engine.

## [52001] Story-flag words

The bot's `flag` branch reads a word at EE address `0x00766AC0 + 4*(n >> 5)` and selects bit `n & 31`. The source attributes this bank to `Sce_flag_chk`. Bit zero is the least significant bit of a word in that implementation. [Pinned `bofdq_bot.cpp`](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_bot.cpp).

The command is a debugging mutation that skips the original event's work. Setting a bit through it does not reproduce an event's items, dialogue, actors or other conditions. The command's accepted input and host address checks also do not establish the original bank's capacity.

The [colony entrance](../fairy-colony/index.md#51802) supplies one concrete association. No global quest-bit catalogue or raw-save mapping is inferred.

## [52002] Area state and collision readers

| USA EE address | Meaning in the inspected host reader |
| --- | --- |
| `0x0076D380` | Current area, read as u16 |
| `0x0076D390` | Pointer to the area header |
| `0x007FCC10` | Collision vertex pointer |
| `0x007FCC14` | Vertex count |
| `0x007FCC18` | Collision segment pointer |
| `0x007FCC1C` | Segment count |

The navigation reader treats vertices as eight-byte x/z float pairs. A segment is eight bytes: two u16 vertex indices followed by a u32 kind. It classifies selected wall, door and exit kinds for its own pathfinding. This is a two-dimensional navigation view, not a complete model, floor-height or collision-response format. [`loadNav`, `isWall`, `isDoor`](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_bot.cpp).

The reader's 20,000-entry rejection threshold is a host guard. It is not evidence that the original game format has that maximum.

The [map reference](../maps/index.md) follows segment-kind consumers, direct warp fields and the native warp-call boundary. [Pixel Navigator's Android reader](../maps/tracking.md) adds a separate field/battle snapshot consumer.

## [52003] Direct and conditional warp records

The area header's first pointer leads to sixteen-byte warp entries in this reader. The first word can name a direct area. When bits 12-15 of that word equal `0xF`, its low twelve bits instead index a conditional list through the header's `+0x44` pointer.

The source describes each conditional record as `0x14` bytes: a scenario flag at `+0x00`, area at `+0x04`, and arrival data beginning at `+0x08`. A flag word of `0xFFFFFFFF` ends the list. The comments associate the original `Pl_warp_set` path with taking the first satisfied condition. [`warpDestinations`](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_bot.cpp).

The bot deliberately enumerates candidate areas rather than reproducing that first-true selection. It also stops after sixteen records as a guard. Neither behavior should be copied into a claim about the original event engine.

## [52004] Keep saved and live coordinates separate

The story bank, area state, player positions and `Save_work` base are independently named runtime locations. The [enemy-identity reference](actors.md) distinguishes loaded definitions, status copies and battle units. The [raw save table](../save-data/index.md) uses a file buffer with its own origin. Similar spacing or matching field names are useful comparison leads, not proof of a whole serialization mapping.

Needed next: original flag-check/set callers, conditional arrival-field types, invalid-index behavior, area-header revision differences and the copy/merge paths used by SOL. No game file, original collision mesh or runtime trace was processed here.

[Colony research](../fairy-colony/index.md) | [Technical reference](../technical/index.md) | [Master index](../master-index.md)
