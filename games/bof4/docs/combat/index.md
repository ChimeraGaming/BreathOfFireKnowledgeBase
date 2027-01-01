# [41200] Combat

All ordinary monsters are listed on [Monsters](monsters.md) all skills on [All skills](skills.md), all magic on [All magic](magic.md) and the members on [Characters](characters.md). This overview covers existing US PlayStation combo research. Further references cover [Guard and KO recovery](recovery.md), [skill learning](learning.md), [combo state and substitution](combos.md), [healing amounts and dragon state](healing.md), [accuracy, dodge and critical hits](hits-and-criticals.md), [battle state and enemy decisions](decisions.md), and [dragon HP records and selection](../dragons/index.md).

<!-- illustration:bof4-foulu-zaurus-battle -->
![Fou-Lu hits a Zaurus for 2669 damage in the forest outside his tomb. He has 3381 HP and 364 AP.](https://lparchive.org/Breath-of-Fire-IV/Update%2004/4-Breath_of_Fire_IV_00193.jpg)

*Fou-Lu hits a Zaurus for 2669 damage in the forest outside his tomb. He has 3381 HP and 364 AP.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2004/).
<!-- /illustration:bof4-foulu-zaurus-battle -->

<!-- illustration:bof4-pu2014-foulu-battle -->
![リュウ (Ryu) faces フォウル (Fou-Lu) alone. The source calls it the first battle, which ends after his エバーホワイト in the fifth turn.](https://stat.ameba.jp/user_images/20170103/15/pu2014/23/83/g/o0624035213836898334.gif)

*リュウ (Ryu) faces フォウル (Fou-Lu) alone. The source calls it the first battle, which ends after his エバーホワイト in the fifth turn.*

Japanese version; release not stated. Capcom (game imagery); pu2014 (BOF4\_08\_第四章). [Source](https://ameblo.jp/pu2014/entry-12234159022.html).
<!-- /illustration:bof4-pu2014-foulu-battle -->

## [41201] Combo connection thresholds

Red Herring's [Success Rate note](https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Combos/Success%20Rate.md) includes annotated US battle-overlay instructions. It identifies these threshold constants:

| Connection check | Base threshold | Harmonic Ring modifier shown |
| --- | --- | --- |
| First attack to second | 85 | +10 |
| Second attack to third | 75 | +10 |

The note locates the constants at RAM 0x801B25E8 and 0x801B25D0, with the modifier at 0x801B2620. These addresses belong to a battle overlay. They are not offsets in every BWORLD file; the same overlay can occur at different offsets in different containers.

## [41202] What the shown test establishes

The annotated instruction sequence reduces the random result modulo 100, subtracts the threshold and extracts the sign bit. Its arithmetic test is therefore:

    remainder < threshold

Equality does not produce a negative result. The original note's displayed failure inequality omits equality, so this guide records the assembly-level distinction rather than repeating that incomplete inequality.

The constants are commonly presented as 85% and 75% in the note. Those labels are useful shorthand, but this review did not establish the exact distribution of the generator's remainders, independence between checks, or all conditions for a combo to be attempted. Do not multiply the two nominal rates into a proven three-action success probability without those conditions. Source reading is not a measured combat experiment. [Original research and assembly](https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Combos/Success%20Rate.md).

## [41203] Player use and remaining research

Harmonic Ring affects the documented connection threshold. That finding does not mean every selected action can participate in a combo, or that the ring overrides targeting, turn order, elements or skill-specific eligibility.

Red Herring's [notes repository](../resources/index.md#40202) has broader battle, spell and equipment research. Future consolidation should preserve those individual sources and distinguish engine formulas from UI descriptions and port balance changes. Complete damage, turn order, status, enemy AI and regional comparisons remain open in this guide.

Related: [random encounter checks](../maps/encounters.md), [rewards, steal and drops](rewards.md), [skill learning](learning.md), [combo state and substitution](combos.md), [poison and regeneration](status.md), [enemy decisions](decisions.md), [save stat widths](../save-data/index.md#41902), [overlay identity](../technical/index.md#40603), [source credits](../credits/index.md).

[Return to the master index](../master-index.md)
