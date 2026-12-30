# [41410] Armor Dispatch, Wisdom and Midas' Armor

Red Herring's USA PlayStation notes at `f66873128e54f778d429f16bf950e93d4c0e6964` preserve selected original instructions. plaught-armor's USA `SLUS_013.24` notes at `8906ac0` identify the larger stat-rebuild context. These are different consumers from [junk-smith recipe selection](index.md), with no independent gameplay test.

Contents: [dispatch](#41411), [Wisdom stores](#41412), [Midas gate](#41413), [Midas arithmetic](#41414), [other references](#41415), [limits](#41416).

## [41411] The stat-side armor switch uses IDs 10 through 69

The annotated original entry at RAM `0x80193960` loads the armor ID as an unsigned byte from record `+0x81`, subtracts 10 and accepts that result only when its unsigned value is below 60. Accepted IDs are therefore decimal 10-69 inclusive. IDs below 10 do not pass the test by wrapping into the range. [Armor Side Effect Call][dispatch].

The accepted result is multiplied by four to index a table of 32-bit code addresses at RAM `0x8018D978`. The note places the table at `BIN/SYSTEM/GAME.EMI` file offset `0x978` and the shown dispatcher at file offset `0x6960`. Its word load and indirect jump are dispatch, not a fixed four-byte armor-property record. [Original instructions and locations][dispatch].

plaught-armor identifies this switch within stat rebuild `0x80193950`. The byte ID at field/character `+0x81` must not be confused with the different battle-copy armor byte at `+0x11D` used below. [Stat and battle layouts][battle].

## [41412] Three Wisdom effects store a halfword

| Armor | Decimal ID | Added amount | Original routine RAM | `GAME.EMI` file offset |
| --- | --- | --- | --- | --- |
| Sage's Frock | 38 | 5 | `0x80193AD8` | `0x6AD8` |
| Psychometer | 57 | 20 | `0x80193B88` | `0x6B88` |
| Spirit Armor | 64 | 10 | `0x80193C0C` | `0x6C0C` |

Each shown sequence reads unsigned halfword `record+0x48`, adds its constant and stores a halfword back in a jump delay slot. At that store, the result is the low sixteen bits of the sum. The excerpt itself has no saturation branch. It does not establish whether an earlier or later rebuild step constrains ordinary Wisdom values. [Sage's Frock][sage], [Psychometer][psycho], [Spirit Armor][spirit].

These are stat-rebuild effects. They must not be added on every menu opening or treated as cumulative permanent growth just because the fragment contains an addition. The caller supplies the record being rebuilt; repeated consumer entry is not, by itself, a proved stacking exploit.

## [41413] Midas' Armor checks the battle-copy ID and a signed change

The separate battle fragment at `0x801D9608` reads armor byte `combatant+0x11D` and compares it with `$2E`, decimal 46. It follows a pointer at incoming `a1+0x10` to the HP/AP-change work and reads the signed change word at that work's `+0x0C`.

Only a value greater than zero enters the displayed addition path. Zero and negative values branch to `0x801D9660`, whose subsequent body is not shown in this note. Do not infer a healing payment or every no-op behavior from that absent continuation. [Midas' Armor, annotated fragment][midas].

## [41414] The 25 is added before division by 50

For an ordinary positive damage value `d`, without 32-bit overflow in `d+25`, the shown multiplication by `0x51EB851F`, high-word extraction and signed shifts implement:

    payout addition = floor((d + 25) / 50)

The fragment adds this to the word at RAM `0x8011DF4C`, reached as `0x8011DF30+0x1C`, and stores it back. The note identifies that word as total Zenny payout. It does not write the field wallet directly in the shown sequence. [Original multiplication and store][midas].

| Positive damage | Addition derived from the shown instructions |
| --- | --- |
| 1-24 | 0 |
| 25-74 | 1 |
| 75-124 | 2 |
| 1000 | 20 |

These examples expose an ambiguity in the note's opening description of 2% and 25: the instructions do not add 25 Zenny after taking 2% of damage. They round the positive damage's fiftieth to the nearest integer, with halves upward. The full caller must still establish which damage value is supplied, whether it precedes final HP clamping, and how later reward caps affect the accumulated payout. No extreme signed-word or edited-data safety rule is inferred.

## [41415] Player tables are useful comparisons, with separate limits

Kloud Von Doomegar's FFONLINE armor list, dated June 16, 2007, describes Midas' Armor converting received damage into Zenny without an equation. It also lists Defender as automatically casting Speed and Quicksilver with no additional effect. Those entries disagree with Red Herring's Barrier/Speed assignments; the different claims retain their sources rather than becoming a regional-change claim. [Original credited FFONLINE list][list], [original trigger note][special].

The [earlier trigger comparison](index.md#41405) also retains turn-start versus battle-start wording. None of the fragments on this page resolves that scheduling question. Other displayed weight/equipability lists are not substitutes for the native equipability consumer.

## [41416] Remaining armor and village questions

All dispatcher targets, rebuild caps, armor counterattack scheduling, the complete Midas caller and wallet transfer, regional/PC equivalents and edited-input behavior remain open. The [faerie crop evidence](../fairy-village/index.md) still lacks its full ripening equation and group-selection branches. Neither the small armor fragments nor the crop summary supplies those missing consumers.

The original annotated instruction research is credited to Red Herring. The wider rebuild and overlay context is credited to plaught-armor. FFONLINE hosts Kloud Von Doomegar's separate player list; it is not the author of the instruction research.

[Items and crafting](index.md) | [Battle rewards](../combat/rewards.md) | [Save records](../save-data/index.md) | [Research](../research/index.md) | [Credits](../credits/index.md) | [Master index](../master-index.md)

[dispatch]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Equipment/Armor/Armor%20Side%20Effect%20Call.md
[sage]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Equipment/Armor/Sage%27s%20Frock.md
[psycho]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Equipment/Armor/Psychometer.md
[spirit]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Equipment/Armor/Spirit%20Armor.md
[midas]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Equipment/Armor/Midas%27%20Armor.md
[special]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Equipment/Armor/Ershin%27s%20Special%20Armor.md
[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
[list]: https://history.ffonline.it/guide/BoFIV/1_501/Lista_Armor_-_Breath_of_Fire_IV-it/
