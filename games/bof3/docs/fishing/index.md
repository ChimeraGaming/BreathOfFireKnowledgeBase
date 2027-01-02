# [31700] Fishing

Fishing provides usable fish, barter goods and a score used by the master Giotto. This guide gives practical entry points and explains the score recorded by the inspected US PlayStation source. Localized guide descriptions remain attributed where they have not been reproduced.

<!-- illustration:bof3-rpgfan-manillo-catch -->
![Catching a Manillo brings up its size, points and a New Record label. The total score is shown below.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-023.jpg)

*Catching a Manillo brings up its size, points and a New Record label. The total score is shown below.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-manillo-catch -->

<!-- illustration:bof3-labyrinth-barramundi -->
![Catching a バラムンディ in the ダウナ area brings up its size, 100 cm, and its 450 points. The total score and fishing rank are shown below.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1364992983)

*Catching a バラムンディ in the ダウナ area brings up its size, 100 cm, and its 450 points. The total score and fishing rank are shown below.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 18日目 「忘れ物の回収を」). [Source](https://labyrinthwalk.no-mania.com/Entry/815/).
<!-- /illustration:bof3-labyrinth-barramundi -->

<!-- illustration:bof3-rpgfan-coin-lure -->
![Coin is shown as the lure on the fishing panel while fish shadows move in the water.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-022.jpg)

*Coin is shown as the lure on the fishing panel while fish shadows move in the water.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-coin-lure -->

<!-- illustration:bof3-rpgfan-bigmouth-catch -->
![The Japanese catch record shows ビッグマウス at 23 cm and 200 points.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-042.jpg)

*The Japanese catch record shows ビッグマウス at 23 cm and 200 points.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-bigmouth-catch -->

<!-- illustration:bof3-english-bigmouth-catch -->
![The English catch record shows Bass at 31 cm and 280 points.](https://lparchive.org/Breath-of-Fire-III/Update%2008/68-SLUS_004.22_07012013_112716_0884.png)

*The English catch record shows Bass at 31 cm and 280 points.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2008/).
<!-- /illustration:bof3-english-bigmouth-catch -->

The [source mechanics](mechanics.md) cover rods, casting, lure techniques, bite checks, stamina, failures and spawning.

## [31701] Getting started

Enter a world-map fishing spot with a rod and lure. Use the fishing screen's built-in GUIDE for casting and reeling controls. Rods differ in casting behavior and the reeling cursor; lures differ in movement and which fish they attract. A compatible lure matters as much as casting distance.

<!-- illustration:bof3-journey-shop-in-31701-japanese -->
![The item shop sells きのさお (Wooden Rod) for 40 zenny, the first fishing rod.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1357908658)

*The item shop sells きのさお (Wooden Rod) for 40 zenny, the first fishing rod.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 2日目 「グラウス山のヌエ退治」). [Source](https://labyrinthwalk.no-mania.com/Entry/747/).
<!-- /illustration:bof3-journey-shop-in-31701-japanese -->

<!-- illustration:bof3-casting-gauge -->
![Ryu holds a fishing rod beside the water, above a casting-power meter and distance readout.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiP6qRyTzQO-qLK7Z16TUkQ_WzMG140eiO8sb2WpftB6tAhBE_i_22LwiYdbjF78TUcD_pt7Tu7xHQmTuc9DUf1NCtOl2Cz8_5R3un99KLSROYNkZ1rhfb_xLlzIVaMuYLYyhVSiFNJmPOoiwlVqlwlRdAdsIPFX3stMeg1l1-H7PtrtyNNlvGmF1BE/s1440/ULES00193_01154.jpg)

*The casting-power meter and distance readout sit below the fishing scene. They are separate from the controls used after a fish bites.*

Guide image labeled ULES00193; executable revision unverified. Capcom (game image); SLTE (guide); ArrPeeGeeZ / Blogger (host). Capturer not separately named. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-fishing.html).
<!-- /illustration:bof3-casting-gauge -->

