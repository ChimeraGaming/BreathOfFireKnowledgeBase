# [50960] Doors, Lifts and Teleporter Triggers

The Bozos' USA `SLUS-20499 v1.00` research identifies several interaction paths. The references below use source pin `d8a149b`; EE addresses describe loaded memory.

## [50961] Lifts and ladders use an interaction

The `exitSegment` commentary distinguishes lift/ladder kinds `0x22NN..0x25NN`, `0x28NN` and `0x29NN` from an ordinary boundary crossing. It associates `Pl_decide_scr_check` with move state `0x0E` for an elevator and `9` for a ladder; the movement ends in a warp. This is attributed native-path research. [`exitSegment`][bot].

## [50962] Teleporters use triangles

The notes place special-triangle pointer/count fields at collision block `0x007FCC10 +0x10/+0x14`. Each eight-byte record has three u16 vertex indices and an attribute at `+7`; byte `+6` remains unspecified. Attributes `0x21..0x24` are associated with `Nearest_poly_attr` (`0x001699D0`) and move state `18`, handled by `plmove_msquare_warp` (`0x0014F8E0`). These triangle attributes are separate from segment-kind words such as `0x21NN`. [Original teleporter observations][notes].

## [50963] A field attack is not a door interaction

The source reports that dungeon CROSS input away from a door can enter `plmove_attack`, which does not call `Pl_map_check`. The bot therefore treats an attack separately from the start of dialogue. Its distance checks, repeated button pulses and waiting periods are host decisions, not original interaction limits. [`talk` and walking branches][bot].

<!-- illustration:bof5-rpgfan-field-strike -->
![Ryu swings his sword at an enemy that sits inside a barrel. The small map reads -1175.0M.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-ss-027.jpg)

*Ryu swings his sword at an enemy that sits inside a barrel. The small map reads -1175.0M.*

Dragon Quarter gallery image; region and revision not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-screenshots/).
<!-- /illustration:bof5-rpgfan-field-strike -->

## [50964] Remaining work

The full native trigger order, height tests, triangle selection, locked-door rules and regional layouts remain open. No collision data or original executable was loaded. The [route-search budget](route-timing.md) concerns a separate enemy system.

[Map records](index.md) | [Event state](../scripting/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[bot]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_bot.cpp
[notes]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L830-L834
