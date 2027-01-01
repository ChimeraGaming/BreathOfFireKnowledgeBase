# [31500] Dragon Transformations

Ryu uses Accession to combine genes and select a dragon form. This chapter separates player-reference information from implementation observations. Gene names differ between localizations, so compare the effect and acquisition context rather than assuming that translated names identify different mechanics.

<!-- illustration:bof3-rpgfan-dragon-egg-gang -->
![Ryu fights in dragon form beside the party against Egg Gang. The move name Magic Ball is on screen.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-033.jpg)

*Ryu fights in dragon form beside the party against Egg Gang. The move name Magic Ball is on screen.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-dragon-egg-gang -->

<!-- illustration:bof3-botaoka-egg-company -->
![A large group of エッグカンパニー (Egg Gang) uses マジックボール (Magic Ball). ニーナ and モモ are down. The hero is named オボカタ here.](https://assets.st-note.com/img/1771827552-TCMPsL4nR097EzFlZY8wtBug.png?width=1200)

*A large group of エッグカンパニー (Egg Gang) uses マジックボール (Magic Ball). ニーナ and モモ are down. The hero is named オボカタ here.*

Japanese PlayStation version. Capcom (game imagery); ぼたおか (PS1版【ブレスオブファイアIII】振り返るプレイ日記2). [Source](https://note.com/quirky_mimosa779/n/n3fede5319a16).
<!-- /illustration:bof3-botaoka-egg-company -->

<!-- illustration:bof3-rpgfan-dragon-tankbot -->
![Ryu fights TankBot and two Thrashers in dragon form. Only Ryu is listed in the party display.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-036.jpg)

*Ryu fights TankBot and two Thrashers in dragon form. Only Ryu is listed in the party display.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-dragon-tankbot -->

<!-- illustration:bof3-botaoka-dolphin-battle -->
![The hero fights かんさいイルカ in a blue dragon form, beside ニーナ (Nina) and モモ (Momo).](https://assets.st-note.com/img/1771827549-tvHVspS4yDOlXC1amcbxUj7P.png?width=1200)

*The hero fights かんさいイルカ in a blue dragon form, beside ニーナ (Nina) and モモ (Momo).*

Japanese PlayStation version. Capcom (game imagery); ぼたおか (PS1版【ブレスオブファイアIII】振り返るプレイ日記2). [Source](https://note.com/quirky_mimosa779/n/n3fede5319a16).
<!-- /illustration:bof3-botaoka-dolphin-battle -->

## [31501] Using Accession

Select up to three acquired genes. The chosen genes determine the initial AP cost and resulting form. Maintenance consumes AP on later eligible turns. The inspected US round-end routine rounds half the initial cost upward and skips the new-form step; see [AP costs and maintenance](selection.md#31521) for its exact payment and reversion conditions. [Japanese player reference](https://rrpg.jp/breath_of_fire_3/dragon.html).

<!-- illustration:bof3-gameplay-01049 -->
![The Accession screen puts acquired genes on a selectable grid, with a separate AP readout.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHqTx8wYXtIPViSfJDlIl5EpUK-TcVtp8uMicQIUoGAD8xOExZ39shlr1oOFCjanSI2csqlW35mE7xuRSl39eIDePJ16hmS88x0zUPFK5_hB1xH-_1prheglOEdi5E1S4oo7PqiQ0A1RYS9YNbLeF8bYJRDRKUTxnkuB8BHe-Xl8eiJWl3CSiijBVk/s1440/ULES00193_01049.jpg)

*The Accession screen puts acquired genes on a selectable grid, with a separate AP readout.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-dragon.html).
<!-- /illustration:bof3-gameplay-01049 -->

<!-- illustration:bof3-botaoka-gene-select -->
![フレイム (Flame) is selected on the same gene grid. The text says that it adds the fire attribute.](https://assets.st-note.com/img/1771827552-MZrRAoCYXefP0bnTp8KsghN7.png?width=1200)

*フレイム (Flame) is selected on the same gene grid. The text says that it adds the fire attribute.*

Japanese PlayStation version. Capcom (game imagery); ぼたおか (PS1版【ブレスオブファイアIII】振り返るプレイ日記2). [Source](https://note.com/quirky_mimosa779/n/n3fede5319a16).
<!-- /illustration:bof3-botaoka-gene-select -->

For the inspected US source, the menu has three selection slots and adds the chosen genes' cost-table entries. Special recipes are checked before the ordinary affinity-based forms. [Source: `battle_gene_menu.c`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c).

## [31502] Gene reference

The names and ID order below follow the US source header. The AP values agree between its cost table and the Japanese player guide. This source comparison does not establish that every regional implementation is identical.

| US ID | Gene | Listed AP |
| --- | --- | ---: |
| 00 | Flame | 5 |
| 01 | Frost | 5 |
| 02 | Thunder | 5 |
| 03 | Shadow | 5 |
| 04 | Radiance | 5 |
| 05 | Force | 8 |
| 06 | Defender | 8 |
| 07 | Eldritch | 8 |
| 08 | Miracle | 16 |
| 09 | Gross | 8 |
| 0A | Thorn | 8 |
| 0B | Reverse | 3 |
| 0C | Mutant | 3 |
| 0D | ??? | 8 |
| 0E | Trance | 8 |
| 0F | Failure | 1 |
| 10 | Fusion | 16 |
| 11 | Infinity | 40 |

IDs are hexadecimal. Sources: [`GeneId`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/gene.h), [US cost table](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1772-L1774), [RRPG's gene costs](https://rrpg.jp/breath_of_fire_3/dragon.html). `GENE_EMPTY` is `FF`, outside the 18 valid gene IDs. The unnamed gene is represented as `???`.

## [31503] Named combinations

These recipe labels come from the inspected US `DragonForm` definitions. They identify notable required combinations, not a complete enumeration of every valid three-gene selection or every stat variation.

<!-- illustration:bof3-gameplay-01058 -->
![A humanoid Warrior-family form appears in battle. The guide groups its Warrior and Myrmidon examples in one entry.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh1gcI04vcmeittZEkWiAaaBMtqyxgKYS4tXKMOQ91E6-zjHMiAU8cjDwpUGvJ13Bs6TToWCXD-TVuLzX098QDPxoEKgPCWkEeimzyPA6wMhNtLQP6NeowKntbCA-rICtTkj1DtDBxjfkei42RGjoZkpB_3G53j667QDovrKEv82rIRlvEU8M_Jjif9/s1440/ULES00193_01058.jpg)

*A humanoid Warrior-family form appears in battle. The guide groups its Warrior and Myrmidon examples in one entry.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-dragon.html).
<!-- /illustration:bof3-gameplay-01058 -->

<!-- illustration:bof3-botaoka-warrior-form -->
![The hero fights キノコルゲ in a winged dragon form that stands on two legs. ペコロス (Peco) and モモ (Momo) are down.](https://assets.st-note.com/img/1771827550-ms7qPUd8LDIovhCZliJu312p.png?width=1200)

*The hero fights キノコルゲ in a winged dragon form that stands on two legs. ペコロス (Peco) and モモ (Momo) are down.*

Japanese PlayStation version. Capcom (game imagery); ぼたおか (PS1版【ブレスオブファイアIII】振り返るプレイ日記2). [Source](https://note.com/quirky_mimosa779/n/n3fede5319a16).
<!-- /illustration:bof3-botaoka-warrior-form -->

| Required genes | Named form |
| --- | --- |
| Flame + Frost + Thunder | Trygon |
| Miracle + Reverse + Thorn | Wildfire |
| Shadow + Trance | Tiamat |
| Force + Trance | Myrmidon |
| Miracle + ??? | Mammoth |
| Mutant + ??? | Pygmy |
| Infinity + Failure | Failure Kaiser |
| Infinity + Trance + Radiance | True Kaiser |
| Infinity | Berserk Kaiser |
| Failure | Whelp |
| Fusion | Party-dependent hybrid |

Source: [`DragonForm` and recipe dimensions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/gene.h). The [PAL player guide](https://www.rpgsoluce.com/soluces/ps1/bof3/dragons/) independently describes the elemental triple, several special forms, controllable Kaiser combinations and party-dependent Fusion. Its translated names differ from the US labels.

## [31504] Selection and data boundaries

The US source describes 11 predetermined recipe rows and four ordinary base forms. `Battle_PickGeneFormRow` checks the recipe rows in order and calls a separate Fusion selector. A recipe's wildcard slot uses `FF`; it is not another selectable gene. If no predetermined recipe applies, the ordinary form is selected through gene affinity processing.

The same header describes five elemental affinity columns, five stat columns and four ordinary-form affinity columns. These are implementation categories. Do not assume that a UI description such as "stronger" directly identifies one field or a single multiplier. [Header](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/gene.h), [selection routines](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c).

## [31505] Locations and further comparison

The [selection and Fusion notes](selection.md) follow recipe precedence, party eligibility, hybrid row IDs, affinity operations and integer stat scaling.

The [form restoration and action-state reference](restoration.md) traces saved human HP, AP/KO exits, party return, Kaiser control and Weretiger targeting.

Use [RRPG's Japanese guide](https://rrpg.jp/breath_of_fire_3/dragon.html) or the [PAL gene guide](https://www.rpgsoluce.com/soluces/ps1/bof3/dragons/) for localized acquisition directions. They place optional genes across locations such as the gorge, lighthouse, crash site, colony and container yard. A release-specific, internally identified treasure/map database has not yet been established here.

[Playing Breath of Fire III](../walkthroughs/playing.md#32434) shows where each gene lies. All 18 genes are relevant to [Ladon's recruitment](../masters/index.md#31604). For character development, keep master growth separate from transformation multipliers. The chapter has not been checked against original game files, save states or PSP behavior. See [versions](../releases/index.md), [maps](../maps/index.md) and [technical limitations](../limitations/index.md).
