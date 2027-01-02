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
4. The 銀行 (bank) pays off in a second run. Its last stage is マカ取引, trading in マカ. The rate moves between about 100 and 250, so buying low and selling high roughly doubles the money.

The colony carries over after a SOL, so rooms from the first run stay useful. These are the findings of one player and were not tested here.

[Ranking and SOL](../combat/ranking-and-sol.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[labs]: https://famicom.doorblog.jp/archives/50299457.html
[progress]: https://w.atwiki.jp/dragonquarter-triage/pages/20.html
[research]: https://w.atwiki.jp/dragonquarter-triage/pages/23.html
