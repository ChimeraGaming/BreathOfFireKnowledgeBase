# [40900] Maps and World Data

This reference consolidates plaught-armor's USA PlayStation map research and existing readers at `8906ac0`. Addresses belong to `SLUS_013.24` and the named overlay. No map or original asset was loaded here.

## [40901] Containers, blocks and live state

[Map IDs](../file-formats/index.md#40704) select WORLD/AREA containers. The source identifies their map-data payload as entry 4, loaded at `0x80069800`. Map-specific code occupies a separate slot at `0x801F0800`; FLD_MAIN field logic uses `0x801CC800`. A container, map-data block and map overlay are different objects. [Field research](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md), [map-block reader](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/tools/map_block.odin).

| Live field | USA RAM location |
| --- | --- |
| Current map ID | `0x8011C944`, u16 |
| Current section | `0x8011C946`, u8 |
| Loaded map ID | `0x80116BC4`, u16 |
| Map-data block pointer | `0x8011C954` |

A requested map and the currently loaded map can differ during a transition. These values are not disc offsets or a complete map-name database. [Map state](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md).

## [40902] Map-block header

The inspected `map_block.odin` uses a `0x134`-byte header. Multibyte offsets are little-endian and relative to the block.

| Header offset | Reader's interpretation |
| --- | --- |
| `+0x00..+0x03` | Counts for tile layers, model groups, attribute grids and floor descriptors |
| `+0x04` | Eight u32 layer offsets |
| `+0x24` | Thirty-two u32 model-group offsets |
| `+0xA4` | Eight u32 attribute-grid offsets |
| `+0xC4` | Eight u32 floor-descriptor offsets |
| `+0xE4..+0x123` | Material table, not another offset array |
| `+0x124` | Optional extra-table offset |
| `+0x128` | Model-color table offset |

Zero entries identify empty slots in these reader tables. The existing tool preserves parts it does not fully interpret. Its table capacity or output JSON does not prove every game's allowed expansion. Sources: [`MAP_TABLES`, `MAP_SINGLES`, `map_parts`](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/tools/map_block.odin), [block layout](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md).

The same field document's earlier collision overview uses broader grid/layer terminology. The explicit block-layout table and decoder are used here to keep tile layers and floor descriptors separate.

The [field-geometry reference](../graphics/index.md) adds layer-relative headers, row runs, tile/polygon forms and placed-model strides. Its visual records remain separate from the floor/collision data below.

## [40903] Floors, cells and height

A floor descriptor has a tile-layer index at byte `0x00`, attribute-grid index at `0x01`, placed-model count at `0x02` and flags at `0x03`. Its placed models begin at `0x04`, with twelve bytes per record. A section owns a run of floors; floors can share an attribute grid, or have separate grids connected by stairs.

Attribute cells describe walls, exits and transitions. They do not alone provide surface height. The source reads ground geometry separately; a walkability grid is therefore not a complete three-dimensional map. The source's `step_allowed` port also tests paired cell attributes and a live field flag rather than treating all non-wall cells alike. [Floors and collision](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md), [`step_allowed`](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/autoplay.odin).

The [movement reference](movement.md) follows native passability, paired edges, height checks and diagonal stairs. [Encounter checks](encounters.md) distinguish step budgets from battle-pending flags and port rate settings.

## [40904] Exit records

The current section selects a list through the map-overlay header. Lists contain twelve-byte entries and end with destination `0xFFFF`.

| Entry offset | Field |
| --- | --- |
| `+0x00` | u16 destination map |
| `+0x02` | u8 destination section |
| `+0x03` | Bit 0 selects the exit-cell line's axis |
| `+0x04`, `+0x05` | First exit cell's x and z |
| `+0x06`, `+0x08` | Signed 16-bit arrival coordinates |
| `+0x0A` | Number of exit cells |
| `+0x0B` | Arrival/trigger-facing byte |

Arrival coordinates use 256 units per cell in this record, unlike the live object's 16.16 positions. An arrival of zero/zero can leave placement to the destination setup. Sources: [exit interpretation](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md), [`exit_list` and `exit_to`](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/sections.odin).

Script-requested transitions are another path. See [Events and Scripting](../scripting/index.md). No complete world graph, collision catalogue, new map editor or retail map comparison is supplied here.

## [40905] Existing map editor

plaught-armor's Odin port includes an in-game field editor. Its source defines five tools: Cell, Vertex, Tile, Texture and Exit. They change existing collision attributes, corner heights, texture fields and section exits. Start saves a text `.edit` file for later map loads. [Editor source](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/map_editor.odin), [field documentation](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md).

This is editing support, distinct from a viewer or extractor. It belongs to that native port, not a standalone retail ISO editor. The documented tools do not add new tiles or models, and cached neighboring rooms may show an older copy until reloaded. No editor session or output was tested here. See [tool scope](../tools/index.md#42206).

[Pixel Navigator](tracking.md) is a separate existing Android viewer/tracker with inspected USA IV Java readers. Its source does not establish map editing.

## [40906] Yorae retains the upstream field editor

richenberg's Windows Yorae project identifies plaught-armor's port as its base. At pin `29f69709d26aded086490e8cd7bb897784107df8`, its editor requires player control on a field map with the editable loaded block, excluding the world map. Start calls `map_mods_save`, whose implementation writes `<map-id>.edit` text patches for block and overlay bytes. This is inspected editing support, rather than a map preview. [Project scope and credits][yorae], [entry and save command][yoraeEditor], [patch writer][yoraePatches].

The editing implementation is inherited from plaught-armor. It is not a separately discovered retail ISO editor or proof of output compatibility with another port revision. No Yorae package or editor session was run. Its GPL-3.0 license does not cover Capcom's game data. [License][yoraeLicense].

## [40990] World-map views

The PAL player guide includes a [world map](https://www.rpgsoluce.com/soluces/ps1/bof4/carte/) with named places and connecting routes. Its opening walkthrough also shows Fou-Lu selecting the Tomb entrance in Zhinga Mts. These views help locate the places discussed in the guide.

<!-- illustration:bof4-journey-north-desert-map-in-40990-japanese -->
![The world map of 大砂漠北部 (North Desert) at the start. ニーナ (Nina) stands at こわれた砂船 (the crash), and the road leads to がけ (Cliff).](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh_F9Db6NMqUuiTAsXCNc8lncEOzQCSEyW6zsB7P-vt_TgauNAQBGhp8mcAnkLMIdJInhlO9ZyEYVP5u7JSakynjsDd2QK6FCK1DQNubXJ9F-D7juNNz_4LSSgrlBPCyAPCuOkDN_UjhnTZ/s640/BoF4-005.jpg)

*The world map of 大砂漠北部 (North Desert) at the start. ニーナ (Nina) stands at こわれた砂船 (the crash), and the road leads to がけ (Cliff).*

Japanese version; release not stated. Capcom (game imagery); そるらっぴー (ブレスオブファイア4 うつろわざるもの 2). [Source](https://sol-rappy.blogspot.com/2016/06/4-2.html).
<!-- /illustration:bof4-journey-north-desert-map-in-40990-japanese -->

<!-- illustration:bof4-original-foulu-introduction -->
![Fou-Lu stands at the Tomb marker on the Zhinga Mts. map.](https://www.rpgsoluce.com/soluces/ps1/bof4/images/04.jpg)

*Fou-Lu stands at the Tomb marker on the Zhinga Mts. map.*

RPG Soluce PAL guide image; exact capture revision unverified. Capcom: game imagery. Delldongo and Tennee: guide creators. RPG Soluce: publication; Ikoula: hosting credit. Capturer not named. [Source](https://www.rpgsoluce.com/soluces/ps1/bof4/cheminement/chapitre-1.htm).
<!-- /illustration:bof4-original-foulu-introduction -->

<!-- illustration:bof4-player-world-map -->
![A player guide map labels places, routes and points of interest across the world.](https://www.rpgsoluce.com/soluces/ps1/bof4/images/map.jpg)

*The guide map brings places and connecting routes together. Open the full image to read the small labels.*

RPG Soluce PAL guide context; individual map revision unidentified. Capcom (game map imagery); Delldongo and Tennee (guide); RPG Soluce (publication). Individual map assembly and annotation credit not identified. [Source](https://www.rpgsoluce.com/soluces/ps1/bof4/carte/).
<!-- /illustration:bof4-player-world-map -->

<!-- illustration:bof4-rpgfan-pier-compass -->
![Ryu stands on a wooden pier with Ershin and Scias. The compass is marked 360°. The gallery does not name the place.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0240.jpg)

*Ryu stands on a wooden pier with Ershin and Scias. The compass is marked 360°. The gallery does not name the place.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-pier-compass -->

<!-- illustration:bof4-rpgfan-tower-compass -->
![Cray, Ryu and Nina stand on the castle ramparts at Wyndia, beside the sails of a windmill. The compass is marked 90°.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0241.jpg)

*Cray, Ryu and Nina stand on the castle ramparts at Wyndia, beside the sails of a windmill. The compass is marked 90°.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. Identified by comparison with part 22 of the Breath of Fire IV playthrough at the Let's Play Archive. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-tower-compass -->

[Technical reference](../technical/index.md) | [Master index](../master-index.md)

[yorae]: https://github.com/richenberg/yorae-breath-of-fire-iv-recomp/blob/29f69709d26aded086490e8cd7bb897784107df8/README.md
[yoraeEditor]: https://github.com/richenberg/yorae-breath-of-fire-iv-recomp/blob/29f69709d26aded086490e8cd7bb897784107df8/port/src/qol/map_editor.odin
[yoraePatches]: https://github.com/richenberg/yorae-breath-of-fire-iv-recomp/blob/29f69709d26aded086490e8cd7bb897784107df8/port/src/qol/map_mods.odin
[yoraeLicense]: https://github.com/richenberg/yorae-breath-of-fire-iv-recomp/blob/29f69709d26aded086490e8cd7bb897784107df8/LICENSE
