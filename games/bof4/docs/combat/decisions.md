# [41220] Battle State and Enemy Decisions

This reference consolidates plaught-armor's USA PS1 battle research and the comments beside its AI hook. It describes the original paths separately from the port's optional smarter-enemy tiers. No battle was run here.

## [41221] Live battle records

The source identifies the main battle overlay at `0x801AA000` and its round overlay, BTLMOVE, at `0x801CC800`. These addresses can contain different code outside battle.

| Pool or value | USA RAM base | Stride / role |
| --- | --- | --- |
| Party combatants | `0x801C79B8` | Six `0x1A4`-byte records |
| Enemy combatants | `0x801C6EC0` | Six `0x1C8`-byte records |
| Current round action | `0x8011E0C0` | Actor, kind and skill ID |
| Battle phase | `0x8011DED4` | Dispatched by the battle frame path |

The field/save character records are seven `0x98`-byte records elsewhere. They are not these battle pools. Battle initialization copies and recalculates data; editing or naming a field record does not identify the corresponding live combatant. [Battle loop and character notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md), [save records](../save-data/index.md#41902).

## [41222] Original decision sequence

The round calls `0x801D6238` when an enemy's turn is reached. The source describes confusion and blocked-action checks, an encounter-specific script path, a packed action roll and targeting.

The enemy's pattern index at combatant `+0x11C` selects a byte in table `0x801C65A8`. That byte contains four two-bit action choices. Choices distinguish attack, two permission-gated kinds, and a skill sampled from eight slots. A disabled kind falls back to attack rather than being rerolled. [Battle research, Enemy AI](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md), [AI hook's original-path commentary](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/ai.odin).

These are source-described choices, not measured probabilities. No claim about a uniform RNG distribution, every boss's override or all final command outcomes follows solely from four stored slots.

## [41223] Target and modification boundaries

The original targeting path can honor a forced target, choose a lowest-current-HP party member for a flagged enemy, or choose a random standing front member. A later cover check can redirect a single-party target.

The port's `enemy_ai` code hooks that original decision and adds its own rules: smarter targeting, healing, affordability checks, buffs and other tiers. Those features must not be presented as original IV AI. In particular, the port's rule that an unaffordable rolled skill becomes an attack is not established as the original game's rule by that hook. [Original and added paths](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/ai.odin), [battle notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md).

## [41224] Element-rate source reference

The same notes identify original element-rate routine `0x801D4910`. For the four ordinary elements its signed percentage table is `200, 150, 100, 75, 50, 25, 0, -100`; Holy uses a separate table. The routine averages selected elements, with 100 when no ordinary/Holy element bit is set. Negative rate and immunity therefore cannot be treated as ordinary defense percentages. [Element-rate research](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md).

This is a selected consumer reference, not a complete damage formula or a test of every skill. Original battle offsets, port-side AI records and [III's enemy AI](../../../bof3/docs/combat/enemy-ai.md) must remain game-scoped.

[Combat overview](index.md) | [Technical reference](../technical/index.md) | [Master index](../master-index.md)
