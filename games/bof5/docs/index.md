# [50000] Introduction

Technical documentation and source references for Breath of Fire V: Dragon Quarter. Current notes cover the PlayStation 2 game, existing native-port research, archives, text, saved state and community tools.

<!-- illustration:bof5-rpgfan-party-corridor -->
![Lin and Nina stand together on the lift train platform at EndSector.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-ss-022.jpg)

*Lin and Nina stand together on the lift train platform at EndSector.*

Dragon Quarter gallery image; capture region and revision unidentified. Capcom (game imagery); RPGFan (gallery publication and host). Mike Salbato is named on the media index; individual screenshot capture credit is not established. Identified by comparison with part 7 of the Breath of Fire: Dragon Quarter playthrough at the Let's Play Archive. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-screenshots/).
<!-- /illustration:bof5-rpgfan-party-corridor -->

<!-- illustration:bof5-capcom-scene-tutorial-girl -->
![Capcom titles this scene 教えたガール登場！ The menu offers battle tips and an explanation of Give Up.](https://www.4gamer.net/games/227/G022777/20150831057/SS/008.jpg)

*Capcom titles this scene 教えたガール登場！ The menu offers battle tips and an explanation of Give Up.*

Publisher image from an August 31, 2015 series announcement; pictured platform and revision unidentified. Capcom (game imagery and announcement); 4Gamer / Aetas (publication and host). Capturer not named. [Source](https://www.4gamer.net/games/227/G022777/20150831057/).
<!-- /illustration:bof5-capcom-scene-tutorial-girl -->

<!-- illustration:bof5-english-tutorial-girl -->
![The girl with the puppet offers combat tips to Ryu's partner Bosch. The choices match the Japanese picture.](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2002/99-099.png)

*The girl with the puppet offers combat tips to Ryu's partner Bosch. The choices match the Japanese picture.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Scintilla (Breath of Fire: Dragon Quarter playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2002/).
<!-- /illustration:bof5-english-tutorial-girl -->

<!-- illustration:bof5-capcom25-trio -->
![Ryu, Nina and Lin stand among stacked crates. Lin holds her gun behind her shoulder.](https://cdn.capcom-unity.com/capcom-unity.com/user/nukacola/breath_of_fire/e2bba681ebeb4310efc33a8956eb6764.png)

*Ryu, Nina and Lin stand among stacked crates. Lin holds her gun behind her shoulder.*

Capcom USA article image; platform and revision not stated. Capcom (game imagery); Patrick Kulikowski, Capcom USA (article and host). Capturer not named. [Source](https://news.capcomusa.com/2018/04/03/breath-of-fire-looking-back-at-25-years).
<!-- /illustration:bof5-capcom25-trio -->

## [50001] Guide index

| Subject | Start here |
| --- | --- |
| All chapters | [Master index](master-index.md) |
| Sources and authors | [Resource directory](resources/index.md) |
| Editions and compatibility | [Game versions](releases/index.md) |
| Guide books, the book of drawings and music | [Books and Music](releases/books-and-music.md) |
| How the game was made, and all release dates | [How the Game Was Made](releases/making-of.md) |
| Existing native port | [Recompilation research](native-ports/index.md) |
| Code and rendering | [Technical reference](technical/index.md) |
| Archives and text | [File formats](file-formats/index.md) |
| Official drawings and early sketches | [Official artwork](graphics/artwork.md) |
| Model drawing and texture state | [Graphics](graphics/index.md) |
| Area transitions and story words | [Events and runtime state](scripting/index.md) |
| Colony entrance and evidence | [Ant Colony](fairy-colony/index.md) |
| D-Counter, combat and SOL | [Game systems](combat/index.md) |
| Saving, traps, combos, D-Counter, SOL and D-Ratio explained | [Playing Breath of Fire V](combat/playing.md) |
| Short rounds for experience, money and rare items | [Repeat runs](combat/repeat-runs.md) |
| Names of places and people in Japanese and English | [Places](story/walkthrough.md#52456), [people](story/walkthrough.md#52457) |
| Bosses with HP, Japanese names, advice and pictures | [Bosses of Breath of Fire V](combat/bosses.md) |
| 72 ordinary enemies with weak points, items, places and pictures | [All ordinary enemies](combat/monsters.md) |
| Every skill of Ryu, Nina and Lin, combinations, dragon form and shields | [Skills](combat/skills.md) |
| Weapons, suits, shields and items with prices | [Equipment and items](combat/equipment.md) |
| Treasure boxes, D-Ratio doors and what bosses carry | [Treasure](combat/treasure.md) |
| All fifty floors of Kokon Horay with their treasure | [Kokon Horay](combat/kokon-horay.md) |
| Raw save offsets | [Save data](save-data/index.md) |
| Editors and translations | [Tools and modifications](tools/index.md) |
| Evidence and missing work | [Research](research/index.md) |
| Story scenes chosen by Capcom | [Story scenes](story/index.md) |
| The lift train, Nina, Lin, the first fight with Bosch, LowSector and BioCorp | [The journey, part 1](story/journey.md) |
| Zeno, the Dark Rangers, the Regents, Trinity, Lifeline, PowerOne and Centre | [The journey, part 2](story/journey-2.md) |
| Elyon, the main gate, Chetyre and the ending | [The journey, part 3](story/journey-3.md) |
| The way through the game in order | [Walkthrough](story/walkthrough.md) |
| When each SOL scene appears | [SOL scenes](story/sol-scenes.md) |

## [50002] Scope

The strongest inspected code references target North American PlayStation 2 `SLUS-20499`. European text and Japanese packaging have separate sources. A source reader, an author's runtime report and a locally reproduced result are different evidence.

No disc image, executable, original save or protected audio was downloaded or tested. These notes document existing work and credit its authors. They are not a complete format specification or a new implementation.

## [50003] Name entry

<!-- illustration:bof5-rpgfan-name-entry -->
![The name-entry screen combines an identity card, Ryu's portrait and an on-screen keyboard.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-ss-01.jpg)

*The name-entry screen combines an identity card, Ryu's portrait and an on-screen keyboard.*

Dragon Quarter gallery image; capture region and revision unidentified. Capcom (game imagery); RPGFan (gallery publication and host). Mike Salbato is named on the media index; individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-screenshots/).
<!-- /illustration:bof5-rpgfan-name-entry -->

## [50004] Character artwork

<!-- illustration:bof5-artwork-ryu -->
![Ryu holds a sword behind him.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-art-04.jpg)

*Ryu holds a sword behind him.*

Artwork from an RPGFan gallery; original publication and date not stated there. Capcom (game artwork); RPGFan (gallery publication and host). Artist not individually credited on the gallery page. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-artwork/).
<!-- /illustration:bof5-artwork-ryu -->

<!-- illustration:bof5-artwork-nina -->
![Nina has red wing-like shapes on her back.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-art-02.jpg)

*Nina has red wing-like shapes on her back.*

Artwork from an RPGFan gallery; original publication and date not stated there. Capcom (game artwork); RPGFan (gallery publication and host). Artist not individually credited on the gallery page. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-artwork/).
<!-- /illustration:bof5-artwork-nina -->

These drawings come from RPGFan's artwork gallery. Many more are on [Official artwork](graphics/artwork.md).
