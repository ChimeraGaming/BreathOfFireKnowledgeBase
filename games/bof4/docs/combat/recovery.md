# [41210] Guard, KO Marks and Recovery

plaught-armor's USA `SLUS_013.24` notes and Odin helpers at `8906ac0` distinguish original battle fields from optional recovery changes. Original routine descriptions are attributed source observations; no battle or port was run. [Battle notes][battle], [KO helper][ko], [Guard helper][guard].

## [41211] A KO mark is a maximum-HP penalty field

Character records at `0x8011A94C`, stride `0x98`, contain base maximum HP at `+0x5C`, effective maximum HP at `+0x38`, current HP at `+0x14` and a u8 mark count at `+0x83`. The notes describe a count capped at five.

The stat rebuild copies base stats, then takes `floor(base maximum HP/10)*marks` from maximum HP and clamps current HP to the result. Division precedes multiplication: base 109 and five marks give a deduction of 50. This is the penalty term, not a complete formula for all equipment/stat effects. [KO section][battle], [field constants][ko].

## [41212] Several native paths can add a mark

| USA source locator | Attributed path |
| --- | --- |
| BTLEND `0x801CDCA0` | A member still at zero HP after battle gets 1 HP, clears record `+0x12` bit `0x8000` and gains a mark |
| Battle overlay `0x801ABD48` | Another battle-end path |
| Battle overlay `0x801B3058` | Revival path associated with `0x8011DEEC & 0x400000` |
| Round overlay `0x801DC658` | Action sub-operation that costs maximum HP |
| GAME overlay `0x80195210` | Inn clearing path |

The round cost uses the combatant's own count at `+0x11F`, or enemy `+0x155`. A mark therefore must not be treated as a simple lifetime death counter. The notes associate mark changes with `RECOMPUTE`, `0x801961B4`, which rebuilds the six indexed party records. Exact callback bodies and all other reset paths remain outside this inspected source. [KO section][battle], [rebuild and party constants][game].

## [41213] Camp/off recovery is a port option

The `inn` setting leaves the helper's extra clearing inactive. `camp` calls `clear_marks(true)` from the camp-menu tick: it clears each occupied party record's marks and adds back `base/10*marks` to effective maximum HP. It does not write current HP, so a restored maximum is not a full heal.

`off` clears marks before calling the original rebuild, without doing that immediate add-back. The rebuild then supplies the new effective stats. These paths inspect six party-slot indices at `0x8011AD88`, skipping `0xFF`; that is distinct from applying a change to every character record. [`recompute`, `clear_marks`][ko], [`camp_tick`][camp].

## [41214] Guard's command and active flag differ

The source describes Guard command 2 setting mask `0x0001` in combatant u16 `+0x134` at round start. The round-end routine at `0x801D24E0`, overlay `0x34`, clears it with commands. Damage consumers use that flag; [enemy-skill learning](learning.md#41261) separately tests a command byte. Those fields must not be substituted for each other. [Guard notes][battle], [hook constants][guard].

## [41215] Optional Guard AP uses a before/after check

With `guard_ap` enabled, the helper snapshots the first three combatants' Guard flags, calls the original round-end routine and then accepts a member only when the flag was set before, is clear afterward and current HP is nonzero.

It requests `ceil(maximum AP/5)` and caps the result at maximum AP, then writes the greater of that result and prior AP. For ordinary representable inputs, maximum AP 11 and current AP 3 become 6; already-above-maximum AP is not reduced. AP and maximum AP are u32 fields at combatant `+0xB4` and `+0xD8`. This regeneration is a port feature, not an original Guard reward. [`round_end`][guard].

## [41216] Keep recovery systems separate

KO penalties, ordinary [HP regeneration](status.md#41243), Guard AP and [level-up growth](rewards.md#41296) have different consumers. Their original/optional boundaries also differ. Complete physical-damage arithmetic, every revival/reset caller, regional behavior and combinations of edited values remain open.

[Combat](index.md) | [Save record widths](../save-data/index.md#41902) | [Source credits](../credits/index.md) | [Master index](../master-index.md)

[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
[ko]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/ko_loss.odin
[guard]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/guard.odin
[camp]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/camp_menu.odin
[game]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/game.odin
