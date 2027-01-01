# [31000] Graphics and Assets

Breath of Fire III combines textured terrain, sprite actors, palette state and several text drawers. An EMI graphics entry is not automatically a TIM, a complete image or a self-contained sprite. This reference follows USA PlayStation `SLUS-00422` source and codecs inspected on 2026-12-30. No original game assets were downloaded or rendered here.

The drawings of the artists are on [Official Artwork](artwork.md).

## [31001] Contents

- [31002 Asset and load paths](#31002)
- [31003 Raw graphics uploads](#31003)
- [31004 Palettes and VRAM state](#31004)
- [31005 TIM files](#31005)
- [31006 Character sprite containers](#31006)
- [31007 Sprite sheets and animation cells](#31007)
- [31008 Text bytes and glyphs](#31008)
- [31009 Existing tools and evidence limits](#31009)

## [31002] Asset and load paths

| Representation | Source-defined path | Information needed to display it |
| --- | --- | --- |
| Terrain | Map bundle at `0x80104000`; corner heights, descriptors and map renderer | Geometry, descriptor interpretation, camera, resident textures and CLUTs |
| Raw texture upload | EMI type 3 through `EMI_LoadToVRAM` and `EMI_SectorUploadImage` | Upload descriptor, draw-time color depth and palette |
| Palette block | EMI type 0 into palette RAM; working copy uploaded by `GFX_PaletteUpload` | Destination, current working colors and primitive CLUT |
| Character sprites | Whole container or section at the party-sprite destinations; selected sheet queued by `Actor_SelectSprite` | Section, sheet, animation, cells, palette and actor placement |
| Text | Encoded bytes interpreted by UI routines | Correct text drawer, controls, font sheet and palette |

These relationships come from the [graphics format research](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/graphics.md), [sprite selector](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/task/actor_select_sprite.c), and [map declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/area.h). Terrain geometry and 2D sprite composition have different representations. A flattened screenshot cannot recover either complete structure. See [map representation](../maps/representation.md) and [engine loading](../engine/index.md).

## [31003] Raw graphics uploads

The pinned type-3 path uploads a payload in `0x800`-byte chunks. Each chunk contains a 32 by 32 rectangle of little-endian 16-bit VRAM words. The load argument controls its destination:

| Load-argument bits | Meaning | Unit |
| --- | --- | --- |
| 24-29 | Initial column | 32 VRAM words |
| 16-20 | Initial row | 32 VRAM rows |
| 8-13 | Rectangles in each upload row | 32 by 32-word rectangles |

The source stages each rectangle across a row, then advances the destination row. `EMI_SectorUploadImage` calls `LoadImage` for a 32-aligned destination only while `x < 1001` and `y < 501`. This is the inspected loader's behavior; an external viewer should validate complete rectangle bounds explicitly. [Loader source](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/emi/loader/emi.c).

The upload descriptor does not supply the texture's draw-time bit depth. The same 32-word row represents 128 pixels at 4bpp, 64 at 8bpp, or 32 direct-color pixels. Texture-page and CLUT fields in the drawing primitive determine interpretation. Consequently, treating every chunk as a 32-pixel-wide RGB image loses indexed-pixel information. [Graphics words and draw interpretation](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/graphics.md).

## [31004] Palettes and VRAM state

Palette colors are little-endian 16-bit words: red in bits 0-4, green in 5-9, blue in 10-14, and the semi-transparency flag in bit 15. Color word zero is transparent; the flag's visible effect also depends on the primitive's blending state. A 4bpp CLUT uses 16 words, while an 8bpp CLUT uses 256. The raw texture bytes do not identify their palette. [Palette representation](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/graphics.md).

The source names palette RAM at `0x80033800` and a working copy at `0x80037800`. `GFX_PaletteReset` copies 32 rows of 256 colors after clearing four reserved rows. `GFX_PaletteCopy` copies a selected row and marks an upload pending. `GFX_PaletteUpload` sends the working copy to the VRAM rectangle `(0, 480, 256, 32)` when pending. Actor palette loading copies 32 colors to both RAM copies. [Upload/copy source](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/gfx/palette/gfx_palette_upload.c), [actor palette source](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/gfx/palette/gfx_palette_load.c).

Later loads can overwrite earlier VRAM words. The upstream texture-to-palette replay follows ordered loads and literal draw sites, but explicitly omits runtime actor palette changes and fades. A pairing produced by that replay is evidence for its reconstructed scene state, not a palette guaranteed for every game state. [Replay method and boundaries](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/graphics.md#texture-to-palette-pairing).

## [31005] TIM files

TIM is a standard PlayStation image container with a header and image/optional CLUT blocks. The inspected Tools codec recognizes ID word `0x10`; its flags distinguish indexed 4bpp, indexed 8bpp and 15-bit direct color, and indicate whether a CLUT block follows. Each block has a byte length, VRAM position, dimensions in 16-bit words/rows, and its words. Those supported modes describe this codec's scope. [TIM reader/writer](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/psx-formats/src/gfx/tim.rs).

The game's raw type-3 uploads lack that TIM header. A tool can wrap compatible raw words and an established palette as a TIM export; the export is a derived file. The save overlay provides a separate actual TIM-related path: `SAVE_BuildFileHeader` copies palette/image members from `asset_save_icons` into the memory-card header. That function does not upload those icons through the normal texture loader. [Save-header source](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/09/save_card.c).

## [31006] Character sprite containers

The outer container has three little-endian `u32` section offsets relative to its base, a 12-byte header. Whole containers can be raw or LZ77-compressed; some battle entries supply an individual section at its assigned destination. The [container declaration](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h) establishes that outer layout. The inspected [sprite codec](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/sprite/mod.rs) and actual selector expose the section layout more fully:

| Section byte offset | Stored field | Offset base |
| --- | --- | --- |
| `0x00` | `u32` image-table offset | Section |
| `0x04` | `u32` palette-table offset | Section |
| `0x08` | `u32` animation-table offset | Section |
| `0x0C` | `u32` selection-record offset | Section |

Image/palette tables use `u32` offsets relative to their own table; animation tables use `u16` offsets relative to theirs. Each selection record is three bytes: sheet index, animation index, mirror flag. `Actor_SelectSprite` queues the selected image, points the actor at the selected animation, and stores the mirror flag. [Selector source](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/task/actor_select_sprite.c).

The pinned wiki still describes node/pixel contents as unresolved, and the compact C section declaration names only the first two words. Those descriptions are narrower than the inspected selector and Tools codec. This chapter attributes the fuller interpretation to those readers; it does not present it as this project's discovery.

## [31007] Sprite sheets and animation cells

A queued image record begins with `u16 width`, `u16 height`, and `u32 storage_type`, all little-endian. Width is in VRAM words. Type 1 expands six five-bit values from each 32-bit packed word; type 2 skips an additional count word and decodes an LZSS stream; other types take the raw upload path. The function named `GFX_ExpandRGB555` extracts six byte-sized values rather than producing a conventional desktop RGB bitmap. The sprite codec interprets them as palette indices. [Transfer source](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/gfx/prim/gfx_transfer_decode.c), [image codec](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/sprite/image.rs).

An animation contains two byte counts, pairs of delay/frame bytes, a little-endian `u16` frame-offset table, then frames. Each frame begins with a byte cell count. A cell is five bytes:

| Cell offset | Meaning |
| --- | --- |
| `0x00` | Shape index in bits 0-3; horizontal flip in bit 7 |
| `0x01` | Signed screen X offset |
| `0x02` | Signed screen Y offset |
| `0x03` | Texture U coordinate |
| `0x04` | Texture V coordinate, combined with the actor's sheet row |

The renderer builds sprite primitives from these cells and the actor's placement, scale, page and CLUT. The script stepper determines frame selection separately. [Animation codec](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/animation.rs), [sprite renderer](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_sprite_draw.c), [animation versus actor action scripts](../scripting/index.md).

## [31008] Text bytes and glyphs

The USA message encoding retains ASCII values for letters and digits, uses `0xFF` for its space, and assigns punctuation/control bytes separately. It is not a UTF-8 string. Examples of established controls are `0x00` end, `0x01` newline, `0x05` plus a color operand, and `0x07` plus a variable-string slot. Different UI routines interpret different subsets; the alternate interface font can use an ordinary ASCII space. [Text declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/text.h).

`UI_TextDrawGlyphs` uses a 31-column atlas of 8 by 12 cells. For an ordinary glyph byte `c`, its base coordinates are `u = ((c - 0x30) % 31) * 8` and `v = floor((c - 0x30) / 31) * 12 + 72`, before shading adjustments. Space advances the cursor. Variable strings and number glyphs take separate branches. This establishes the drawing formula without redistributing the font sheet. [Text drawer](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/ui/text/ui_text_draw.c).

Area messages use indexed offset tables; fixed-width names have their own record limits and need not end with a zero when completely filled. [Text containers and control scope](../scripting/index.md#32008).

The [message-bank reference](../file-formats/text.md) compares nested banks, shared offsets, destination limits and differing codec labels. [Packed-image compression](../file-formats/compression.md#30764) belongs to the graphics queue rather than the raw EMI texture-upload path.

## [31009] Existing tools and evidence limits

[GlitchedDragon-dev's earlier graphics notes](https://github.com/GlitchedDragon-dev/BoF3-Data-Doc/blob/c700f9b55000ed681917941f008745abd61d0124/src/DataStructures/3_TextureAndPalette.md) are another original research source. They explicitly mark incomplete texture, palette and portrait work. Their strip/width interpretations need comparison with the load-descriptor paths above; they are not universal dimensions for every texture.

Tools already includes sprite decode/encode, indexed PNG/Aseprite JSON export/import, and preservation of stored bytes for unchanged images. Its sprite-sheet importer rejects conflicting edits to texels shared by multiple frames; section edits must fit the implementation's size constraints. These are inspected capabilities and restrictions of that revision, not runtime tests performed here. [Sprite codec](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/sprite/mod.rs), [sheet import/export](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/sprite/sheet.rs).

The [archive inspection references](../tools/archive-inspector.md) and [existing applications](../applications/index.md) identify upstream workflows. This knowledge base supplies documentation rather than an asset decoder. There is no complete asset database here, no retail rendering comparison, and no established transfer of these structures to PSP or other localizations. Findings `ASSET-001` through `ASSET-004` retain the source boundaries in the [research register](../research/index.md#32502).

The source declarations are credited to the decompilation contributors. The Tools license conflict described in the [comparison](../tools/comparison.md) still applies; these pages contain original factual summaries, with no copied decoder implementation. Linked research does not license game graphics, text, fonts or SDK material. [Credits](../credits/index.md).

[Maps](../maps/index.md) | [Events and scripting](../scripting/index.md) | [File formats](../file-formats/index.md) | [Master index](../master-index.md)
