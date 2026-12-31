# [30960] Ladders and Party Following

Ladders use their own movement callbacks, beyond the [blocked-cell classification](runtime.md#30924). These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `397b8a3c3f9d6dcac46410890519a7ddf9d87af8`. No retail movement or timing test was run.

<!-- illustration:bof3-steel-grave-ladder -->
![Ryu, Momo and Rei stand in an industrial room with a ladder on the right wall.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiEYPv8EodnNBaYkWmM9M8Uc68GhTV8_DJrfdkDg8gT-fuvb3wbgmWdoX6Wy5lqlCg2FRcL-duSE_yOPOn2QSI_7awP1Sq_N5VRDSYfpJihlfhKjysMJZCwxgHc1xlHHs0nxHHxj8wlxgBXOrNIwB73gsKJuU3svDKLgcVl496SyzhBpp9vzjZAbzfc/s1440/ULES00193_00802.jpg)

*Ryu, Momo and Rei in Steel Grave's control room, beside a wall-mounted ladder.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game imagery, credited by the source page); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Individual screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-part-33.html).
<!-- /illustration:bof3-steel-grave-ladder -->

## [30961] Mounting, climbing and dismounting

The leader and follower tables share four actor steps: grab, mount, active climbing and dismount. The active step uses different callbacks for the leader and followers. The actor's `header.step` selects this outer state; `vars[0]` selects a substep during mounting or dismounting. They are separate indexes. [Leader table][tables], [follower table][follower-table], [dispatchers][ladder].

| Sequence | Substeps |
| --- | --- |
| Mount | Start approach, approach, turn, wait for turn animation, lower to the hold position |
| Dismount | Begin, rise to the ground ahead, start exit, complete exit |

The mounting turn flips facing after its four-request counter. Other transitions wait for a timer or animation result. These callback counts are not elapsed seconds or a universal frame rate. Completing the ordinary exit clears velocity and returns the actor to walking. [Mount and dismount wrappers][ladder], [turn and movement helpers][start].

## [30962] Input order and vertical movement

The leader's active callback checks Up first, Down second, then the configured `FIELD_INPUT_INTERACT` mask. Holding more than one of these inputs therefore follows that order. Interact selects jump-off; it is not assigned a fixed controller button here. Scroll updates have their own lock and area-entry checks. [Active callback][input].

`Area_ClimbUp` adds **16 internal z units** on each call. It samples the ground ahead and enters dismount step 3 when the signed integer z reaches or exceeds `ground - character hold offset`. The subsequent rise handles reaching the ground surface. `Area_ClimbDown` subtracts 16, samples the current x/y, and returns to walking only when z is **strictly below** that ground sample; it then snaps z to the sample. Equality alone does not take that downward completion branch. [Up and down helpers][vertical], [height reader](runtime.md#30925).

Mount lowering and dismount rising use a separate character-indexed rise-step table. Its nonzero entries are 32 or 48, rather than the active-climb increment of 16. Another character-indexed table supplies the hold offsets. Neither table is an Agility statistic or a measurement in screen pixels. The character-ID rows have not been compared with other releases. [Consumers][start], [tables at `0x80181B70` and `0x80181B88`][height-tables].

## [30963] Jumping off changes the movement path

`Area_ClimbJumpOff` flips facing with XOR 4, selects a facing-dependent jump animation, restores the actor's palette row and clears velocity. It sets gravity to **-8**, actor mode 2, the party jump step and its fall substep. This hands control to the jump path; it does not simply run the downward ladder callback faster. The constant is an internal acceleration field, not a physical unit or a complete trajectory. [Jump-off helper][jump].

## [30964] Followers compare height with another party member

The follower reads the party-member index from `vars[3]`. When that member's field-mode byte is 3, it compares signed integer z values:

| Height difference | Follower action |
| --- | --- |
| Absolute difference at most 128 | No up, down or jump-off call in this switch |
| At least 129, followed member higher | Climb up |
| At least 129, followed member lower | Climb down |

Outside mode 3, a lower followed member selects jump-off; equal or greater height selects climbing up. The action enum gives up/down/jump-off values 0/1/2. The close-spacing branch produces 3, which has no case in this switch. [Follower consumer][follower], [action values][actions].

`Party_LadderTransitUpdate` writes field mode 3 while dispatching its ladder transit. That field-mode byte is separate from an actor's `header.mode`, outer climb step and mount substep. The observed threshold is in internal height units, not 129 pixels or a fixed number of animation frames. [Transit writer][transit], [follower reader][follower].

## [30965] Route references and remaining work

SLTE's Steel Grave walkthrough describes ladders between the exterior route and the room behind Momo's breakable door. RRPG independently describes that underground door and its equipment reward route. These player references help identify the pictured place; they do not verify the USA callbacks against their played editions. [SLTE / ArrPeeGeeZ][route], [RRPG's Japanese route][rrpg].

Still open: complete entry-cell classification, all ladder types and area overrides, character-ID mapping for every geometry-table row, original movement traces and regional/PSP equivalents. Findings `MAPRT-013` through `MAPRT-016` retain the inspected scope.

[Map index](index.md) | [Height and camera](runtime.md) | [Live map changes](live-changes.md) | [Research register](../research/index.md#32502) | [Master index](../master-index.md)

[tables]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/game/00/data.c#L3061-L3073
[follower-table]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/game/00/data.c#L3237-L3239
[ladder]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/collision/area_climb_ladder.c#L4-L127
[start]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/collision/area_climb_start.c#L17-L271
[input]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/collision/area_climb_ladder.c#L72-L85
[vertical]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/collision/area_climb_start.c#L274-L335
[height-tables]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/actor/task/actor_owner_run.c#L2231-L2239
[jump]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/collision/area_climb_start.c#L337-L359
[follower]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/collision/area_climb_follower.c#L11-L52
[actions]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/include/area/area.h#L565-L570
[transit]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/party/party/party_script_walk.c#L373-L380
[route]: https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-part-33.html
[rrpg]: https://rrpg.jp/breath_of_fire_3/chart_6.html