When a fish is hooked, keep the reeling cursor touching the fish's cursor while reeling. Failure can cost the lure. Different species respond to different lure families. Coins attract Manillo, whose catches open trade shops. Sources: [RRPG's fishing guide](https://rrpg.jp/breath_of_fire_3/fishing.html), [technical catching notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Fishing/Catching.md).

## [31702] Ranks

The thresholds below are read from the US source's `g_FishingRankThresholds`. Rank labels follow the English labels recorded by the player guide. A threshold belongs to the new rank: 100 points reaches Novice +, and 9,500 reaches THE FISH.

<!-- illustration:bof3-labyrinth-red-cat -->
![A レッドキャット of 65 cm is worth 320 points. The total of 4,120 points gives the rank rodmaster ++.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1364992986)

*A レッドキャット of 65 cm is worth 320 points. The total of 4,120 points gives the rank rodmaster ++.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 18日目 「忘れ物の回収を」). [Source](https://labyrinthwalk.no-mania.com/Entry/815/).
<!-- /illustration:bof3-labyrinth-red-cat -->

<!-- illustration:bof3-labyrinth-martian-squid -->
![A 火星ダコ (Martian Squid) of 65 cm is worth 480 points. The total rises to 4,680 points, still rodmaster ++.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1364992989)

*A 火星ダコ (Martian Squid) of 65 cm is worth 480 points. The total rises to 4,680 points, still rodmaster ++.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 18日目 「忘れ物の回収を」). [Source](https://labyrinthwalk.no-mania.com/Entry/815/).
<!-- /illustration:bof3-labyrinth-martian-squid -->

<!-- illustration:bof3-labyrinth-huge-mouth -->
![A ヒュージマウス of 71 cm is worth 490 points. With 5,170 points the rank becomes master of angling.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1364992993)

*A ヒュージマウス of 71 cm is worth 490 points. With 5,170 points the rank becomes master of angling.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 18日目 「忘れ物の回収を」). [Source](https://labyrinthwalk.no-mania.com/Entry/815/).
<!-- /illustration:bof3-labyrinth-huge-mouth -->

<!-- illustration:bof3-fish-record-in-31702-english -->
![The Data tab displays an Octopus record, its points, the total score and Rodmaster rank.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjI0dPyg5723LN9zLi_x6CN_CWe-lCbYXy4E0L2V-w9MUe0zwE-2tNEGtKJ6094ZbfImON7Z5DB5lXWKHmUN4qmIgrlUTTrobiUlUkzWnOb7wWPkhqz2Gl__xXUVSEuwtNXRBTLFKKG0WgG6iOo3d-ppa-VWpW1-ATF5XtWF_i6iKofIctvLiTuScle/s1440/ULES00193_01118.jpg)

*The Data page shows a species record alongside the running point total and rank. This example displays Octopus and the Rodmaster label.*

Guide image labeled ULES00193; executable revision unverified. Capcom (game image); SLTE (guide); ArrPeeGeeZ / Blogger (host). Capturer not separately named. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-fishing.html).
<!-- /illustration:bof3-fish-record-in-31702-english -->

<!-- illustration:bof3-rank-novice-plus -->
![リュウ (Ryu) catches a ピラニー (Pirana) of 28 cm at the fishing spot southeast of メイガス (Mygas). With its 105 points the rank rises to Novice +.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh5oGKoqzbRbN-UaB1xiGPWM_88uBjJsmx91ivuDn8cBoI8Qg9Qo21LNttqRCL5wCQw49raJO35UTEimlWsHjwxI0jYO1G7WiOl_Ah6xby33Q1bmjio8gXbYre8jGOrpr9dWH-Q0Cwof_UCTfMDek4VSrAOUl3yiQ0DRik2skFo1qf26iXCQ8lB1ZFn/s1440/ULES00193_00106.jpg)

*リュウ (Ryu) catches a ピラニー (Pirana) of 28 cm at the fishing spot southeast of メイガス (Mygas). With its 105 points the rank rises to Novice +.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-part-5.html).
<!-- /illustration:bof3-rank-novice-plus -->

