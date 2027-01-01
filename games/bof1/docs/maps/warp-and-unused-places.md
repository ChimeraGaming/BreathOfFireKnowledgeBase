# [10910] DrWarp and Places You Cannot Reach

The data of Breath of Fire has an item that takes the party to any place by number. It is DrWarp in the English version and どこでもドア in the Japanese one. Nobody can find or buy it in the game. With it, players have walked through places that the normal game never opens.

We have not tried any of this ourselves. Each part names the source it comes from. Save first, because some numbers freeze the game.

Contents: [The item](#10911), [Places you cannot reach](#10912), [The Pixel Navigator patch](#10913), [Where each number leads](#10914).

## [10911] The item

どこでもドア means "anywhere door" and is the name of the door of Doraemon. The [item list of kwhazit](https://kwhazit.ucoz.net/trans/BoF1/genitem.html) calls it a debugging item that reaches several unused and even incomplete areas.

| Version | How players get it | Source |
| --- | --- | --- |
| English Super Nintendo version | The Pro Action Replay code `7E514036` turns the first item in the bag into DrWarp. The bag needs at least one item, such as the V.Ptn from the burning chest | [Flying Omelette](https://flyingomelette.com/oddities/oddities26.html) |
| Japanese Super Famicom version 1.0 | Item 36 in the cheat codes of ゲームの里 | [改造コード](https://gesato.com/sfc/bof/code.html) |
| Game Boy Advance version, USA | The patch of Pixel Navigator, see [below](#10913) | [Pixel Navigator](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Romhacking/GBA/BOF1/README.md) |

Used outside battle, the item shows a number of four digits in hexadecimal. Right and left change it by 1, up and down by 10, and R and L by 100.

Flying Omelette advises to wait until the opening is over, or the screen keeps flashing red. After that, leave the town and get into one battle. Otherwise the music of the world map goes on and hides the music of the bar in Nanai.

## [10912] Places you cannot reach

In the normal game ナナイ王国 (Nanai) is only open at night, and it is destroyed soon after. Guards stand in front of some houses.

<!-- illustration:bof1-journey-guard-in-10912-japanese -->
![The guard at the entrance of ナナイ王国 (Nanai) sleeps at night.](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/02/ffecee46441006ca4b4af38bea6e9701.png)

*The guard at the entrance of ナナイ王国 (Nanai) sleeps at night.*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃2). [Source](https://studiopoppo.jp/poppoblog/game-play/52875/).
<!-- /illustration:bof1-journey-guard-in-10912-japanese -->

<!-- illustration:bof1-journey-guard-in-10912-english -->
![Ryu passes the sleeping guard at the entrance of Nanai.](https://lparchive.org/Breath-of-Fire/Update%2003/4-003.png)

*Ryu passes the sleeping guard at the entrance of Nanai.*

English screenshot with Game Boy Advance colors from a playthrough; region not stated. Capcom (game imagery); Scintilla (Breath of Fire playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire/Update%2003/).
<!-- /illustration:bof1-journey-guard-in-10912-english -->

| Place | Number | What is there | Source |
| --- | --- | --- | --- |
| Nanai by day | 0023 | Only one guard walks through the town, so all the houses can be entered | [Flying Omelette](https://flyingomelette.com/oddities/oddities26.html) |
| The bar of Nanai | 0043 | A bar with guests and a piano tune that plays nowhere else in the game. At night a guard blocks its door | [Flying Omelette](https://flyingomelette.com/oddities/oddities26.html) |
| A house in the upper left of Nanai |  | A room that looks unfinished | [Flying Omelette](https://flyingomelette.com/oddities/oddities26.html) |
| Nanai after its fall |  | The town still stands. The guests of the bar are gone, and only the shopkeepers are left | [Flying Omelette](https://flyingomelette.com/oddities/oddities26.html) |
| A ruined Dragon Shrine | 0071 | Stairs up and down, and two side rooms with chests that do not open. Blue Slimes roam here. An altar without a statue freezes the game when it is searched | [Flying Omelette](https://flyingomelette.com/oddities/oddities26.html) |
| A scrambled room below that shrine |  | Its edge leads to an empty tower of Scande with an innkeeper and a place to save | [Flying Omelette](https://flyingomelette.com/oddities/oddities26.html) |
| Pictures of the story scenes | 0066 and near it | The party walks over the large pictures, such as the head of Sara and the title screen | [Flying Omelette](https://flyingomelette.com/oddities/oddities26.html) |
| 没城, an unused castle | 070 to 074 | Five parts of a castle that the game never uses | [改造コード](https://gesato.com/sfc/bof/code.html) |
| 没洞窟, an unused cave | 0A7 | A cave that the game never uses | [改造コード](https://gesato.com/sfc/bof/code.html) |

The sources do not agree on every number. ゲームの里 has the bar of Nanai at 023 and the town at 018, for the Japanese version 1.0. Flying Omelette has the town at 0023 and the bar at 0043, for the English version. Both have something unused at 071, but one calls it a castle and the other a Dragon Shrine.

Flying Omelette shows a picture of most of these places. Its pictures cannot be shown on other websites, so please open [the page itself](https://flyingomelette.com/oddities/oddities26.html) to see them.

## [10913] The Pixel Navigator patch

ChimeraGaming made an experimental patch for the USA Game Boy Advance version. It opens a list of places when DrWarp is used from the item menu. The player picks a map, can type in a position, and taps Warp. Return brings back the game as it was before the jump.

| What you need | Detail |
| --- | --- |
| Game | Your own copy of the USA Game Boy Advance version, revision 0, unchanged |
| App | Pixel Navigator 0.4.4, running beside the game, with DrWarp turned on in its settings |
| Patch | [bof1_drwarp_044.ips](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Romhacking/GBA/BOF1/bof1_drwarp_044.ips), or the app makes the patched copy itself |
| Bag | One free place for the item |
| Save | Keep a normal save of your own. The patch does not repair unfinished places |

Its [map catalog](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Romhacking/GBA/BOF1/MAPS.md) lists all 496 maps of this version. These are the ones it describes as special:

| Map | Position | What is there |
| --- | --- | --- |
| 390 | X 520, Y 9244 | The ruined shrine from the outside, checked against the picture of Flying Omelette |
| 271 | X 6008, Y 36460 | The inside that is linked to this shrine |
| 102, 103 | X 632, Y 28796 | A large face, once in pale colors and once in purple |
| 104 | X 136, Y 28796 | The title picture |
| 395 to 399 | see the catalog | Pictures of story scenes. Two of them are scrambled |

Pixel Navigator counts in normal numbers, not in hexadecimal. Its author notes that the pictures belong to story scenes, so they are not proof of an unused place.

Map 112 to 116 have no name in the Game Boy Advance version. In hexadecimal these are 070 to 074, the numbers of the unused castle in the Japanese list. Many other numbers match in the same way, such as 102 and 066 for the large face, and 104 and 068 for the title. This is our own comparison of the two lists. The author of the patch found that 71 of the Super Nintendo version is not the same place on the Game Boy Advance.

## [10914] Where each number leads

ゲームの里 wrote down what it found at every number from 000 to 1F4 in the Japanese Super Famicom version 1.0. Everything from 1F5 on is broken. The guide notes that the game does not show the names of these places, so some names are its own. The table is sorted by place. The numbers are hexadecimal.

| Place | Numbers |
| --- | --- |
| ナナイ王国北東の木 (tree northeast of Nanai) | 000 |
| ドラグニール (Drogen) | 001, 019, 050, 1BE; before the attack (襲撃前) 005 |
| ウィンディア (Winlan) | 002, 01A, 01D; inn (宿屋) 009; bridge (橋) 010, 06D; weapon shop (武器屋) 020; item shop (道具屋) 024; houses (家) 027 to 02C, 02F, 030, 085; castle (城) 06E, 06F, 1F3 |
| タタール南の祠 (shrine south of Tantar) | 003, 10D |
| ガンツ西の祠 (shrine west of Gant) | 004, 10E |
| OP家 (house of the opening) | first floor, freezes the game (1F) 006 |
| 光の町 (Auria) | 088; item shop (道具屋) 007, 12C, 12D; mansion (屋敷) 109 to 10C, 12A, 12B; guardroom (詰所) 120, 121; houses (家) 122 to 129; inn (宿屋) 12E; shrine (祠) 12F |
| ガンツ (Gant) | 0FC; house at the back (奥の家) 008; houses (家) 147 to 14F; inn (宿屋) 150; weapon shop (武器屋) 151; item shop (道具屋) 152; shrine (祠) 153 |
| 闇の町 (Bleak) | 0D4; houses (家) 00A, 0F0 to 0F7; weapon shop (武器屋) 0F8; item shop (道具屋) 0F9; shrine (祠) 138 |
| 風の村 (Gust) | 0D7; houses (家) 00B, 139 to 13E; shrine (祠) 142; inn (宿屋) 143; item shop (道具屋) 144; weapon shop (武器屋) 145 |
| 渦巻き込まれイベ (scene in the whirlpool) | 00C |
| カンタベル (Camlon) | 037 to 039, 089; mansion (屋敷) 00D to 00F, 012, 014 to 017; houses (家) 045 to 04C, 04E, 1F4; shrine (祠) 04F; castle (城) 090 |
| ロメロ村 (Romero) | 011, 01B, 0BF, 0C0; inn (宿屋) 01E; weapon shop (武器屋) 021; item shop (道具屋) 025; houses (家) 02E, 031 to 035, 076; chief's house (村長家) 04D, 1E5 |
| タタール南の花畑 (flower field south of Tantar) | 013, 0FB |
| ナナイ王国 (Nanai) | 018; before the fall (崩壊前) 01C, 01F; weapon shop (武器屋) 022; bar (酒場) 023; item shop (道具屋) 026; houses (家) 03A to 044; castle (城) 08B to 08D, 091 to 094, 098 to 09A, 09E, 09F, 0A2 to 0A6, 0A9, 0AA, 0AD to 0B0, 0BA, 0BE |
| The screen turns dark (暗転) | 02D, 104, 1D1, 1D6 |
| ラムイの森 (Ramui Woods) | 036 |
| アウラの洞窟 (Aura Cave) | 1B7; entrance (入口) 051, 053; exit (出口) 052, 054 |
| カーマの塔 (Karma) | 055, 07B to 07E; deep inside (奥) 07F to 084 |
| 嘆きの森 (Forest of Despair) | 056 |
| トトール村 (Tuntar) | 079, 07A; before the fall (崩壊前) 057; houses (家) 058 to 05B, 087; inn (宿屋) 05C; item shop (道具屋) 05D |
| タタール村 (Tantar) | 077, 078; houses (家) 05E to 060, 086; chief's house (村長家) 061, 062; inn (宿屋) 063; weapon shop (武器屋) 064; shrine (祠) 065 |
| キュラ-カットイン (picture of Cort) | 066 |
| バグ-カットイン (broken picture) | 067 |
| タイトル-カットイン (picture of the title) | 068 |
| ネズミの巣 (Mouse Hole) | 069, 102 |
| 帝都 (Scande) | 11E, 194 to 198, 1BF, 1E0 to 1E4, 1E6; underground (地下) 06A, 199 |
| Broken place (バグ) | 06B, 06C, 08E |
| 没城 (unused castle) | 070 to 074 |
| 音楽の国 (Tunlan) | 185; castle (城) 075, 1BC, 1C5, 1CA; department store (デパート) 1C0; item shop (道具屋) 1C1; houses (家) 1C2, 1C6 to 1C9; weapon shop (武器屋) 1C3; inn (宿屋) 1C4; shrine (祠) 1E8 |
| パスラの浮島 (Agua) | 08A, 0B2 to 0B8; castle (城) 1DA to 1DD |
| ランクル習得の祠 (shrine where the fusion ランクル (Doof) is learned) | 08F |
| タタール北の洞窟 (cave north of Tantar) | 095 |
| 光の町北の洞窟 (cave north of Auria) | 096 |
| やすらぎの洞窟 (Ease Cave) | 097; under the sea (海中) 11A, 11B |
| コカトリスの森 (GrimFowl forest) | 09B |
| 嘆きの森の砦 (fort in the Forest of Despair) | 09C, 09D, 0A0 |
| 勇者の指輪の洞窟 (cave of the hero's ring) | 0A1, 0A8, 0B1 |
| 没洞窟 (unused cave) | 0A7 |
| 巨人 (Stone Robot) | inside (内部) 0AB, 0AC |
| ヂューン (Arad) | 0B9; houses (家) 130 to 132; elder's house (長老家) 133 |
| 帝国戦艦内部 (inside the warship of the empire) | 0BB, 0BD |
| 海 (sea) | 0BC |
| 光の町東の洞窟 (cave east of Auria) | 0C1 to 0C3, 110 |
| 盗賊の墓 (Krypt) | 0C4 to 0CC |
| グラモール (Gramor) | 0CD; rooms (部屋) 1CB to 1CF |
| ナバルの城 (Nabal Castle) | 0CE, 0CF, 0D5 |
| ガンツ西の隠し砦 (hidden fort west of Gant) | 0D0 to 0D3 |
| 彷徨える町 (Wisdon) | 0D6, 0E0 to 0E3; houses (家) 135 to 137; castle (城) 16A, 16B; shrine (祠) 1E9 |
| 光と闇の塔 (Tower of Darkness) | 0D8 to 0DF |
| 海底火山 (undersea volcano) | 0E4 to 0E7 |
| 悪夢の塔 (Mare Tower) | 0E8 to 0EB, 0EF, 111 to 119; entrance (入口) 1DF |
| トラウマの荒野 (Wilderness) | 0EC, 0EE; deep inside (奥) 146 |
| 悪夢フィールド (field of the nightmare) | 0ED |
| 風の谷 (valley of wind) | 0FA |
| 商都 (Prima) | 0FD; houses (家) 154, 155; shrine (祠) 156, 157; item shop (道具屋) 158 to 15A; storage (預り屋) 15B; inn (宿屋) 15C, 15D, 161; weapon shop (武器屋) 15E to 160, 163; name changer (改名屋) 162; bar (酒場) 164; department store (デパート) 165 |
| チャム村 (Carmen) | 0FE; houses (家) 16C to 16F, 172, 173; inn (宿屋) 170; weapon shop (武器屋) 171; shrine (祠) 174 |
| 悪夢の町 (Mare Town) | 0FF; houses (家) 166; inn (宿屋) 167; shrine (祠) 175 |
| 風の谷の洞窟 (cave in the valley of wind) | 100, 101, 103 |
| 時空の塔 (Tock) | 105 to 108; top floor (最上階) 1B5 |
| ロメロ西の祠 (shrine west of Romero) | 10F, 186 |
| 金蝿の洞窟 (cave of the golden fly) | 11C |
| カエルの洞窟 (Frog Cave) | 11D |
| 海中 (under the sea) | 11F |
| 帝国軍船停泊所 (port of the warships) | 134 |
| 春の村 (Spring) | 180; houses (家) 13F to 141, 176 to 17A; inn (宿屋) 17B; weapon shop (武器屋) 17C; item shop (道具屋) 17D; shrine (祠) 17E |
| カーラの城 (South Castle) | 182; ruins (跡地) 168; inside (内部) 169 |
| 夢の町 (Dream Town) | 181; shrine (祠) 17F; inn (宿屋) 1B8; houses (家) 1B9 to 1BB |
| 元軍師のテント (W-Man Home) | 183, 1BD |
| 無人島 (deserted island) | 184 |
| 浮島帝都 (Obelisk) | 187, 1A0, 1AA to 1B0, 1B6, 1EA to 1ED; in front (前) 188; entrance (入口) 1B3 |
| 世界地図 (world map) | 189 |
| タタール南西の島 (island southwest of Tantar) | 18A, 1E7 |
| 巨人沈下シーン (scene in which the Stone Robot sinks) | 18B |
| セイラカットイン (picture of Sara) | 18C, 18E |
| 最後の力カットイン (picture of さいごのちから (Agni)) | 18D |
| 巨人カットイン (picture of the Stone Robot) | 18F |
| ロメロ北東の竜紋 (dragon crest northeast of Romero) | 190 |
| 帝都南東の竜紋 (dragon crest southeast of Scande) | 191 |
| タタール北東の竜紋 (dragon crest northeast of Tantar) | 192 |
| 春の村南の竜紋 (dragon crest south of Spring) | 193 |
| 女神の塔 (Tyr's Tower) | 19B to 19F; outside (外) 19A |
| 天の塔 (Spyre) | 1A1, 1A8, 1DE; outside (外) 1A2 to 1A7 |
| ミリア撃破シーン (scene after the win over Tyr) | 1A9 |
| ジュダスの間 (room of Jade) | 1B1 |
| ミリアの間 (room of Tyr) | 1B2 |
| 風の村南西の竜紋 (dragon crest southwest of Gust) | 1B4 |
| 闇の町西の洞窟 (cave west of Bleak) | 1D0 |
| ヂューン北の洞窟 (cave north of Arad) | 1D2 |
| グラモール南の洞窟 (cave south of Gramor) | 1D3 |
| 春の村東の洞窟 (cave east of Spring) | 1D4 |
| チャム村南東 (southeast of Carmen) | 1D5, 1D7 |
| チャム村北の洞窟 (cave north of Carmen) | 1D8 |
| 春の村滝洞窟 (waterfall cave of Spring) | 1D9 |
| 光の町北の竜紋 (dragon crest north of Auria) | 1EE |
| チャム村東の竜紋 (dragon crest east of Carmen) | 1EF |
| 海上 (on the sea) | 1F0 to 1F2 |

Source: [改造コード](https://gesato.com/sfc/bof/code.html).

[Maps](index.md) | [Unused items](../items/unused.md) | [Tips and secrets](../playing/tips-and-secrets.md) | [Development tools](../tools/index.md) | [Master index](../master-index.md)
