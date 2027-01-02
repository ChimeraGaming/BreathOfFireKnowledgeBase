# [51800] Ant Colony

共同体 (Fairy Colony) is a place where ants dig rooms and work in them. It works differently from the Fairy Village of Breath of Fire III, so the formulas and save data of III do not apply here.

<!-- illustration:bof5-original-colony-field -->
![リュウ (Ryu) stands by a 妖精 (fairy) in 共同体 (Fairy Colony). The board hangs on the rock wall at the left, and the sign with an ant on it stands at the right.](https://game.watch.impress.co.jp/docs/20021129/drq14.jpg)

*リュウ (Ryu) stands by a 妖精 (fairy) in 共同体 (Fairy Colony). The board hangs on the rock wall at the left, and the sign with an ant on it stands at the right.*

Japanese PlayStation 2 review published November 29, 2002; capture revision unidentified. Capcom Co., Ltd. (game imagery and stated image copyright); 勝田哲也 / Tetsuya Katsuta (reviewer); GAME Watch / Impress (publication and host). Screenshot capturer not separately identified. [Source](https://game.watch.impress.co.jp/docs/20021129/drq.htm).
<!-- /illustration:bof5-original-colony-field -->

<!-- illustration:bof5-lp-fairy-colony -->
![Ryu stands beside a fairy and the board in the Fairy Colony. Ants wait at the right.](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2034/8-008.png)

*Ryu stands beside a fairy and the board in the Fairy Colony. Ants wait at the right.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Scintilla (Breath of Fire: Dragon Quarter playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2034/).
<!-- /illustration:bof5-lp-fairy-colony -->

<!-- illustration:bof5-gif-antz -->
![A note signed By Leader says: Those antz sure are uppity! A small fairy beside it is angry. The picture moves.](https://www.dragnier.net/wp-content/uploads/2025/11/Breath-of-Fire-Dragon-Quarter-PS2-Those-antz-sure-are-uppity.gif)

*A note signed By Leader says: Those antz sure are uppity! A small fairy beside it is angry. The picture moves.*

PlayStation 2 version; English text. Capcom (game imagery); Odjn Ryu (moving picture); Dragnier (publication and host). [Source](https://www.dragnier.net/breath-of-fire-v-dragon-quarter/breath-of-fire-v-dragon-quarter-gifs/).
<!-- /illustration:bof5-gif-antz -->

## [51801] Original player research

Jim Bierbrauer's Ant Colony FAQ, version 2 dated 2003-03-23, is listed under Arc_Baltic on GameFAQs. Its body identifies the author and earlier screen names. The inspected introduction and FAQ describe opening the laboratory's fairy door and reaching the colony. Its index covers excavation, shops, research, banking, training and other jobs. [Original FAQ](https://gamefaqs.gamespot.com/ps2/561476-breath-of-fire-dragon-quarter/faqs/22003).

Its answer about a twenty-ant limit is explicitly tentative. This guide does not turn that estimate into a verified population cap. Selected introduction/FAQ sections were inspected on 2026-12-30. Later original-page and Neoseeker retrieval failed, so unreviewed job tables remain outside the inspected scope.

## [51802] A source-linked entrance sequence

The Bozos' USA port notes connect an optional fairy-door sequence to area X02F, chapter 17 in their route. Their bot script proceeds through the door dialogue and reaches colony area `0x2000`. The source says the colony's first visit sets story flag `0x40A`, after which the door is no longer handled as that event line. [Route notes, story bot](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md), [`fairy_door.bot`](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bot/fairy_door.bot).

This is an upstream source/report relationship. The route script enables an HP cheat and is not an unmodified retail reproduction. Its chapter labels, coordinates and flag association belong to the cited USA research, not every regional release.

The bot's general flag handler addresses story words from `0x00766AC0`, using word index `n >> 5` and bit `n & 31`. That records the source's coordinate convention; it does not independently establish the flag's save-file position. [`flag` branch](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_bot.cpp), [event-state reference](../scripting/index.md#52001).

## [51803] Separate levels of evidence

| Question | Current evidence |
| --- | --- |
| Original creator and guide history | Signed FAQ body and version history |
| A concrete entrance route | USA port notes and explicit bot sequence |
| A named event marker | Upstream association with `0x40A` |
| Population limit | An explicitly tentative FAQ estimate |
| Job formulas and progression timing | Not established from an original routine in this pass |
| Exact save/SOL persistence | Requires the colony structures and transfer calls |

A public script can help locate the next source question without proving all the surrounding mechanics.

## [51804] Reports about parallel laboratories

December 14, 2010 posts 35 and 37 describe separate item-research progress for each laboratory. Post 37 attributes speed to the assigned ants' combined INT and describes rebuilding a laboratory to repeat its item rewards. Neither post supplies a timing formula or identifies a disc revision. [Preserved discussion][labs].

The original posts are credited to IDs `IB2bLJ0i` and `ludtU6tS`; 家庭用ゲームNEWS！ preserves them. Its June 2011 publication date is distinct from the posts' dates. This is player evidence, with the original progress counters and reset calls still unidentified.

## [51805] Reported progress and reset rules

The `dragonquarter-triage` account describes colony growth in terms of enemies defeated. It reports that remodeling a room or switching a market's shop type resets its progress, while removing its ants preserves progress. Its example says switching back does not restore the former shop level. [Colony notes, updated 2025-12-06][progress].

## [51806] Laboratory work and collection

The same guide distinguishes job research from item research. It reports fewer required defeats with higher combined assigned-ant INT, and says a completed item must be collected before the next stage starts. [Detailed guide, updated 2026-01-01][research].

These are attributed player rules. Exact counters, thresholds, kill eligibility, reset fields and SOL transfers still need original routines. The account is credited as writer and atwiki as host; no shop or reward table is reproduced.

## [51807] Which rooms first

The player クロートー wrote down [which rooms helped most](https://plaza.rakuten.co.jp/guendren/diary/201103230000/):

<!-- illustration:bof5-kuroto-23-0-japanese -->
![Two screens. Left: "ナゾすぎるよう！" is said in front of リュウ (Ryu), ニーナ (Nina) and リン (Lin). Right: a team of five ants in the 穴掘り (digging) map, where tunnels lead to the rooms.](https://image.space.rakuten.co.jp/lg01/35/0000870235/59/img500814eazik3zj.jpeg)

*Two screens. Left: "ナゾすぎるよう！" is said in front of リュウ (Ryu), ニーナ (Nina) and リン (Lin). Right: a team of five ants in the 穴掘り (digging) map, where tunnels lead to the rooms.*

Japanese PlayStation 2 version; exact revision not stated.. Capcom (game imagery); クロートー (ブレスオブファイア５ ドラゴンクォーター　攻略ガイドライン？（探索編）). [Source](https://plaza.rakuten.co.jp/guendren/diary/201103230000/).
<!-- /illustration:bof5-kuroto-23-0-japanese -->

<!-- illustration:bof5-kuroto-23-1-japanese -->
![Two screens. Left: the job list explains the 新聞屋, where ants print a newspaper that earns money. Right: リュウ (Ryu) at the counter of the 銀行 (bank).](https://image.space.rakuten.co.jp/lg01/35/0000870235/61/img88ae389czik6zj.jpeg)

*Two screens. Left: the job list explains the 新聞屋, where ants print a newspaper that earns money. Right: リュウ (Ryu) at the counter of the 銀行 (bank).*

Japanese PlayStation 2 version; exact revision not stated.. Capcom (game imagery); クロートー (ブレスオブファイア５ ドラゴンクォーター　攻略ガイドライン？（探索編）). [Source](https://plaza.rakuten.co.jp/guendren/diary/201103230000/).
<!-- /illustration:bof5-kuroto-23-1-japanese -->

1. Collect ants in one team and let them dig, so that there is space for more rooms.
2. Build a 研究所 (laboratory) first. The 動体探知機 from its item research makes exploring easier.
3. Build a 市場 (market) next, as a スキル屋 (skill shop). It sells the level 2 magic of ニーナ (Nina) and buys consumable items.
4. The 銀行 (bank) pays off in a second run. Its last stage is マカ取引, trading in マカ. The rate moves between about 100 and 250, so buying low and selling high roughly doubles the money. The rate changes with the number of fights. One player bought at 91 and [sold at 284](http://paralyze.cocolog-nifty.com/library/2008/02/19-8a0f.html).

The colony carries over after a SOL, so rooms from the first run stay useful. These are the findings of one player and were not tested here.

## [51808] Ants and their jobs

The fairy in 公社ラボ1F (BioCorp Labs 1F) gives the フェアリードロップ, which leads to the colony at any time and is never used up. Each ant has HP, INT and SEN, and each job needs some of them. The names in brackets say what the job means.

| Job | Needs | Points to unlock it |
| --- | --- | ---: |
| 穴掘り (digging) | HP, INT, SEN | |
| 研究所 (laboratory) | INT | |
| 市場 (market) | INT | |
| 酒場 (bar) | SEN | 3 |
| 探検屋 (explorers) | HP | 3 |
| 音楽屋 (musicians) | SEN | 5 |
| 銀行 (bank) | INT | 5 |
| 能力開発室 (training room) | | 10 |
| 新聞屋 (newspaper) | HP, INT, SEN | 10 |
| 検定屋 (tests) | INT | 15 |
| 畜産屋 (livestock) | HP and INT or SEN | 20 |

For the livestock the guide says SEN on one page and INT on another. A laboratory earns the points by job research. The higher the INT of its ants, the fewer enemies have to be beaten:

| INT of the ants | Enemies for one point | Enemies for one new item | Enemies for one new thing in a market |
| --- | ---: | ---: | ---: |
| 0 to 59 | 4 | 40 | 32 |
| 60 to 179 | 3 | 30 | 16 |
| 180 to 230 | 2 | 20 | 12 |
| 240 and more | 1 | 10 | 8 |

([真攻略園 華板口: the colony](http://infinifyashsoft.web.fc2.com/buresu5...sisutemukaisetu...kyoudoutai.htm), [laboratory](http://infinifyashsoft.web.fc2.com/buresu5...kyoudoutai...kennkyuujyo.htm), [market](http://infinifyashsoft.web.fc2.com/buresu5...kyoudoutai...sijyou.htm))

## [51809] What the laboratory and the markets offer

Item research brings these in order: ジャンク, ゴールドEXP (Gold XP), ぬいぐるみ (Stuffed Toy), おとしだま (Present), ミラージュ爆弾 (Mirage Bomb), 動体探知機 (Tracker), ハリセン (Slapper) and ミラージュ大爆弾 (Mirage Blast). The guide calls the last one the most important. Up to 20 ゴールドEXP (Gold XP) add to each other, so it also advises rebuilding the laboratory to get more of them.

A market becomes one of four shops. Each list is in the order of the guide:

| Shop | Goods |
| --- | --- |
| Skills | まじない (Hex), パダーマ (Fireblast), レイギル (Iceblast), ババル (Lightning), ウェポン強化 (Weapon Boost), シールド強化 (Shield Boost), カットスペース (Cutspace), バイン, ダール (Slow), かぶと割り |
| リュウ (Ryu) | インパクトシール+3 (Impact Gear), バリアブルシェル, ルビーメーザー, プラズマメーザー (Plasma Maser), バリアブルガード, サファイアメーザ (Sapphire Maser), プロテクトスーツ (Protect Suit), 剛剣+8 (Strong Sword), チョバムプレート (ChobhamPlate), リギエーンダ (Legend Blade) |
| ニーナ (Nina) | アンテナ+5 (Antenna), インパクチェック+3 (Impact Check), バリアブルリング (Bari Ring), ホーリーハート (Holy Heart), アンテナDX (DeluxAntenna), バリアブルループ, ディバインコート+1 (Divine Coat), デモニックサイズ (Demonscythe), プラチナアーク (Platinum Arc), ウィザードワンド+1 (Wizard Wand) |
| リン (Lin) | プラーミャルーチ+2 (Flame Blaster), バリアブルリボン+1, インパクプルーフ+2, グロームルーチ+3 (ThunderRifle), リオートルーチ+4 (IceCannon), バリアブルブレス, クイックガーター+6 (Quick Garter), セーブクイーン+1 (SaveQueen), スヴィエート (Lightwave), バムバルディ+1 (Grenade) |

([真攻略園 華板口: laboratory](http://infinifyashsoft.web.fc2.com/buresu5...kyoudoutai...kennkyuujyo.htm), [market](http://infinifyashsoft.web.fc2.com/buresu5...kyoudoutai...sijyou.htm))

## [51810] The tests of 検定屋

The 検定屋 hands out prizes for feats. Choose a test first, or the feat does not count.

<!-- illustration:bof5-nfe-combo-master -->
![リュウ (Ryu) has passed a test at the counter of the 検定屋 in 共同体 (Fairy Colony), between cups and plaques. The text: "Congratulations, you have met the challenge of Combo Master!"](https://assets.st-note.com/img/1772889761-PG1LrOIezihwjKRN2qM3lg4t.png)

*リュウ (Ryu) has passed a test at the counter of the 検定屋 in 共同体 (Fairy Colony), between cups and plaques. The text: "Congratulations, you have met the challenge of Combo Master!"*

Japanese PlayStation 2 version. Capcom (game imagery); 中邑フエコ (ドラクォ２周目 活動記録⑥) [Source](https://note.com/n_fe/n/n2030133d68b2).
<!-- /illustration:bof5-nfe-combo-master -->

| Test | Feat | Prize |
| --- | --- | --- |
| チキンランナー | Run away 9 times in a row | こっちにきな！ |
| コンボマスター | Make a combo of 9 hits | アフターマート+9 (AutoRifle) |
| グミスレイヤー | Beat 9 グミ (Goo) | 30,000 zenny |
| テクニシャン | Win without damage 9 times in a row | みねうち (Bladesmack) |
| ジャッコウハンター | Beat 9 邪公 (Duke) | 1,000 experience |
| ワンラウンドバトラー | Win within one turn 9 times in a row | なんてね (Kidding!) |
| トライバスター | Beat 9 enemies with three heads | エンジェルコート+6 (Angel Coat) |
| ハードパンチャー | Do 999 damage or more in one combo, without D-Dive | セルティス+9 (Celtis) |
| ロボクラッシャー | Beat 9 robots | チョバムプレート (ChobhamPlate) |

There are also stars for a D-Ratio of 1/256 or better, 3 clears, 40 hours in all, 15 saves, 300 fights, 500 beaten enemies and one ナゲット (Nugget) sold for 8,000 or more. All stars together bring ラキエータ+9 (Stinger). ([真攻略園 華板口: 検定屋](http://infinifyashsoft.web.fc2.com/buresu5...kyoudoutai...kennteiya...tikusannya.htm))

[レトロゲーム裏技集](https://retrogame-urawaza.xyz/breathoffire5-dragonquarter/) lists the same nine tests, but gives エンジェルコート+5 and セルティス+5 as prizes instead of +6 and +9. We have not checked which is right.

The diary of [あやかし屋備忘録](http://paralyze.cocolog-nifty.com/library/2008/02/post-ea31.html) shows where these tests go fast in a second run:

| Test | Good place |
| --- | --- |
| ジャッコウハンター | The バイオ公社行きリフト (the lift to BioCorp) at the start, which is full of 邪公 (Duke) |
| グミスレイヤー | 公社ラボ (BioCorp Labs), which is full of グミ (Goo) |
| トライバスター | The way behind the D-Ratio door in ライフライン (Lifeline), which is full of トライリザード (Trilizard) |
| ロボクラッシャー | 工業区 (Industrial Sector) |
| チキンランナー | A door with a row of バウンサー behind it. Strike first, run away through the door and come back |
| コンボマスター | The fight with デモネド (Deamoned). ニーナ (Nina) gives リュウ (Ryu) AP with タクレマ, and リュウ uses all his skills in a row |

## [51811] Raising a ナゲット (Nugget) worth 8,000

The star for the best price is the hardest one. The guide goes about it like this:

<!-- illustration:bof5-nfe-big-nugget -->
![リュウ (Ryu) stands in front of a huge ナゲット (Nugget) at the 畜産屋 (livestock room) of 共同体 (Fairy Colony). Small ones sit in the cages, and the sign on the left shows the face of one.](https://assets.st-note.com/img/1772889739-xAM6l0U1vPeZNGrWdFnOQ7jp.png)

*リュウ (Ryu) stands in front of a huge ナゲット (Nugget) at the 畜産屋 (livestock room) of 共同体 (Fairy Colony). Small ones sit in the cages, and the sign on the left shows the face of one.*

Japanese PlayStation 2 version. Capcom (game imagery); 中邑フエコ (ドラクォ２周目 活動記録⑥) [Source](https://note.com/n_fe/n/n2030133d68b2).
<!-- /illustration:bof5-nfe-big-nugget -->

1. Bring the livestock room to level 4. The steps take 40, 80 and 120 beaten enemies with weak ants, and 10, 20 and 30 when INT and HP together reach 220.
2. Wait until マツザ, カウベ or マエザ is for sale. These three are the best kinds, so buy one at any price.
3. Feed it only Dドリンク, which appears at level 4, and give it about 5 うまにく (Fresh Meat).
4. Sell it when it is grown, hardly improves any more and the market says とても高い (very high), which means 1.5 times the price. 高い (high) is 1.25 times and 少し高い (a little high) 1.1 times.

| Item | Effect |
| --- | --- |
| うまにく (Fresh Meat) | Size, taste and toughness +1 |
| くさったニク (Rotten Meat) | Size, taste and toughness -1 |
| こんらんキノコ (Confushroom) | Size +1 |
| ねむりキノコ (Sleepyshroom) | Taste +1 |
| 毒キノコ (Poisonshroom) | Makes it ill |
| 万能薬 (Multimeds) | Cures it |

Luck still plays a part, so save before the sale. ([真攻略園 華板口: 畜産屋](http://infinifyashsoft.web.fc2.com/buresu5...kyoudoutai...tikusan.htm)) The writer of the picture only calls the animal huge. That it is a ナゲット (Nugget) is our conclusion from its eyes, lips, feelers and feet, which are those of the enemy, and from the sign.

[Ranking and SOL](../combat/ranking-and-sol.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[labs]: https://famicom.doorblog.jp/archives/50299457.html
[progress]: https://w.atwiki.jp/dragonquarter-triage/pages/20.html
[research]: https://w.atwiki.jp/dragonquarter-triage/pages/23.html