| Minimum score | Rank |
| ---: | --- |
| 0 | Novice |
| 100 | Novice + |
| 300 | Novice ++ |
| 500 | Rodman |
| 1,000 | Rodman + |
| 1,500 | Rodman ++ |
| 2,000 | Rodmaster |
| 3,000 | Rodmaster + |
| 4,000 | Rodmaster ++ |
| 5,000 | Master of Angling |
| 7,000 | Master of Angling + |
| 9,000 | Master of Angling ++ |
| 9,500 | THE FISH |

Sources: [US threshold table](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/fishing_anchors.c), [`Fishing_DrawRank`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c), [RRPG labels](https://rrpg.jp/breath_of_fire_3/fishing.html).

RPG Soluce's PAL guide prints 200 for the third rank and 600 for the fourth, rather than the US table's 300 and 500. This is a source disagreement. It is not enough evidence to claim a demonstrated PAL executable difference. [PAL guide](https://www.rpgsoluce.com/soluces/ps1/bof3/peche/).

## [31703] How the score is calculated

The recorded best catch for a species determines its contribution. Repeating a smaller catch does not add another complete catch score. In the inspected source, each species has a size limit `L` and a maximum score `M`. For a positive saved catch size `s`:

<!-- illustration:bof3-fish-record -->
![The Data tab displays an Octopus record, its points, the total score and Rodmaster rank.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjI0dPyg5723LN9zLi_x6CN_CWe-lCbYXy4E0L2V-w9MUe0zwE-2tNEGtKJ6094ZbfImON7Z5DB5lXWKHmUN4qmIgrlUTTrobiUlUkzWnOb7wWPkhqz2Gl__xXUVSEuwtNXRBTLFKKG0WgG6iOo3d-ppa-VWpW1-ATF5XtWF_i6iKofIctvLiTuScle/s1440/ULES00193_01118.jpg)

*The Data page shows a species record alongside the running point total and rank. This example displays Octopus and the Rodmaster label.*

Guide image labeled ULES00193; executable revision unverified. Capcom (game image); SLTE (guide); ArrPeeGeeZ / Blogger (host). Capturer not separately named. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-fishing.html).
<!-- /illustration:bof3-fish-record -->

<!-- illustration:bof3-pu2014-lure-technique -->
![The 説明 (Rule) page of the same fishing menu explains ルアーテクニック, with button rhythms from 2びょうし to 7びょうし.](https://stat.ameba.jp/user_images/20140817/23/pu2014/8e/d7/j/o0480027213038108187.jpg)

*The 説明 (Rule) page of the same fishing menu explains ルアーテクニック, with button rhythms from 2びょうし to 7びょうし.*

Japanese PSP version. Capcom (game imagery); pu2014 (BOF3\_釣り攻略). [Source](https://ameblo.jp/pu2014/entry-11911414121.html).
<!-- /illustration:bof3-pu2014-lure-technique -->

```text
if s >= L:
    species_score = M
else:
    q = floor(10 * s / L)
    species_score = floor(M * q / 10)

total_score = sum of the nonzero best-catch entries' species scores
```

This is stepped scoring. As a hypothetical arithmetic example, `L = 50`, `M = 200`, and `s = 24` produce `q = 4` and 80 points. The example is not a claim that a particular fish has those parameters. A size of 49 in that example would still be below the maximum-score step.

`Fishing_TotalScore` scans the 32 saved record slots and returns the low 16 bits of their sum. The species data structure separately describes 22 ordinary species rows and a special Manillo record. A 32-slot save array therefore does not prove that the original game offers 32 fish species. Source: [`Fishing_CatchScore` and `Fishing_TotalScore`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c), [species structure](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.h).

## [31704] Gear and lure records

The US source declares six rod records and 18 lure records. A rod record is 10 bytes, with casting speed/direction, distance, cursor size/movement and left/right snapping tension. Lure records are 20 bytes. These counts describe inspected tables, not proven universal expansion limits. [Fishing header](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/fishing.h), [gear data](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/data.c).

<!-- illustration:bof3-labyrinth-deluxe-rod -->
![リュウ (Ryu), モモ (Momo) and レイ (Rei) find the さおデラックス (Deluxe Rod) in a chest behind the locked door of the checkpoint.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1364992979)

*リュウ (Ryu), モモ (Momo) and レイ (Rei) find the さおデラックス (Deluxe Rod) in a chest behind the locked door of the checkpoint.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 18日目 「忘れ物の回収を」). [Source](https://labyrinthwalk.no-mania.com/Entry/815/).
<!-- /illustration:bof3-labyrinth-deluxe-rod -->

<!-- illustration:bof3-find-19-157-in-31704-english -->
![Momo opens the chest with the Spanner, a fishing rod, in a control room under Steel Grave. Rei and Ryu are with her.](https://lparchive.org/Breath-of-Fire-III/Update%2019/124-SLUS_004.22_03022013_103234_0606.png)

*Momo opens the chest with the Spanner, a fishing rod, in a control room under Steel Grave. Rei and Ryu are with her.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2019/).
<!-- /illustration:bof3-find-19-157-in-31704-english -->

For practical species/lure and location tables, use the [Japanese guide](https://rrpg.jp/breath_of_fire_3/fishing.html) and [PAL regional fishing pages](https://www.rpgsoluce.com/soluces/ps1/bof3/peche/). RRPG explicitly says its listed maximum lengths are observed values and that its lure tests used the highest lure tiers. Do not convert that account into untested exact minimum-lure requirements or theoretical maximum lengths.

## [31705] Manillo and progression

Manillo accepts fish in exchange for items. The inspected US data contains 55 trade rows and a 17-row shop-stock index; empty entries use `FF`. Those are different tables: the first describes exchanges, while the second selects exchanges for a shop. Source: [`g_FishingTrades` and `g_FishingShopStock`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/data.c).

<!-- illustration:bof3-gear-manillo-in-31705 -->
![A Manillo of 102 cm is on the line, worth 250 points. It opens its shop when it is landed.](https://lparchive.org/Breath-of-Fire-III/Update%2004/72-SLUS_004.22_24122012_114535_0259.jpg)

*A Manillo of 102 cm is on the line, worth 250 points. It opens its shop when it is landed.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2004/).
<!-- /illustration:bof3-gear-manillo-in-31705 -->

<!-- illustration:bof3-gear-trade-chain-cap-in-31705 -->
![The Manillo south of the Tower wants one Bass and three Blowfish for a Chain Cap, defense 19 and weight 5.](https://lparchive.org/Breath-of-Fire-III/Update%2008/103-SLUS_004.22_07012013_114957_0796.png)

*The Manillo south of the Tower wants one Bass and three Blowfish for a Chain Cap, defense 19 and weight 5.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2008/).
<!-- /illustration:bof3-gear-trade-chain-cap-in-31705 -->

At 2,000 points, check [Giotto's recruitment](../masters/index.md#31604). The [trade and reward reference](trades-and-rewards.md) follows fish payment, quantity limits, stored rank and the Ding Frog, Master's Rod and Fountain Pen branches. The complete postgame unlock flow and regional equivalence remain open.

## [31707] FISHING MODE of the PSP version

FISHING MODE is an extra of the [PSP version](../releases/history.md#30320), on the title menu below LOAD GAME. Only シーダの森の西 is open at first. Good scores earn stars and open more spots. This is the order in which they opened for the player [ッォｎ](https://ameblo.jp/tulonnote/entry-12593173274.html), who won the gold star at all 17:

| Spot | Opened by | Opens |
| --- | --- | --- |
| シーダの森の西 | from the start | ラパラ海岸, 牧場の水飲み場 (gold) |
| ラパラ海岸 | シーダの森の西 | 外海のいりぐち, メーカース川下流 (gold) |
| 牧場の水飲み場 | シーダの森の西 | 橋のたもと |
| 外海のいりぐち | ラパラ海岸 | シオタのふるさと, ラパラ北岬 |
| メーカース川下流 | ラパラ海岸 | 川上のいこいば |
| シオタのふるさと | 外海のいりぐち | ダイナ湖 |
| ラパラ北岬 | 外海のいりぐち | タコの海 |
| 橋のたもと | 牧場の水飲み場 | とびうお岬 |
| 川上のいこいば | メーカース川下流 | モーランジ山すそ |
| ダイナ湖 | シオタのふるさと | 王者のすみか |
| タコの海 | ラパラ北岬 | ウルカンの名所 |
| 王者のすみか | ダイナ湖 | オウガーポイント |
| オウガーポイント | 王者のすみか | 幻の釣りポイント |
| とびうお岬 | 橋のたもと | nothing new |
| モーランジ山すそ | 川上のいこいば | nothing new |
| ウルカンの名所 | タコの海 | nothing new |
| 幻の釣りポイント | オウガーポイント | nothing new |

- The first two spots were finished with a gold star before the next ones opened, and all others with a silver star. The player did not test if less is enough.
- From the level Hard on, the first fish already has to be a big one. The player started over after most first catches.

Fishing opens 36 pictures in GALLERY MODE. ラフ means rough sketch, 線画 line drawing and 新作 new work:

| Pictures | Titles the player gives |
| --- | --- |
| 1 to 8 | リュウ, 子供リュウ, ニーナ, 子供ニーナ, ティーポ, レイ, モモ, ペコロス |
| 9 to 16 | ガーランド, リュウ　ラフ, ニーナ　ラフ, 子供ニーナ　ラフ, レイ　ラフ, モモ　ラフ, ディース　線画, ハイパーハニー |
| 17 to 24 | ミリア　線画, 馬兄弟　ラフ, ドラゴンヘッド, モグ, 共同体, 集合イラスト１, 集合イラスト２, ドラゴン |
| 25 to 32 | ドラゴンヘンナー, ティアマト, レイドラゴン, レイのすみか, ぽんぽん船, 天使の塔, オアシス, リュウ　新作 |
| 33 to 36 | ニーナ　新作, ブレスⅠ　メイン, ブレスⅡ　メイン, ブレスⅢ　メイン |

The player could not get ブレスⅠ　メイン and ブレスⅡ　メイン. They need a wireless link with another PSP through ゲームシェアリング (Game Sharing).

## [31708] All seventeen fishing places and their fish

RRPG lists the places in the order in which the party can reach them. Where マニーロ (Manillo) is named, a coin on the hook brings up his shop.

<!-- illustration:bof3-labyrinth-barramundi-in-31708-japanese -->
![Catching a バラムンディ in the ダウナ area brings up its size, 100 cm, and its 450 points. The total score and fishing rank are shown below.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1364992983)

*Catching a バラムンディ in the ダウナ area brings up its size, 100 cm, and its 450 points. The total score and fishing rank are shown below.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 18日目 「忘れ物の回収を」). [Source](https://labyrinthwalk.no-mania.com/Entry/815/).
<!-- /illustration:bof3-labyrinth-barramundi-in-31708-japanese -->

<!-- illustration:bof3-labyrinth-barramundi-in-31708-english -->
![Catching a Manillo brings up its size, points and a New Record label. The total score is shown below.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-023.jpg)

*Catching a Manillo brings up its size, points and a New Record label. The total score is shown below.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-labyrinth-barramundi-in-31708-english -->

| No. | Place | What lives there |
| --- | --- | --- |
| 1 | Yraall: west of マクニール村 (McNeil) | グミフィッシュ (Jellyfish), ピラニー (Pirana), レインボー (RainbowTrout) |
| 2 | Yraall: southwest of マクニール村 (McNeil) | ピラニー (Pirana), ペスラ (Puffer), ブラウン (Trout), マニーロ (Manillo) |
| 3 | Central Wyndia: west of 闘都 (Genmel) | ピラニー (Pirana), レインボー (RainbowTrout), ビッグマウス (Bass) |
| 4 | Eastern Wyndia: south of the tower | トベータ (Flying Fish), イシムペスラ (Blowfish), チヌーク (Black Porgy), タコ (Octopus), マニーロ (Manillo) |
| 5 | Eastern Wyndia: before the bridge to the central part | ピラニー (Pirana), ブラウン (Trout), レインボー (RainbowTrout), ビッグマウス (Bass), ヒュージマウス (Black Bass) |
| 6 | Central Wyndia: east of モーランジ山 (Mt. Myrneg) | グミフィッシュ (Jellyfish), ビッグマウス (Bass), 火星ダコ (MartianSquid) |
| 7 | Rhapala: north of the bridge to Wyndia | グミフロート (Man-o'-War), トベータ (Flying Fish), タイタン (Sea Bream) |
| 8 | Rhapala: west of ラパラ (Rhapala) | グミフロート (Man-o'-War), トベータ (Flying Fish), シーマウス (Sea Bass), タコ (Octopus) |
| 9 | Urkan: southwest of ウルカン・タパ (Urkan Tapa) | タイタン (Sea Bream), チヌーク (Black Porgy), ランタンキャット (Angler), マニーロ (Manillo) |
| 10 | Dauna Hills: south of ダウナ鉱山 (Dauna Mine) | レッドキャット (Red Catfish), ビッグマウス (Bass), 火星ダコ (MartianSquid) |
| 11 | Dauna Hills: southwest of 関所 (the Checkpoint) | ピラニー (Pirana), ブラウン (Trout), レインボー (RainbowTrout), バラムンディ (Barandy), マニーロ (Manillo) |
| 12 | Yraall: southeast of オウガー街道 (Ogre Road) | ペスラ (Puffer), ブラウン (Trout), ヒュージマウス (Black Bass) |
| 13 | Rhapala: just southeast of クリフ (Cliff) | タコ (Octopus), ランタンキャット (Angler), ボルデビ (Devilfish), マニーロ (Manillo) |
| 14 | Urkan: just west of 機械浜 (Steel Beach) | シーマウス (Sea Bass), ボルデビ (Devilfish), ホーンドマリーナ (Spearfish) |
| 15 | Urkan: the cape west of 機械浜 (Steel Beach) | グミフロート (Man-o'-War), トベータ (Flying Fish), イシムペスラ (Blowfish), タイタン (Sea Bream), シーマウス (Sea Bass), チヌーク (Black Porgy), タコ (Octopus), ランタンキャット (Angler), ボルデビ (Devilfish), ホーンドマリーナ (Spearfish), マニーロ (Manillo) |
| 16 | Central Wyndia: south of メーカース峡谷 (Maekyss Gorge). It appears while シースー (Shisu) is made | ペスラ (Puffer), 火星ダコ (MartianSquid), シオタ (Mackerel) |
| 17 | The far shore: east of コンビナート (Kombinat) | グミフロート (Man-o'-War), トベータ (Flying Fish), ホーンドマリーナ (Spearfish), 勇魚 (Whale), マニーロ (Manillo) |

([RRPG, 釣り](https://rrpg.jp/breath_of_fire_3/fishing.html))

## [31709] How large each fish gets, and what it bites

The sizes are the largest that RRPG has seen, and the points are the most a fish can give. The writer tested each group with its best lure, so weaker lures may not be enough. A fish does not bite a lure of another group, whatever you do. All of the points together make 9,999.

<!-- illustration:bof3-journey-mackerel-in-31709-japanese -->
![A シオタ (Mackerel) of 37 cm, caught near メーカース峡谷 (Maekyss Gorge). It is the fish for シースー (Shisu).](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1365422890)

*A シオタ (Mackerel) of 37 cm, caught near メーカース峡谷 (Maekyss Gorge). It is the fish for シースー (Shisu).*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 19日目 「チョーソンとパーチでシースー」). [Source](https://labyrinthwalk.no-mania.com/Entry/820/).
<!-- /illustration:bof3-journey-mackerel-in-31709-japanese -->

<!-- illustration:bof3-journey-mackerel-in-31709-english -->
![A Mackerel of 64 cm, caught near Maekyss Gorge. It is the fish for Shisu.](https://lparchive.org/Breath-of-Fire-III/Update%2018/91-SLUS_004.22_29012013_160719_0051.png)

*A Mackerel of 64 cm, caught near Maekyss Gorge. It is the fish for Shisu.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2018/).
<!-- /illustration:bof3-journey-mackerel-in-31709-english -->

| Fish | Largest size | Most points | Lures |
| --- | --- | --- | --- |
| グミフィッシュ (Jellyfish) | 31 | 100 | All |
| ピラニー (Pirana) | 41 | 150 | All |
| ペスラ (Puffer) | 53 | 200 | ポッパー (Popper), シンカー (Sinker) |
| ブラウン (Trout) | 73 | 250 | ワーム (Worm), シンカー (Sinker) |
| レインボー (RainbowTrout) | 72 | 300 | ワーム (Worm), シンカー (Sinker) |
| レッドキャット (Red Catfish) | 80 | 400 | かえる (Toad) |
| ビッグマウス (Bass) | 41 | 400 | All |
| 火星ダコ (MartianSquid) | 81 | 600 | ワーム (Worm) |
| ヒュージマウス (Black Bass) | 93 | 700 | All |
| バラムンディ (Barandy) | 204 | 900 | かえる (Toad) |
| グミフロート (Man-o'-War) | 34 | 100 | All |
| トベータ (Flying Fish) | 23 | 150 | ポッパー (Popper) |
| イシムペスラ (Blowfish) | 21 | 200 | ワーム (Worm), ポッパー (Popper), シンカー (Sinker) |
| タイタン (Sea Bream) | 41 | 250 | ワーム (Worm), シンカー (Sinker) |
| シーマウス (Sea Bass) | 64 | 500 | ワーム (Worm), ポッパー (Popper), シンカー (Sinker) |
| チヌーク (Black Porgy) | 61 | 400 | かえる (Toad) |
| タコ (Octopus) | 71 | 500 | ワーム (Worm) |
| ランタンキャット (Angler) | 103 | 600 | シンカー (Sinker) |
| ボルデビ (Devilfish) | 120 | 700 | ワーム (Worm) |
| ホーンドマリーナ (Spearfish) | 161 | 800 | ポッパー (Popper), シンカー (Sinker) |
| 勇魚 (Whale) | 244 | 999 | All |
| シオタ (Mackerel) | 70 | 300 | All |
| マニーロ (Manillo) | 200 | 500 | Coin |

ヒュージマウス (Black Bass), バラムンディ (Barandy), ホーンドマリーナ (Spearfish) and 勇魚 (Whale) come only when TEC goes up, by moving the lure well. ([RRPG, 釣り](https://rrpg.jp/breath_of_fire_3/fishing.html))

## [31706] Technical scope

| Subject | Entry point |
| --- | --- |
| Gear record layout | `include/area/fishing.h` |
| Species, gear, trade and stock tables | `src/overlays/area/area030/04/data.c` |
| Rank thresholds and icon rows | `src/overlays/area/area030/04/fishing_anchors.c` |
| Catch scoring and total score | `src/overlays/area/area030/04/area030_04.c` |
| Trade checks and payment | [Manillo companion overlay](trades-and-rewards.md#31741) |
| Fisherman gifts and state | [Area-114 reward receiver](trades-and-rewards.md#31744) |
| Catching and cursor research | [Original technical notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Fishing/Catching.md) |

Source inspection was performed for the US reconstruction. No game, save, fishing input sequence or physical controller was tested. See [versions](../releases/index.md), [development tools](../tools/index.md), [research findings](../research/index.md#32502) and [limitations](../limitations/index.md).
