# [51240] AP, Movement Preview and Turn State

The Bozos' USA `SLUS-20499 v1.00` source identifies the live AP records and the battle work used while moving and acting. Xythar Darkmoon's preserved review supplies a separate player account of movement preview. The cited fragments do not supply a complete integer distance-to-AP formula.

<!-- illustration:bof5-ap-command-list -->
![The list of attacks shows what each one costs in AP. Above are the HP and AP of リュウ (Ryu), ニーナ (Nina) and リン (Lin). The numbers of 999 belong to this picture from PlayStation.Blog and are not normal values.](https://blog.ja.playstation.com/tachyon/sites/7/2016/02/20160217-bof-03.jpg)

*The list of attacks shows what each one costs in AP. Above are the HP and AP of リュウ (Ryu), ニーナ (Nina) and リン (Lin). The numbers of 999 belong to this picture from PlayStation.Blog and are not normal values.*

Japanese promotional image published February 17, 2016; capture build unidentified. Capcom (game image); PS Blog staff (article); PlayStation.Blog (publication). Capturer not named. [Source](https://blog.ja.playstation.com/2016/02/17/20160217-bof/).
<!-- /illustration:bof5-ap-command-list -->

<!-- illustration:bof5-lp-combo-list -->
![The command list shows Fang and Lion Smash at 20 AP each after Snakebite, with a combo bonus of 10%.](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2002/112-112.png)

*The command list shows Fang and Lion Smash at 20 AP each after Snakebite, with a combo bonus of 10%.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Scintilla (Breath of Fire: Dragon Quarter playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2002/).
<!-- /illustration:bof5-lp-combo-list -->

<!-- illustration:bof5-rpgfan-combo-bonus -->
![The battle display shows テラ＝ブレイク with a combo bonus of 40%.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-ss-017.jpg)

*The battle display shows テラ＝ブレイク with a combo bonus of 40%.*

Dragon Quarter gallery image; region and revision not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-screenshots/).
<!-- /illustration:bof5-rpgfan-combo-bonus -->

<!-- illustration:bof5-english-combo-bonus -->
![The battle display shows Twin Wake with a combo bonus of 20%.](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2002/113-113.png)

*The battle display shows Twin Wake with a combo bonus of 20%.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Scintilla (Breath of Fire: Dragon Quarter playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2002/).
<!-- /illustration:bof5-english-combo-bonus -->

## [51241] Current AP is not the only AP value

The source distinguishes these EE locations:

| Location | Meaning in the inspected source |
| --- | --- |
| `0x00765340 + character * 0x118 + 0x1C` | Current AP in the character's live `Save_work` record, u16 |
| Same record `+0x6A` | Maximum AP, u16 |
| `0x002BB144` | Pointer to the currently acting member's `Save_work` record |
| `0x00550F6A` | Turn AP, read as u16; battle-work `+0x8A` |
| `0x00550F00` | Pending walk cost, read as u16; battle-work `+0x20` |

The source comments identify `game00`'s `btl_move_000_20` as rewriting the member's current AP during movement from turn AP minus the pending walk cost. An action's cost is then removed through `ap_set`. Refilling or observing only the character record misses the other value that the movement path can write back. [Field comments, constants and AP branch][cheats]; [runtime notes, Cheats][notes].

These are runtime values. The [raw-save field offsets](../save-data/index.md#51903) choose another byte origin. A symbol's EE address is not a file offset or an interchangeable offset in a memory-card image.

## [51242] Party battle units have their own stride

The same source names a party battle-unit pool at EE `0x005508E0` with three `0x1C0`-byte units. A unit's `+0x16C` points to its `Save_work` record. This differs from the enemy name reader's `0x220`-byte `Bem_w` pool and the `0x118`-byte live status records described in [52041](../scripting/actors.md#52041). Matching field offsets in different record kinds do not make their strides interchangeable. [Party constants and dragon detection][cheats]; [enemy identity reader][text].

## [51243] Dragon form changes the AP path

The comments associate battle flag `0x4000` at EE `0x00550EEC` and party-unit form value 4 with `specal_dragon_dive` and `Battle021_init`, and clearing with `specal_cool_down`. They mention form fields at `+0x114` and `+0x176`.

The actual `dragonRecord` helper requires battle mode 3 and the battle flag, then finds an active party unit with u16 form 4 at `+0x114` and reads its `+0x16C` record pointer. It does not inspect `+0x176`. Keeping the comments separate from the helper's concrete reads avoids adding a condition that the host check does not perform.

The reported dragon action consumes all of Ryu's AP and can act again if AP remains. The port therefore excludes a simultaneously marked dragon from its ordinary infinite-AP refill. That exclusion is a port safeguard around the reported original flow. It is not a retail AP recovery feature or evidence that form markers alone define every transformation condition. [Original-flow commentary and host exclusion][cheats]; [upstream runtime explanation][notes].

## [51244] Battle work exposes menu phases

The source's battle work begins at EE `0x00550EE0`. Its first three bytes describe phase, command/substate and step. The documented trace gives useful checkpoints:

| First three work bytes | Observed checkpoint in the upstream USA trace |
| --- | --- |
| `04 00 02` | Movement phase waiting for input |
| `05 03 01` | Item list waiting |
| `05 00 02` | Level-1 attack/magic list waiting |
| `06 01 00` | Target or placement selection waiting |
| `06 02 00` | Placement accepted |
| `07 .. ..`, then `08 .. ..` | Action and its loop |
| `03 .. ..`, then `04 00 02` | Same unit returning to movement with AP left |

The trace also distinguishes level-list commands 0 through 2, item command 3, Turn End command 6 and retreat command 9. These are selected observed states, not a complete state-machine specification. Item availability, targeting, placement collisions and action effects have additional conditions. [Runtime notes, Spells and items][notes]; [battle-work comments][bot].

The port's scripted policy ends turns under its chosen attack threshold or timeout and applies its own approach distances. Those limits describe that policy, not original movement-radius, AP or action-count caps. [Policy comments and decisions][bot].

## [51245] Player account and remaining formula

Xythar Darkmoon's review describes movement AP as a preview based on displacement, with commitment when an action is taken and an option to reset position. That account agrees with the distinction between current previewed AP and the turn's pending movement value. The review does not identify its regional executable or an integer calculation. [Preserved Video Gamer X review][review].

The original distance calculation, Movement-stat scaling, rounding, collision-adjusted displacement, carryover cap and all EX-turn transitions still need their original routines. A readable AP field and a successful upstream scripted battle are not a complete proof of those rules. No save, executable, card or battle was loaded for this reference.

[Combat and progression](index.md) | [Enemy record identity](../scripting/actors.md) | [Save data](../save-data/index.md) | [Master index](../master-index.md)

[cheats]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_cheats.cpp
[notes]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md
[bot]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_bot.cpp
[text]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_text.cpp
[review]: https://geocities.ws/wik25/~max/vgxbofdq.htm
