# [41250] Accuracy, Dodge and Critical Hits

Red Herring's USA PlayStation notes at `f668731` preserve selected battle instructions. They establish local readers and branches, rather than a complete damage pipeline or a measured hit distribution. RAM addresses below belong to the loaded overlays. [Accuracy and Dodge][accuracy], [Critical Hit][critical], [Melee Formula][melee].

## [41251] Accuracy has a strict comparison

The fragment at RAM `0x801DEF60`, located by the notes at `BIN/BATTLE/BTLMOVE.EMI +0x16F60`, reads accuracy with `lbu` from the selected record's `+0x37`. Its final arithmetic subtracts accuracy from a remainder described as 0-99. The complemented sign-bit result is zero when the remainder is below accuracy; the displayed caller branches on zero toward the hit path. Equality fails that local test. [Instructions and caller][accuracy].

Intervening branches involving character `+0x120 == 8` and status masks `0x0001`/`0x0004` have omitted bodies. The initial byte therefore must not be treated as an unchanged threshold for every status and action. The source's statement that this check follows damage calculation is its ordering observation; the fragment alone does not establish every caller or exact frame timing.

## [41252] Frequent dodge reads the target's status

The enemy fragment at RAM `0x801DED60`, `BTLMOVE.EMI +0x16D60`, uses these fields:

| Read | Local effect shown |
| --- | --- |
| Enemy behavior u16 `+0xAC`, mask `0x2000` | Select threshold 70 instead of zero |
| Enemy status u16 `+0xAE`, mask `0x0004` | Halve that threshold with a right shift, giving 35 |
| Remainder minus threshold | A negative result takes the dodge path; equality does not |

The selected **enemy's** blind status is tested, rather than the attacker's. Action-mask `0x0001` and status-mask `0x4000` branches are also present, with bodies omitted. Thus 70/35 describe this visible path, not a universal miss rate for all attacks. The note's player-dodge section contains no instructions, so it does not establish equivalent party behavior. [Enemy dodge fragment][accuracy].

## [41253] Critical rolls and pending damage differ

The critical-roll fragment at RAM `0x801DF638`, `BTLMOVE.EMI +0x17638`, reads a u8 threshold from selected work `+0x34`. After subtracting it from the modulo-100 remainder, `bgez` takes the noncritical path. The local success condition is again strict: remainder below threshold. The original note labels this as rate/100; exact generator distribution and independence are not established here. [Original roll note][critical].

The separate damage fragment reads u16 attack at `+0x1E` and u16 level at the selected attacker record's `+0xA6`. For the displayed player-attacker branch with positive pending damage, its shifts and additions give:

```text
extra = 10 * (floor(attack / 4) + level)
new_pending_damage = previous_pending_damage + extra
```

The right shift at `0x801D9710` divides the unsigned attack value by four. The result is written at `0x801D9750` to pending change `+0x0C`, not directly to target HP. Surrounding zero/negative-damage and attacker-index branches are incomplete; this is not a rule for every enemy, healing or overflow case. [Critical formula][critical], [surrounding dispatch][melee].

## [41254] Preserve the source disagreement

The dedicated Critical Hit note agrees with the divide-by-four instructions. The Melee Formula page's opening equation omits that division, while its inline comments call the same `srl` operation multiplication by four. Those summaries cannot all describe the displayed operation. This guide follows the instructions for the bounded branch above without silently correcting the original notes. [Both versions of the arithmetic][critical], [conflicting equation and comments][melee].

Still open: omitted status branches, player dodge, complete damage/resistance stages, exact random distribution and final HP application. No PC, regional or edited-stat equivalence is implied.

[Combat](index.md) | [Healing](healing.md) | [Guard and recovery](recovery.md) | [Status](status.md) | [Source credits](../credits/index.md) | [Master index](../master-index.md)

[accuracy]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Accuracy%20and%20Dodge.md
[critical]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Critical%20Hit.md
[melee]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Formulae/Melee%20Formula.md
