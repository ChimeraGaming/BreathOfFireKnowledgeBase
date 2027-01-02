# [31500] Dragon Transformations

Ryu uses Accession to combine genes and select a dragon form. This chapter separates player-reference information from implementation observations. Gene names differ between localizations, so compare the effect and acquisition context rather than assuming that translated names identify different mechanics.

<!-- illustration:bof3-rpgfan-dragon-egg-gang -->
![Ryu fights in dragon form beside Garr and Rei against Egg Gang. The move name Magic Ball is on screen.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-033.jpg)

*Ryu fights in dragon form beside Garr and Rei against Egg Gang. The move name Magic Ball is on screen.*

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
![リュウ (Ryu) fights かんさいイルカ in a blue dragon form, beside ニーナ (Nina) and モモ (Momo).](https://assets.st-note.com/img/1771827549-tvHVspS4yDOlXC1amcbxUj7P.png?width=1200)

*リュウ (Ryu) fights かんさいイルカ in a blue dragon form, beside ニーナ (Nina) and モモ (Momo).*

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

<!-- illustration:bof3-gameplay-01049-in-31502-japanese -->
![フレイム (Flame) is selected on the grid of genes. The text says that it adds the fire attribute.](https://assets.st-note.com/img/1771827552-MZrRAoCYXefP0bnTp8KsghN7.png?width=1200)

*フレイム (Flame) is selected on the grid of genes. The text says that it adds the fire attribute.*

Japanese PlayStation version. Capcom (game imagery); ぼたおか (PS1版【ブレスオブファイアIII】振り返るプレイ日記2). [Source](https://note.com/quirky_mimosa779/n/n3fede5319a16).
<!-- /illustration:bof3-gameplay-01049-in-31502-japanese -->

<!-- illustration:bof3-gameplay-01049-in-31502-english -->
![The Accession screen puts acquired genes on a selectable grid, with a separate AP readout.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHqTx8wYXtIPViSfJDlIl5EpUK-TcVtp8uMicQIUoGAD8xOExZ39shlr1oOFCjanSI2csqlW35mE7xuRSl39eIDePJ16hmS88x0zUPFK5_hB1xH-_1prheglOEdi5E1S4oo7PqiQ0A1RYS9YNbLeF8bYJRDRKUTxnkuB8BHe-Xl8eiJWl3CSiijBVk/s1440/ULES00193_01049.jpg)

*The Accession screen puts acquired genes on a selectable grid, with a separate AP readout.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-dragon.html).
<!-- /illustration:bof3-gameplay-01049-in-31502-english -->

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
![リュウ (Ryu) fights キノコルゲ in a winged dragon form that stands on two legs. ペコロス (Peco) and モモ (Momo) are down.](https://assets.st-note.com/img/1771827550-ms7qPUd8LDIovhCZliJu312p.png?width=1200)

*リュウ (Ryu) fights キノコルゲ in a winged dragon form that stands on two legs. ペコロス (Peco) and モモ (Momo) are down.*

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

<!-- illustration:bof3-play-frost-in-31505-japanese -->
![リュウ (Ryu) finds the gene アイス (Frost) behind the bush by the house under the bridge at メーカース峡谷 (Maekyss Gorge). モモ (Momo) and ニーナ (Nina) are with him.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1364992976)

*リュウ (Ryu) finds the gene アイス (Frost) behind the bush by the house under the bridge at メーカース峡谷 (Maekyss Gorge). モモ (Momo) and ニーナ (Nina) are with him.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 18日目 「忘れ物の回収を」). [Source](https://labyrinthwalk.no-mania.com/Entry/815/).
<!-- /illustration:bof3-play-frost-in-31505-japanese -->

<!-- illustration:bof3-play-frost-in-31505-english -->
![Ryu finds the Frost Gene behind a bush by the house under the bridge at Maekyss Gorge. Garr and Nina are with him.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj4vQ3dsFTbvP--8Vlmc8dFsvxTPvgXNRtRdMG6xixa-wnqx4gwByibwb7uxdptRYt7DxjKtNzQUDXoCFlOD7migiP0YzVa2Y8TxwA5H1WmYRFNyCUzoSj-SCmk1tjVg9zmxLvBUxv81hVRJzPLyJ2SfeK5ChRl6SuPYLVYiLm3eaoaN_R5YF0LrKgJ/s1440/ULES00193_00391.jpg)

*Ryu finds the Frost Gene behind a bush by the house under the bridge at Maekyss Gorge. Garr and Nina are with him.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-dragon.html).
<!-- /illustration:bof3-play-frost-in-31505-english -->

The HP, breaths and attacks of every form are on [Attacks and HP of every dragon form](forms.md).

The [form restoration and action-state reference](restoration.md) traces saved human HP, AP/KO exits, party return, Kaiser control and Weretiger targeting.

Use [RRPG's Japanese guide](https://rrpg.jp/breath_of_fire_3/dragon.html) or the [PAL gene guide](https://www.rpgsoluce.com/soluces/ps1/bof3/dragons/) for localized acquisition directions. They place optional genes across locations such as the gorge, lighthouse, crash site, colony and container yard. A release-specific, internally identified treasure/map database has not yet been established here.

[Playing Breath of Fire III](../walkthroughs/playing.md#32434) shows where each gene lies. All 18 genes are relevant to [Ladon's recruitment](../masters/index.md#31604). For character development, keep master growth separate from transformation multipliers. The chapter has not been checked against original game files, save states or PSP behavior. See [versions](../releases/index.md), [maps](../maps/index.md) and [technical limitations](../limitations/index.md).

## [31506] ウォリア and カイザー in pictures

The Japanese pictures show the forms in the desert, and the English ones show them in later fights.

<!-- illustration:bof3-form-warrior-japanese -->
![ウォリアドラゴン (Warrior) stands on two legs beside モモ (Momo) and ガーランド (Garr).](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590379)

*ウォリアドラゴン (Warrior) stands on two legs beside モモ (Momo) and ガーランド (Garr).*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-form-warrior-japanese -->

<!-- illustration:bof3-form-myrmidon-japanese -->
![ウォリアセカンド (Myrmidon) beside モモ (Momo) and ガーランド (Garr).](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590383)

*ウォリアセカンド (Myrmidon) beside モモ (Momo) and ガーランド (Garr).*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-form-myrmidon-japanese -->

<!-- illustration:bof3-form-myrmidon -->
![Ryu as the Myrmidon fights Sample 5 at the Orbital Station Myria beside Momo and Rei.](https://lparchive.org/Breath-of-Fire-III/Update%2024/30-SLUS_004.22_04022013_131855_0566.png)

*Ryu as the Myrmidon fights Sample 5 at the Orbital Station Myria beside Momo and Rei.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2024/).
<!-- /illustration:bof3-form-myrmidon -->

<!-- illustration:bof3-form-behemoth-japanese -->
![リュウ (Ryu) fights キノコルゲ as the ベヒモス (Behemoth) that comes from パワー (Force) and ワンダー (Miracle).](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1362312058)

*リュウ (Ryu) fights キノコルゲ as the ベヒモス (Behemoth) that comes from パワー (Force) and ワンダー (Miracle).*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 13日目 「バイオプラントの闇」). [Source](https://labyrinthwalk.no-mania.com/Entry/784/).
<!-- /illustration:bof3-form-behemoth-japanese -->

<!-- illustration:bof3-form-kaiser-japanese -->
![As カイザードラゴン (Kaiser) リュウ (Ryu) keeps his shape and his sword, and his hair turns golden. モモ (Momo) and ガーランド (Garr) stand beside him.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590401)

*As カイザードラゴン (Kaiser) リュウ (Ryu) keeps his shape and his sword, and his hair turns golden. モモ (Momo) and ガーランド (Garr) stand beside him.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-form-kaiser-japanese -->

<!-- illustration:bof3-form-kaiser -->
![Ryu as the Kaiser keeps his own shape, and his hair turns golden. He fights an ArchMage with Momo and Rei in the Container Yard.](https://lparchive.org/Breath-of-Fire-III/Update%2021/60-SLUS_004.22_03022013_162002_0952.png)

*Ryu as the Kaiser keeps his own shape, and his hair turns golden. He fights an ArchMage with Momo and Rei in the Container Yard.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2021/).
<!-- /illustration:bof3-form-kaiser -->

<!-- illustration:bof3-form-kaiser-breath-japanese -->
![For カイザーブレス (Kaiser Breath) the カイザードラゴン (Kaiser) shows its dragon shape.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590405)

*For カイザーブレス (Kaiser Breath) the カイザードラゴン (Kaiser) shows its dragon shape.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-form-kaiser-breath-japanese -->

<!-- illustration:bof3-almar-trygon-dragon-transformation -->
![Ryu as the Trygon in the desert, beside Momo. It comes from Flame, Frost and Thunder.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire3/DragonTransformations/Trygon%20Dragon%20Transformation.png)

*Ryu as the Trygon in the desert, beside Momo. It comes from Flame, Frost and Thunder.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire III guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/).
<!-- /illustration:bof3-almar-trygon-dragon-transformation -->

<!-- illustration:bof3-almar-warrior-dragon-transformation -->
![Ryu as the Warrior, with red wings, a tail and clawed feet.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire3/DragonTransformations/Warrior%20Dragon%20Transformation.png)

*Ryu as the Warrior, with red wings, a tail and clawed feet.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire III guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/).
<!-- /illustration:bof3-almar-warrior-dragon-transformation -->

<!-- illustration:bof3-almar-behemoth-dragon-transformation -->
![Ryu as the Behemoth, seen up close.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire3/DragonTransformations/Behemoth%20Dragon%20Transformation.png)

*Ryu as the Behemoth, seen up close.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire III guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/).
<!-- /illustration:bof3-almar-behemoth-dragon-transformation -->

ウォリアセカンド (Myrmidon) has the attacks of every element without an element gene. The writer of the diary finds it the most useful form of all, and finds カイザードラゴン (Kaiser) too costly in AP for what it does. Kaiser keeps the weapon of リュウ (Ryu) and what the weapon can do. Sources: [diary day 23](https://labyrinthwalk.no-mania.com/Entry/841/), [playthrough part 21](https://lparchive.org/Breath-of-Fire-III/Update%2021/), [playthrough part 24](https://lparchive.org/Breath-of-Fire-III/Update%2024/).

The other forms are pictured in [Playing Breath of Fire III](../walkthroughs/playing.md#32436).

## [31507] The hybrids in pictures

フュージョン (Fusion) makes a hybrid with one of the companions, and one more gene changes its color.

<!-- illustration:bof3-hybrid-rei-japanese -->
![The hybrid of レイ (Rei) from フュージョン (Fusion) alone is yellow. Rei and モモ (Momo) stand beside it.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367627820)

*The hybrid of レイ (Rei) from フュージョン (Fusion) alone is yellow. Rei and モモ (Momo) stand beside it.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-hybrid-rei-japanese -->

<!-- illustration:bof3-hybrid-rei-force-japanese -->
![With パワー (Force) the hybrid of レイ (Rei) is red. Rei and モモ (Momo) stand beside it.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367627824)

*With パワー (Force) the hybrid of レイ (Rei) is red. Rei and モモ (Momo) stand beside it.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-hybrid-rei-force-japanese -->

<!-- illustration:bof3-hybrid-rei-force -->
![With Force the Rei hybrid is red. It fights Sample 2 at the Orbital Station Myria beside Momo and Rei.](https://lparchive.org/Breath-of-Fire-III/Update%2024/26-SLUS_004.22_04022013_131748_0213.png)

*With Force the Rei hybrid is red. It fights Sample 2 at the Orbital Station Myria beside Momo and Rei.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2024/).
<!-- /illustration:bof3-hybrid-rei-force -->

<!-- illustration:bof3-hybrid-nina-japanese -->
![The hybrid of ニーナ (Nina) from フュージョン (Fusion) alone is white. Nina and ペコロス (Peco) stand beside it.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367627828)

*The hybrid of ニーナ (Nina) from フュージョン (Fusion) alone is white. Nina and ペコロス (Peco) stand beside it.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-hybrid-nina-japanese -->

<!-- illustration:bof3-hybrid-nina-eldritch-japanese -->
![With マジカル (Eldritch) the hybrid of ニーナ (Nina) is light blue. Nina and ペコロス (Peco) stand beside it.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367627831)

*With マジカル (Eldritch) the hybrid of ニーナ (Nina) is light blue. Nina and ペコロス (Peco) stand beside it.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-hybrid-nina-eldritch-japanese -->

<!-- illustration:bof3-hybrid-nina-eldritch -->
![The Nina hybrid with Eldritch fights Sample 7 at the Orbital Station Myria beside Peco and Nina.](https://lparchive.org/Breath-of-Fire-III/Update%2024/45-SLUS_004.22_04022013_132648_0452.png)

*The Nina hybrid with Eldritch fights Sample 7 at the Orbital Station Myria beside Peco and Nina.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2024/).
<!-- /illustration:bof3-hybrid-nina-eldritch -->

<!-- illustration:bof3-hybrid-momo-unknown-japanese -->
![With ？？？ the hybrid of モモ (Momo) is golden. Momo and ペコロス (Peco) stand beside it.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367627843)

*With ？？？ the hybrid of モモ (Momo) is golden. Momo and ペコロス (Peco) stand beside it.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-hybrid-momo-unknown-japanese -->

<!-- illustration:bof3-hybrid-momo-unknown -->
![The Momo hybrid with ??? fights Sample 6 at the Orbital Station Myria beside Momo and Peco.](https://lparchive.org/Breath-of-Fire-III/Update%2024/35-SLUS_004.22_04022013_132017_0137.png)

*The Momo hybrid with ??? fights Sample 6 at the Orbital Station Myria beside Momo and Peco.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2024/).
<!-- /illustration:bof3-hybrid-momo-unknown -->

<!-- illustration:bof3-hybrid-peco-japanese -->
![The hybrid of ペコロス (Peco) from フュージョン (Fusion) alone is pink. Peco and ガーランド (Garr) stand beside it.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367627847)

*The hybrid of ペコロス (Peco) from フュージョン (Fusion) alone is pink. Peco and ガーランド (Garr) stand beside it.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-hybrid-peco-japanese -->

<!-- illustration:bof3-hybrid-peco-shadow-japanese -->
![With ダーク (Shadow) the hybrid of ペコロス (Peco) is yellow. Peco and ガーランド (Garr) stand beside it.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367627852)

*With ダーク (Shadow) the hybrid of ペコロス (Peco) is yellow. Peco and ガーランド (Garr) stand beside it.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-hybrid-peco-shadow-japanese -->

<!-- illustration:bof3-hybrid-peco-shadow -->
![The Peco hybrid with Shadow uses Gaea's Breath on Sample 4 at the Orbital Station Myria beside Rei and Peco.](https://lparchive.org/Breath-of-Fire-III/Update%2024/42-SLUS_004.22_04022013_132225_0165.png)

*The Peco hybrid with Shadow uses Gaea's Breath on Sample 4 at the Orbital Station Myria beside Rei and Peco.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2024/).
<!-- /illustration:bof3-hybrid-peco-shadow -->

<!-- illustration:bof3-almar-cat-hybrid-dragon-form -->
![Rei beside his hybrid, which is yellow. The guide does not name the genes.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire3/DragonTransformations/Cat%20Hybrid%20Dragon%20Form.png)

*Rei beside his hybrid, which is yellow. The guide does not name the genes.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire III guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/).
<!-- /illustration:bof3-almar-cat-hybrid-dragon-form -->

<!-- illustration:bof3-almar-hybrid-dragon-transformation -->
![The bird hybrid of Nina, white and purple with red feathers. The guide does not name the genes.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire3/DragonTransformations/Hybrid%20Dragon%20Transformation.png)

*The bird hybrid of Nina, white and purple with red feathers. The guide does not name the genes.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire III guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/).
<!-- /illustration:bof3-almar-hybrid-dragon-transformation -->

| Companion | Extra gene | Color alone | Color with the gene |
| --- | --- | --- | --- |
| レイ (Rei) | パワー (Force) | yellow | red |
| ニーナ (Nina) | マジカル (Eldritch) | white | light blue |
| モモ (Momo) | ？？？ | silver | gold |
| ペコロス (Peco) | ダーク (Shadow) | pink | yellow |

The colors are the ones that the Japanese diary names. ガーランド (Garr) makes no hybrid of his own. Sources: [diary day 23](https://labyrinthwalk.no-mania.com/Entry/841/), [playthrough part 24](https://lparchive.org/Breath-of-Fire-III/Update%2024/). See [which party selects each hybrid](selection.md#31523).

## [31508] Six combinations that one guide prefers

The game shows the name, the three genes and the AP of each form in a list.

<!-- illustration:bof3-almar-almar-top-3-dragon-transformations -->
![The list of saved forms with Kaiser, Warrior and Tiamat, their genes and their AP.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire3/DragonTransformations/AlmarsFavorite/Almar%20Top%203%20Dragon%20Transformations.png)

*The list of saved forms with Kaiser, Warrior and Tiamat, their genes and their AP.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire III guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/almarsfavorite/).
<!-- /illustration:bof3-almar-almar-top-3-dragon-transformations -->

<!-- illustration:bof3-almar-almars-favorite-dragon-transformations -->
![The list of saved forms with Myrmidon, Hybrid and Mammoth, their genes and their AP.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire3/DragonTransformations/AlmarsFavorite/Almars%20Favorite%20Dragon%20Transformations.png)

*The list of saved forms with Myrmidon, Hybrid and Mammoth, their genes and their AP.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire III guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/almarsfavorite/).
<!-- /illustration:bof3-almar-almars-favorite-dragon-transformations -->

<!-- illustration:bof3-form-kaiser-in-31508-japanese -->
![As カイザードラゴン (Kaiser) リュウ (Ryu) keeps his shape and his sword, and his hair turns golden. モモ (Momo) and ガーランド (Garr) stand beside him.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590401)

*As カイザードラゴン (Kaiser) リュウ (Ryu) keeps his shape and his sword, and his hair turns golden. モモ (Momo) and ガーランド (Garr) stand beside him.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-form-kaiser-in-31508-japanese -->

<!-- illustration:bof3-form-warrior-in-31508-japanese -->
![ウォリアドラゴン (Warrior) stands on two legs beside モモ (Momo) and ガーランド (Garr).](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590379)

*ウォリアドラゴン (Warrior) stands on two legs beside モモ (Momo) and ガーランド (Garr).*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-form-warrior-in-31508-japanese -->

<!-- illustration:bof3-labyrinth-play-tiamat-in-31508-japanese -->
![リュウ (Ryu) as ティアマト (Tiamat), coiled above the ground. He fights alone in this form.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590388)

*リュウ (Ryu) as ティアマト (Tiamat), coiled above the ground. He fights alone in this form.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-labyrinth-play-tiamat-in-31508-japanese -->

<!-- illustration:bof3-form-myrmidon-in-31508-japanese -->
![ウォリアセカンド (Myrmidon) beside モモ (Momo) and ガーランド (Garr).](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590383)

*ウォリアセカンド (Myrmidon) beside モモ (Momo) and ガーランド (Garr).*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-form-myrmidon-in-31508-japanese -->

<!-- illustration:bof3-labyrinth-play-hybrid-in-31508-japanese -->
![リュウ (Ryu) as the ハイブリッド (Hybrid) that comes from フュージョン (Fusion) with モモ (Momo) in the party. Momo and ペコロス (Peco) stand beside it.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367627839)

*リュウ (Ryu) as the ハイブリッド (Hybrid) that comes from フュージョン (Fusion) with モモ (Momo) in the party. Momo and ペコロス (Peco) stand beside it.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-labyrinth-play-hybrid-in-31508-japanese -->

| Form | Genes | AP | What the guide uses it for |
| --- | --- | ---: | --- |
| カイザー (Kaiser) | Infinity, Trance, Radiance | 53 | The strongest form, but so costly that a companion has to give Ryu items |
| ウォリア (Warrior) | Thunder, Force, Eldritch | 21 | Used most, for smaller bosses and large groups |
| ティアマト (Tiamat) | Shadow, Trance, Defender | 21 | Emergencies, and raising weak companions, who leave the field |
| ウォリアセカンド (Myrmidon) | Force, Trance, Flame | 21 | Enemies that are weak to fire |
| ハイブリッド (Hybrid) | Fusion, Frost, Force | 29 | Bosses, with レイ (Rei) in the party, for シャドウウォーク (Shadowwalk) |
| Mammoth | ???, Miracle, Flame | 29 | Hardly ever. Ryu fights alone in it |

The forms and the AP are in the pictures. We read the genes from their icons, and their costs in the [gene reference](#31502) add up to the same AP. The choice is the opinion of the writer. Source: [Almar's Favorite Dragon Transformations](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/almarsfavorite/). The same site has a [guide to all forms](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/).

## [31509] How strong each form makes リュウ (Ryu)

The [chart of the speed runner や](https://note.com/yakkyun893/n/ncb28701f5928) gives four forms in percent of the normal values of リュウ (Ryu):

<!-- illustration:bof3-form-warrior-in-31509-japanese -->
![ウォリアドラゴン (Warrior) stands on two legs beside モモ (Momo) and ガーランド (Garr).](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367590379)

*ウォリアドラゴン (Warrior) stands on two legs beside モモ (Momo) and ガーランド (Garr).*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 23日目 「我がリュウを見よ」). [Source](https://labyrinthwalk.no-mania.com/Entry/841/).
<!-- /illustration:bof3-form-warrior-in-31509-japanese -->

<!-- illustration:bof3-form-warrior-in-31509-english -->
![Ryu as the Warrior, with red wings, a tail and clawed feet.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire3/DragonTransformations/Warrior%20Dragon%20Transformation.png)

*Ryu as the Warrior, with red wings, a tail and clawed feet.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire III guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/dragontransformations/).
<!-- /illustration:bof3-form-warrior-in-31509-english -->

| Form | Genes | HP | Power | Defense | Agility |
| --- | --- | ---: | ---: | ---: | ---: |
| カイザー (Kaiser) | | 300% | 250% | 250% | 150% |
| ウォリアセカンド (Myrmidon) | | 180% | 300% | 120% | 150% |
| ウォリア (Warrior) | パワー (Force) | 130% | 230% | 120% | 180% |
| ウォリア (Warrior) | パワー (Force), グロース (Gross) | 150% | 260% | 150% | 210% |

The runner likes the last one best. Its agility brings an [EX turn](../walkthroughs/training.md#32558) right after the change, and オーラスマッシュ (Aura) does the rest. The [numbers in the program](selection.md#31525) fit: a plain ウォリア (Warrior) has 150% agility, and each step up adds 30.
