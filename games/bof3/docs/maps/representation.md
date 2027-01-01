# [30904] Area Representation

This is a source-based description of the USA PlayStation `SLUS-00422` area format. It separates the archive, terrain, rendering data, actor definitions and behavior. Source review establishes where to inspect next; it does not replace a comparison with the original game.

<!-- illustration:bof3-field-layers -->
![Characters stand on a wooden mine platform among crates, pillars and machinery.](https://www.4gamer.net/games/227/G022777/20150813040/SS/013.jpg)

*A field scene combines the floor, scenery and character sprites. The screenshot shows their appearance, not the separate map-data blocks.*

Japanese promotional image published August 13, 2015; pictured platform and revision unidentified. Capcom (game image); Gueed (editor); 4Gamer (publication). Capturer not named. [Source](https://www.4gamer.net/games/227/G022777/20150813040/).
<!-- /illustration:bof3-field-layers -->

<!-- illustration:bof3-lp-mine-flashback -->
![The same wooden platform with its square lamps. The source shows it in the nightmare Ryu has at camp.](https://lparchive.org/Breath-of-Fire-III/Update%2014/56-SLUS_004.22_22012013_140023_0683.png)

*The same wooden platform with its square lamps. The source shows it in the nightmare Ryu has at camp.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2014/).
<!-- /illustration:bof3-lp-mine-flashback -->

## [30905] One area, several data blocks

`BIN/WORLDnn/AREAnnn.EMI` contains several independently loaded entries. A block's load argument identifies its role more reliably than its row number. AREA layouts vary. [Source: upstream area-format inventory](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/area.md).

| Runtime destination | Role | Relationship to a map viewer |
| --- | --- | --- |
| `0x80010000` | Area message block | Dialogue is separate from terrain geometry |
| `0x80032000` | Packed nibble grid | Distinct from the map bundle's byte-code and tile grids |
| `0x80033E00`, `0x80035800` | Palette data | Contributes colors to replayed VRAM |
| `0x800D3800` | Actor animation-script table | Supplies timed sprite animation records |
| `0x800E3800` | Actor definition table | Connects actor IDs with sprite setup and animation sections |
| `0x800E4000` | Encounter/enemy block | Supplies local battle records |
| `0x80104000` | Map bundle | Terrain, tile descriptors and record regions |
| `0x801F2C00` | Area program window | Area-specific code or data; not generic event bytecode |

The addresses above are original runtime destinations. They are neither offsets in the EMI file nor safe host pointers. Use the [container directory](../file-formats/emi.md#30706) to find each payload's actual byte range.

## [30906] Map-bundle header

The recovered `AreaMapBundle` is 48 bytes. Width and height are bytes; section offsets are little-endian halfwords in four-byte units from the bundle start. Color, scroll and reserved fields are values, not section offsets. [Source: recovered area declarations and assertions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/area.h).

| Offset | Type | Meaning |
| --- | --- | --- |
| `0x00`, `0x01` | `u8`, `u8` | Width and height in cells |
| `0x02` | `u16` | Tile-index grid offset |
| `0x04` through `0x13` | Four pairs of `u16` | Rectangle and quad UV-table offsets for selectors 0 through 3 |
| `0x14` | `u16` | Per-cell byte-code offset |
| `0x16`, `0x18` | `u16` | Reserved words; upstream reports zero in its USA corpus |
| `0x1A`, `0x1C` | `u16` | Runtime color words |
| `0x1E` | `u16` | Scroll-related value; interpretation and reported range need care |
| `0x20` | `u16` | First record-list offset |
| `0x22` | `u16` | Second record-list offset |
| `0x24` | `u16` | Record-cell offset |
| `0x26` | `u16` | Reserved word |
| `0x28` | `u16` | Object-list offset |
| `0x2A` | `u16` | Optional height-byte table offset, or bundle end |
| `0x2C`, `0x2E` | `u16` | Reserved words |

The physical order near the end is first list, second list, objects, record cells, then optional height bytes. The object-list field appears later in the header than the record-cell field, so sorting header fields by offset does not recover the payload order.

## [30907] Per-cell sections and bounds

Let `N = width * height`. The inspected codec checks the following relationships:

```text
corner bytes start = 0x30
corner bytes length = 4 * N
byte-code bytes start = 0x30 + 4 * N
byte-code field at +0x14 = 12 + N
tile-index grid start = byte-code start + round_up(N, 4)
tile-index grid length = 2 * N
descriptor table start = round_up(grid start + 2 * N, 4)
```

Each corner is a signed eight-bit height. The grid contains one little-endian `u16` tile-descriptor index per cell; zero means empty. Descriptor words continue until the first rectangle table. The rectangle/quad tables interleave by selector, followed by the record regions. Offsets must be in physical region order and inside the payload. Quad-table byte lengths must be divisible by eight.

The final offset can equal the payload length. Otherwise the remaining byte count must be exactly `N`, the optional height table. Upstream reports that 13 of its 200 area bundles store that table and 187 build it at runtime. The mesh's corner heights and the height-query table are separate inputs. [Source: inspected `MapBundle` and `Layout::read`](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/map/mod.rs).

A parser must validate these relationships before reading corners, grids or variable-length records. A declared dimension is not permission to allocate unbounded memory. A profile may impose additional limits, but must identify them as profile or implementation policy.

## [30908] Tile descriptors and texture state

A tile descriptor is a packed 32-bit value. The inspected decoder uses bit 31 for 4bpp versus 8bpp, bits 28-29 for a texture-page selector, bits 24-27 for a palette selector, and bits 16-18 to reorder corners. The UV mode selects either a regular 16-by-16 block, a four-byte rectangle, or an eight-byte explicit UV quad. These are texture references, not embedded pictures. [Source: PixelNavigator's USA decoder](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Extract-Bof3-Maps.py).

Rendering also needs the appropriate graphics uploads, palettes and runtime choices. A mesh exported without that state can accurately preserve geometry while displaying incomplete colors or surfaces. Original texture files and proprietary assets are not part of this documentation.

## [30909] Record regions

The four regions are structured sequences, not interchangeable arrays:

| Region | Header and walking rule |
| --- | --- |
| First and second lists | Header bytes 0-1 are operands, byte 2 is record size in 32-bit words including the header, and byte 3 is an opcode |
| Objects | A `u16` tag followed by a `u16` body-word count; the body follows |
| Record cells | Row byte, column byte, then a `u16` word count including the header and its nested records |

Each region terminates with a zero word. A list parser must reject a zero-sized non-terminator, a record that crosses its region, a nested chain that does not fit its parent, or missing termination. The opcode masks differ between the first two lists (`0x3F` and `0x7F`). Sizes establish record boundaries; they do not establish the meaning of every operand. [Source: record definitions and codec walks](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/map/mod.rs), [recovered record headers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/area.h).

## [30910] Three different grids

| Data | Storage | What is established |
| --- | --- | --- |
| Bundle tile-index grid | One `u16` per cell | Chooses a tile descriptor |
| Bundle byte-code section | One byte per cell, then alignment padding | Used by field rules; code-family meanings are source interpretations |
| Separate block at `0x80032000` | 5,000 bytes, two nibbles per byte | A separate grid, with extent from the map dimensions |

For the packed grid, the linear index is `x + width * y`; an even index selects the high nibble and an odd index selects the low nibble. Use parity of the full index, especially for odd widths. The 100-by-100 capacity described upstream is a buffer capacity, not every area's dimensions. [Source: packed-grid layout and reader](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/area.md).

Calling all three structures a collision map conceals which original data is being shown. A viewer should identify the actual layer and label unconfirmed value meanings. PixelNavigator likewise keeps its Collision Map and 3D Rendering Map paths separate.

## [30911] Actor definitions and animation scripts

The actor table at `0x800E3800` opens with a little-endian `u32` count and then eight-byte records. The recovered record has an ID, CLUT selector, texture-page and texture-position bytes, texture mode, and animation-script section. The final byte selects a **section**, not a record ordinal. [Source: `AreaActorDef`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/area.h).

The table at `0x800D3800` is a two-level animation index. Its first `u32` is the byte length of the section directory, not a section count. Each section has a `u16` offset table, with its first offset also giving that table's length. Records contain timed sprite-animation steps and frames. Repeated record offsets can share a record; blindly requiring every table entry to increase would reject documented cases. [Source: animation-table description](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/area.md).

Actor placements and conditional area behavior also involve the area program. An animation stream is not a complete event-scripting system. A scene record, actor marker and correctly rendered field sprite are separate capabilities.

## [30912] Geometry and coordinates

The recovered terrain uses four signed heights per cell in stored order: near corner, next column, next row, then both. A mesh needs perimeter order rather than that crossed storage order. Upstream's terrain exporter uses a unit cell grid with height scaled by 16. PixelNavigator's extraction preview uses cells scaled by 16 and corner heights scaled by 2, while its live renderer has its own conversion path. Their numeric coordinates are not interchangeable without an explicit transform. [Sources: terrain specification](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/area.md), [PixelNavigator extractor](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Extract-Bof3-Maps.py).

PixelNavigator's later geometry pipeline stores quads, indexed textures, palettes and cycle records in its own `B3G1` package. That package is an application export, not the original EMI or map-bundle format. The live drawing path uses sampled camera state; a fixed isometric preview is not proof of matching the original camera. [Source: geometry exporter](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Export-Bof3-Geometry.py), [pipeline guide](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Documentation/Development/BreathOfFireMaps.md).

## [30913] Current gaps

The source snapshots differ in naming and completeness. The recovered area header leaves several meanings open; the later wiki and tools give additional interpretations. Preserve the exact source revision with a claim rather than silently treating every label as independently confirmed.

In particular, scroll-related ranges disagree within the upstream documentation; record operands and some draw conditions need further tracing; Studio's documented exit destinations remain unresolved; and actor markers do not establish decoded sprite rendering. See the [tool comparison](../tools/comparison.md) for implementation-specific limits.

Retail scene comparisons still need the exact release, AREA archive, palette/upload state and camera. The [tool comparison](../tools/comparison.md) records the editing and export support documented by each project's authors.

[Live map changes](live-changes.md) follow conditional patches and moving gates that rewrite separate descriptor, corner, code and height-offset data after loading.
