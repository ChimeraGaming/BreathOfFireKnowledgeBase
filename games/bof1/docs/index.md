# [10000] Introduction

Breath of Fire I has separate Super Nintendo and Game Boy Advance implementations. This guide brings together existing technical research, tools, patches and player references. Initial source review: 30 December 2026.

<!-- illustration:bof1-capcom-portal-005 -->
![ジュダス tells the soldiers that the order is to leave no one with the blood of the 白竜 (Light Dragons).](https://www.4gamer.net/games/227/G022777/20150813040/SS/005.jpg)

*ジュダス tells the soldiers that the order is to leave no one with the blood of the 白竜 (Light Dragons).*

Japanese promotional image published August 13, 2015; pictured platform and revision unidentified. Capcom (game image); Gueed (editor); 4Gamer / Aetas (publication). Capturer not named. [Source](https://www.4gamer.net/games/227/G022777/20150813040/).
<!-- /illustration:bof1-capcom-portal-005 -->

<!-- illustration:bof1-english-005 -->
![Jade says that the orders were to eliminate all Light Dragons.](https://lparchive.org/Breath-of-Fire/Update%2001/44-036.png)

*Jade says that the orders were to eliminate all Light Dragons.*

English screenshot with Game Boy Advance colors from a playthrough; region not stated. Capcom (game imagery); Scintilla (Breath of Fire playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire/Update%2001/).
<!-- /illustration:bof1-english-005 -->

<!-- illustration:bof1-capcom-scene-earth-key -->
![Capcom titles this scene 大地の鍵入手. The message asks whether to take something like a key from the middle.](https://www.4gamer.net/games/227/G022777/20150831057/SS/009.jpg)

*Capcom titles this scene 大地の鍵入手. The message asks whether to take something like a key from the middle.*

Publisher image from an August 31, 2015 series announcement; pictured platform and revision unidentified. Capcom (game imagery and announcement); 4Gamer / Aetas (publication and host). Capturer not named. [Source](https://www.4gamer.net/games/227/G022777/20150831057/).
<!-- /illustration:bof1-capcom-scene-earth-key -->

<!-- illustration:bof1-english-earth-key -->
![The message says that you find a key and asks if you will take it.](https://lparchive.org/Breath-of-Fire/Update%2003/35-032.png)

*The message says that you find a key and asks if you will take it.*

English screenshot with Game Boy Advance colors from a playthrough; region not stated. Capcom (game imagery); Scintilla (Breath of Fire playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire/Update%2003/).
<!-- /illustration:bof1-english-earth-key -->

<!-- illustration:bof1-capcom-scene-nina-rescue -->
![Capcom titles this scene ニーナのピンチを救うリュウ. Ryu stands below Nina and her captor. The text: "I only had to throw this girl in, and the medicine for eternal life would have been finished..."](https://www.4gamer.net/games/227/G022777/20150831057/SS/010.jpg)

*Capcom titles this scene ニーナのピンチを救うリュウ. Ryu stands below Nina and her captor. The text: "I only had to throw this girl in, and the medicine for eternal life would have been finished..."*

Publisher image from an August 31, 2015 series announcement; pictured platform and revision unidentified. Capcom (game imagery and announcement); 4Gamer / Aetas (publication and host). Capturer not named. [Source](https://www.4gamer.net/games/227/G022777/20150831057/).
<!-- /illustration:bof1-capcom-scene-nina-rescue -->

<!-- illustration:bof1-lp-nina-rescue -->
![The Wizard says that he was close to perfecting the Eternal Life Potion. Ryu stands below Nina and the Wizard.](https://lparchive.org/Breath-of-Fire/Update%2006/31-026.png)

*The Wizard says that he was close to perfecting the Eternal Life Potion. Ryu stands below Nina and the Wizard.*

English version. Capcom (game imagery); Scintilla (Breath of Fire playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire/Update%2006/).
<!-- /illustration:bof1-lp-nina-rescue -->

<!-- illustration:bof1-capcom-art-print -->
![Nina spreads her wings before the large face of Ryu. Behind her are Bleu with her staff, Bo with his bow and Ox. Below them are Gobi with his abacus, Mogu with his claws, and Karn, who is small and dark. Capcom sold this official artwork as an art print in 2015.](https://www.4gamer.net/games/227/G022777/20150831057/SS/011.jpg)

*Nina spreads her wings before the large face of Ryu. Behind her are Bleu with her staff, Bo with his bow and Ox. Below them are Gobi with his abacus, Mogu with his claws, and Karn, who is small and dark. Capcom sold this official artwork as an art print in 2015.*

Publisher image from an August 31, 2015 series announcement; pictured platform and revision unidentified. Capcom (game imagery and announcement); 4Gamer / Aetas (publication and host). Capturer not named. [Source](https://www.4gamer.net/games/227/G022777/20150831057/).
<!-- /illustration:bof1-capcom-art-print -->

<!-- illustration:bof1-rpgfan-title-screen -->
![The title screen shows the Breath of Fire logo above PRESS START.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-ss-023.gif)

*The title screen shows the Breath of Fire logo above PRESS START.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-screenshots/).
<!-- /illustration:bof1-rpgfan-title-screen -->

<!-- illustration:bof1-poppo-title-screen -->
![Flames burn 竜の戦士 into the logo on the Japanese title screen, and PUSH START appears. The picture moves.](https://www.dragnier.net/wp-content/uploads/2025/10/Breath-of-Fire-Ryuu-no-Senshi-SFC-Title-Screen-Intro-4X-PAR.gif)

*Flames burn 竜の戦士 into the logo on the Japanese title screen, and PUSH START appears. The picture moves.*

Japanese Super Famicom version, named by the gallery. Capcom (game imagery); Odjn Ryu (moving picture); Dragnier (publication and host). [Source](https://www.dragnier.net/breath-of-fire/breath-of-fire-gifs/).
<!-- /illustration:bof1-poppo-title-screen -->

[Scope](#10001) | [Contents](#10002)

## [10001] What is covered

The first survey inspected project source, build files, save-layout tables and patch documentation. It establishes several useful version-specific structures. No retail game, save, patch or native port was run for this survey. Map rendering, complete event opcodes and a full ROM/RAM map remain open research.

## [10002] Guide contents

| Start here | Contents |
| --- | --- |
| [Master index](master-index.md) | Every published chapter |
| [Resource directory](resources/index.md) | Existing work and its creators |
| [Game versions](versions/index.md) | Distinct target images and fingerprints |
| [Concept art and official artwork](assets/artwork.md) | The concept art from 1991, the drafts of the American box, the sketches for the Game Boy Advance, and drawings of the heroes, villains, dragons, fusions, monsters, bosses and keys |
| [Drawings of weapons, armor and items](assets/item-drawings.md) | 42 official drawings of swords, shields, food and tools |
| [Books, comics and music](versions/books-and-music.md) | Three comics, the guide books and the music |
| [How the Game Was Made](versions/making-of.md) | The plan, the first heroes and the way to America |
| [Native ports](ports/index.md) | SNES and GBA recompilation projects |
| [Decompilation](decompilation/index.md) | GBA disassembly and matching projects |
| [Technical specifications](technical/index.md) | Address models and memory |
| [File formats](file-formats/index.md) | Room records, text and graphics |
| [Game engine](engine/index.md) | Tasks, event dispatch and GBA callback candidates |
| [Maps](maps/index.md) | SNES layers/walk attributes and GBA map readers |
| [Combat](combat/index.md) | Enemy records, HP and reward consumers |
| [Bosses](combat/bosses.md) | Every boss with place, HP, Japanese name and advice, in Japanese and English pictures |
| [What each boss does](combat/boss-attacks.md) | The attacks of every boss with the damage of their magic, weaknesses, and the level one player won at |
| [Monsters](combat/monsters.md) | 80 ordinary enemies with HP, experience, drops and place, and the Japanese names of all enemies |
| [Dragons and fusions](combat/dragons-and-fusions.md) | Every dragon of リュウ (Ryu) and every fusion of ダンク (Karn), with strength, place and way to get it |
| [Weapons](items/weapons.md), [armor](items/armor.md), [items](items/list.md), [shops](items/shops.md) | Full lists with the Japanese and English names |
| Treasure of the [first half](items/treasure.md) and the [second half](items/treasure-2.md) | 344 finds in 52 places, in Japanese and English |
| [Save data](save-data/index.md) | Separate SNES and GBA layouts |
| [Modding](modding/index.md) | Patches and translations |
| [Development tools](tools/index.md) | Editors and randomizers |
| [Research](research/index.md) | Evidence and remaining gaps |
| [Credits](credits/index.md) | Researchers, creators and rights |
| [Playing the game](playing/index.md) | Menus, battle, ailments, field skills and characters |
| [Walkthrough](playing/walkthrough.md) | The way through the whole game in order |
| [The eight heroes](playing/heroes.md) | What each hero can do on the map and in battle, with the best equipment |
| [Battle words and field skills](playing/battle-words-and-field-skills.md) | What the Japanese battle screen says for each spell, where モグ (Mogu) digs things up, fruit from trees, and where Warp does not go |
| [Tips and secrets](playing/tips-and-secrets.md) | The rules of battle, useful tricks, Chun-Li in Bleak and other secrets |
| [Party and equipment for the bosses](items/best-equipment.md) | Who should fight when, what to wear at the end, and things to use in battle |
| [Items that run out](items/limited.md) | What exists only once or is sold only for a time |
| [Unused items](items/unused.md) | 75 items that are in the data but not in the game |
| [Dungeon maps with every chest](maps/dungeons.md) | 41 floor maps from カンタベル城 (Camlon Castle) to the 岩の巨人 (Stone Robot), with the treasure in both languages |
| [Dungeon maps, part 2](maps/dungeons-2.md) | 58 floor maps from 湖畔の洞窟 (Lake Cave) to the laboratory near 風の村 (Gust) |
| [Dungeon maps, part 3](maps/dungeons-3.md) | 75 floor maps of the shrines, the digging places, the dreams and the last dungeons up to 浮遊要塞 (Obelisk) |
| [Town maps](maps/towns.md) | 59 maps of every town and village, outside and inside the houses, with every treasure |
| [Ways through the mazes](maps/mazes.md) | Floor maps and routes of the towers in the two dreams and of 時空の塔 (Tock) |
| [DrWarp and places you cannot reach](maps/warp-and-unused-places.md) | The item that jumps to any place by number, the unused places, a patch and a list of all numbers |
| [Story scenes](story/index.md) | Scenes that Capcom chose, with its own titles |
| [The journey, part 1](story/journey.md) | The first places of the game in order, from the burning village to Winlan |
| [The journey, part 2](story/journey-2.md) | Tantar, the Forest of Despair, Agua, the Stone Robot and Auria |
| [The journey, part 3](story/journey-3.md) | Bleak, Arad, Krypt, the Tower of Darkness and the ship of the Dark Dragons |
| [The journey, part 4](story/journey-4.md) | The sea trip, Prima, Gant, Ox and the first fusion |
| [The journey, part 5](story/journey-5.md) | The fort, Nabal Castle, Wisdon, Bleu and the defense of Prima |
| [The journey, part 6](story/journey-6.md) | Camlon, Tunlan, Gust, the Lab of Cort and Nicholie |
| [The journey, part 7](story/journey-7.md) | The bridge, Gramor, the princess of Tunlan and the dream of Mogu |
| [The journey, part 8](story/journey-8.md) | Spring, Spyre and the nightmare of Mote |
| [The journey, part 9](story/journey-9.md) | The last fusions, Carmen, Tock and Cerl |
| [The journey, part 10](story/journey-10.md) | The fruit for Cerl, Nina lost in time and the Great Bird |
| [The journey, part 11](story/journey-11.md) | The last dragon gear, Rudra, Agni, Scande and Zog |
| [The journey, part 12](story/journey-12.md) | Sara, Pagoda, Obelisk, Jade, Tyr and the ending |

[Search](search.md) | [Master index](master-index.md)
