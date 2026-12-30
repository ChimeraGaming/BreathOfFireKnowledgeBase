# [11230] Magic Records and Original Rules

Selected USA SNES consumers described by rages4calm's source at 492eeecab2f93acaf41d04cde1f533c31d5c522a. Spell metadata, original behavior and optional Definitive balance changes have different evidence. These observations do not establish GBA or Japanese-release equivalence.

Contents: [records](#11231), [learned lists](#11232), [commands](#11233), [status thresholds](#11234), [defending](#11235), [other research](#11236), [limits](#11237).

## [11231] Seventeen-byte spell records

The port's draw_magic reader selects a row at CPU $8B:900C + spell_id*17. It rejects IDs at or above decimal 80 before reading the row. These are the fields actually used or identified by that reader:

| Row-relative field | Interpretation in the source |
| --- | --- |
| +$08 bit 0 | Multiple targets |
| +$08 bit 5 | Can target fallen characters |
| +$08 bit 6 | Battle use |
| +$08 bit 7 | Field use |
| +$09 | AP cost byte |
| +$0A bit $40 | Fire label |
| +$0A bit $20 | Ice label |
| +$0E | Required level for the ordinary learned-list test |

The comments identify original targeting consumers at $83:B1C3 and $83:92A3. The panel's FIELD/BATTLE text is a host display: its fallback says BATTLE ONLY whenever bit 7 is clear, even when both use bits are clear. Do not use that fallback as proof that an otherwise invalid record is castable. [Original-code references and draw_magic](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L40).

The same display assigns additional element labels only while Definitive balance is enabled. Those labels must not be inserted into the original game's flag table. [Conditional labels](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L434).

## [11232] A character list is separate from a spell row

draw_magic obtains the character ID from live member +$0E, then uses the low byte at $8B:AF80 + character_id*2 to locate a counted list. It subtracts $80 modulo 256; the count is at $8B:AF7F + that result, followed by spell IDs at $8B:AF80 + that result. This particular reader does not demonstrate a general full-width pointer format.

For ordinary characters, live level at member +$4A must reach the spell row's +$0E value. IDs 1 and 3, Bo and Ox in this USA source, bypass that test and know their full lists. The source identifies the original battle-list decision at $83:CA6C. [List reader](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L434).

The optional balance generator separately locates the Bo/Ox comparisons in field and battle consumers at $80:E0BD/$80:E0C1 and $83:CAA9/$83:CAAD. Its replacement operands remove those exceptions for the altered lists. This is a mod distinction, not a correction to the original learning rule. [Named operands](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/tools/defx/gen_balance.py#L155).

## [11233] Special commands are not all magic lists

The source identifies a separate battle ability-slot table at CPU $83:CB8B: Ryu uses dragons, Gobi fish forms, Karn fusions and Mogu Dig; the other entries use magic. The optional BofDeMoguMagic hook replaces Mogu's command route. An added spell list therefore does not by itself describe Mogu's retail battle command. [Command-table explanation and hook](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L449).

The [Karn fusion reference](fusions.md) separates stored form numbers, battle/field data, member dispatch and the original Shin woods gate from the optional order change.

The level-up message is another separate consumer. The source identifies original CPU $83:D4A1 as naming new spells only for Nina and Deis through tables at $8B:BDEC. Its optional replacement searches altered character lists instead. A message announcing a spell and the menu deciding whether it is learned are distinct paths. [BofDeLearnMsg](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L462).

## [11234] Original status thresholds versus rebalance values

rages4calm's generated operand annotations record two original thresholds. The generator identifies CMP-immediate instructions and reads the old and new operands separately.

| USA SNES instruction address | Source-described comparison | Original threshold | Optional replacement |
| --- | --- | --- | --- |
| $84:D5A5 | Status roll's low nibble below threshold | 6 | 12 |
| $84:D5CE | Corresponding resistant-target path | 4 | 8 |

On the source's model, `success = (random_byte & 15) < threshold`. Uniform low-nibble values would give 6/16 = 37.5% and 4/16 = 25% for the original thresholds. The optional replacements would instead give 75% and 50%. The random generator's distribution was not measured here. [Original/new values](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance_data.c), [instruction types and extraction](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/tools/defx/gen_balance.py#L149).

These constants agree numerically with [Novalia Spirit's reported rates](growth-and-drops.md#11227). The complete original branch selecting the two thresholds, all affected status effects and exceptions remain untraced here. Agreement between rates is not proof of every Wisdom comparison.

## [11235] Defending and optional caster Wisdom are separate

At CPU $84:D21D, the guarded original instructions load target +$78 and compare it with 4. rages4calm identifies the following branch as a 220/256 magic-damage cut for a defending target. BofDeMagicCut optionally routes every magic hit through that step. The cut retains about 85.94% of its input; this is one source-described step, not a complete formula for all incoming magic. [Explanation and hook](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L417), [original instruction guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L910).

BofDeWisdom is also optional. It changes the base damage using the caster's INT and CPU state at $84:D1F1. Its implementation is evidence for that replacement, not evidence that original damage scales by the same rule. The unchanged entry stores base damage from X. [BofDeWisdom](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L398).

## [11236] Other combat research

The Japanese-language SFC guide [攻略大作戦: status and combat](https://way78.com/sfc/1993/bof1/battle.html) discusses derived statistics, defending, elements, ailments and rewards. The [site identifies 和尚油/しゃけ as maintainer](https://way78.com/). It does not identify a tested image or provide instruction traces. Use it as attributed player guidance, not an automatic translation of USA offsets or proof of regional differences.

[Novalia Spirit's guide](https://gamefaqs.gamespot.com/snes/563529-breath-of-fire/faqs/51630) and the [RPGDL research discussion](growth-and-drops.md#11226) supply separate historical work. Their findings retain their original authors' credit.

## [11237] Remaining magic questions

The [status and casting consumers](status-and-casting.md) add selected original status stores, the guarded word AP subtraction and field-menu position tests. Complete spell-effect dispatch, casting order, AP affordability callers, all status selectors, element interactions and version comparisons remain open. The 80-entry bound above belongs to a host reader; it does not prove that every original effect or enemy action is represented by those rows. No battle, rebalance patch or original input was executed.

[Combat index](index.md) | [Growth and drops](growth-and-drops.md) | [Item records](../items/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
