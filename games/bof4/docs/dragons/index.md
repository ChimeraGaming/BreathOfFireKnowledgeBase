# [41500] Dragon Transformations

Ryu and Fou-Lu transform through Meditate. Their dragon HP, human combatant state and summoned-dragon abilities are separate subjects. [Red Herring's form reference][forms]. The technical notes below concern the USA PlayStation source annotations at `8906ac0` and Red Herring's research at `f668731`; the Japanese player reference has its own naming and version limits.

<!-- illustration:bof4-artwork-aura-dragon -->
![This sheet of dragon sketches is headed オーラドラゴン (aura dragon), with クレーターのドラゴン (dragon of the crater) below it. The notes say that triangles or squares would do as well for the shape at the top, and that the pupil glows in an eye that is black where it would be white.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-art-auradragon1.jpg)

*This sheet of dragon sketches is headed オーラドラゴン (aura dragon), with クレーターのドラゴン (dragon of the crater) below it. The notes say that triangles or squares would do as well for the shape at the top, and that the pupil glows in an eye that is black where it would be white.*

Artwork from an RPGFan gallery; original publication and date not stated there. Capcom (game artwork); RPGFan (gallery publication and host). Artist not individually credited on the gallery page. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-artwork/).
<!-- /illustration:bof4-artwork-aura-dragon -->

<!-- illustration:bof4-artwork-grass-dragon -->
![This dragon sketch is headed 草ドラゴン.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-art-ta-pu.jpg)

*This dragon sketch is headed 草ドラゴン.*

Artwork from an RPGFan gallery; original publication and date not stated there. Capcom (game artwork); RPGFan (gallery publication and host). Artist not individually credited on the gallery page. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-artwork/).
<!-- /illustration:bof4-artwork-grass-dragon -->

All forms, breaths and moves in Japanese and English are on [Dragon forms and their moves](forms.md).

Contents: [HP records](#41501), [selection](#41502), [spell tables](#41503), [Japanese reference](#41504), [open questions](#41505).

## [41501] Dragon HP has a separate record

plaught-armor identifies GAME function `0x80195F40(i)` as returning a six-byte dragon record. The cited bases are `0x8011B8D8` for Ryu and `0x8011B8FC` for Fou-Lu when chapter state `0x8011B6B4` equals 6.

| Relative field | Source-described meaning |
| --- | --- |
| `+0` | Flags: `0x01` owned, `0x80` upgraded |
| `+2` | u16 current dragon HP |
| `+4` | u16 maximum dragon HP |

These are RAM records, not complete-save offsets. The transformed combatant carries bit 0 at `+0x1A3` and character ID 7 for Ryu or 8 for Fou-Lu. The reversion paths at `0x801C0824` and `0x801C10DC` store HP back to the dragon record, clear that bit, restore human ID 0 or 6 and rebuild the combatant through GAME `0x8019671C`. This describes why the persistent dragon record must remain distinct from the current battle copy. [Original-path annotations][battle].

## [41502] Selection uses both a table and live HP

The menu table at `0x801C6000` in overlay 050 has four rows of six entries. The notes identify row 2 for Fou-Lu's chapter and the next row when the selected record has upgrade flag `0x80`. Adding 211 to the entry gives the form action ID. The picker at `0x801D0254`, substate 2 of menu state 1, requires nonzero HP in the dragon record. Stored ownership and upgrade flags do not by themselves establish every story or menu prerequisite. [Picker and table notes][battle].

The same source lists form actions 211 through 224. Red Herring's [internal-order reference][forms] begins Aura, Kaiser, Wyvern, Weyr, Astral and Tyrant. These internal action IDs are separate from the six-byte HP-record fields and the eight-byte spell rows below.

## [41503] Form spells use another table

Red Herring identifies eight-byte spell-table entries at file offset `0x1C32C` in `BIN/BATTLE/BTLCOMD.EMI`. The corresponding table occurs at different offsets in BWORLD containers: the note gives `0x7232C` for `AREAB000.EMI` and `0x7032C` for `AREAB001.EMI`. A RAM address, a form ID and a container offset are different coordinates. [Original table locations][forms].

<!-- illustration:bof4-rpgfan-foulu-magic -->
![A Japanese battle list has 地破土 selected. The text above it says single-target earth magic, CL2. The last entry, 変身かいじょ, ends the transformation.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0168.gif)

*A Japanese battle list has 地破土 selected. The text above it says single-target earth magic, CL2. The last entry, 変身かいじょ, ends the transformation.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-foulu-magic -->

<!-- illustration:bof4-lp-foulu-waterspout -->
![Fou-Lu, changed into a dragon form, has Waterspout selected. The text above calls it a water attack. The last entry is Revert Form.](https://lparchive.org/Breath-of-Fire-IV/Update%2031/22-Breath_of_Fire_IV_01614.jpg)

*Fou-Lu, changed into a dragon form, has Waterspout selected. The text above calls it a water attack. The last entry is Revert Form.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2031/).
<!-- /illustration:bof4-lp-foulu-waterspout -->

The note says that the first dragon spell is locked before Chapter 3. Its printed instructions show a chapter-flag byte reader, a bit-index mask of 7, extraction of one bit, and `sltiu ... ,1` producing one when the returned low byte is zero. That fragment does not include every caller argument or a complete spell-table layout; the broad chapter interpretation remains Red Herring's annotation. [Pre-Chapter 3 instructions][chapter].

## [41504] Japanese names and progression reports

Sigre's original Japanese [Dragon Data page][sigre] separates transformation forms from summoned dragons, and names each form's user and acquisition route. For example, it gives ワイバーン to Ryu after obtaining イグニス at ギガ山, and サーペント to Fou-Lu after アクエリアス. Those guide labels are not a verified localization mapping to the USA action IDs.

The heading lists upgrade scores `10000 / 20000 / 35000 / 50000`, but its form rows generally say only that a sufficient Game Score is needed. It also describes linked upgrades for the Wyvern/Serpent pair. The table alone does not assign a unique threshold or exact comparison operator to every form. Its dated ranking announcement elsewhere on the site does not date this dragon page. Credit: Sigre, Personal heaveN; ne.jp is the web host. [Original table and creator footer][sigre].

Delldongo and Tennee's PAL guide instead lists `10000 / 25000 / 35000 / 50000`. The second threshold therefore disagrees by 5000 points. Neither text supplies the original comparison instructions or a controlled regional comparison, so this remains a source disagreement rather than an established Japan/PAL difference. [RPG Soluce's dragon page][pal].

## [41505] Remaining checks

Complete stat rebuilding, AP upkeep, upgrade comparisons, all spell operands, story prerequisites and HP-restoration callers still need their original consumers. No transformation, save or retail executable was run for these notes. Do not transfer the USA addresses to Japanese/PAL PlayStation or Windows releases. [Healing-state masks](../combat/healing.md#41235) describe a different provisional effect field.

[Combat](../combat/index.md) | [Save data](../save-data/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md#L618-L635
[forms]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Dragon%20Forms.md#L1-L29
[chapter]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Dragon%20Forms.md#L187-L198
[sigre]: https://www.ne.jp/asahi/personal/heaven/games/bof4/dragon.html
[pal]: https://www.rpgsoluce.com/soluces/ps1/bof4/quetes/dragons.htm
