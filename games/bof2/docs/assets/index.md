# [21000] Graphics and Assets

Existing SNES and GBA readers expose different resource layers. The source below was inspected without fetching original pictures, map packs, cartridge data or music.

Contents: [SNES portraits](#21001), [packed blocks](#21002), [GBA regions](#21003), [European resources](#21004), [sparse area data](#21005), [sprite pieces and animation](sprites.md).

## [21001] SNES portrait research

rages4calm's [bof2_gba.c](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_gba.c) identifies picture-table row 60 at CPU $DC:7800 as a packed portrait sheet at file 0x1DAD7E. The source allocates 9213 bytes for its packed form and 0x2400 bytes for decoded data, containing 18 faces. A separate young-hero picture is identified at 0x1E2B38.

Its comments credit GoodLuckTrying's GBA Portraits patch, with Zarby89 and abyssonym, for identifying relevant SNES replacement locations. That credit remains with those researchers; the later port is the inspected implementation here. The original patch page was not independently verified in this pass.

The port can import pictures as an optional change. That does not mean the base SNES cartridge used the GBA pictures, or that picture replacement is part of normal game behavior.

## [21002] A specific packed-block representation

The source associates original unpacker CPU $C0:4E40 with a two-sentinel, 16-byte block representation. Its Pack encoder emits either a literal block or a common byte followed by a 16-bit explicit-byte mask and the differing bytes. The mask is written most-significant byte first; its high bit represents the first byte.

This documents the encoder's emitted subset. It does not establish every decoder escape case, every graphic archive or a universal LZSS codec. The two sentinel bytes are chosen outside the common-byte values used by the encoder. Its output-space checks are tool safeguards, not a physical cartridge limit. [Pack and source commentary](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_gba.c).

The [older format survey](../file-formats/index.md) left generic graphics compression open. This later inspected implementation supplies a concrete, narrower case. It does not prove that the older patcher's unrelated candidate LZSS decoder is used by these portraits.

## [21003] USA GBA portrait input

The same port reader targets a 4 MiB USA AB2E cartridge by header and digest. It reads 24 faces of 32 by 32 pixels from file 0x384DB0, 512 bytes per face, and 24 sixteen-color palettes from 0x387DB0. The source treats pixels as packed 4-bit indices and palette words as little-endian 15-bit color values.

It relates GBA faces to the SNES form table at CPU $81:8EE5 and uses an explicit slot mapping. A shared form order does not imply identical graphics layout or complete save compatibility. [LoadRom, Draw and the slot mapping](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_gba.c).

No image was decoded here. Optional color correction belongs to the port; it is not an original palette formula.

## [21004] European GBA field resources

ChimeraGaming's [Pixel Navigator extractor](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Extract-Bof2-Gba.py) has a separate Europe AB2P revision 0 identity check. Its clean-input SHA-1 is 307798ca71bda7f6b313ff1c18880f22c5a81711. The additional accepted enhanced digest is source-listed, but this pass did not establish that image's patch provenance.

| Bare European GBA offset | Source-defined interpretation |
| --- | --- |
| 0x199318 | Field-graphics resource base |
| 0x20D4D8 | 256 six-byte resource directory entries |
| 0x20DAD8 | Per-area graphics assignment data |
| 0x211D38 | 768 u16 graphics-assignment offsets |
| 0x21C338 | 768 u16 area-descriptor offsets, relative to this base |
| 0x21ED64 | Five-byte layout-stream entries |
| 0x23D444 | Palette index/record region |

A resource entry is a three-byte little-endian relative offset, one flag byte and a u16 length. The extractor expects zero flags in its accepted inputs. That expectation is not a universal rule for other games or regions.

Per-area assignments contain a u16 resource ID and a placement byte. Its low seven bits select 512-byte VRAM slots; bit 7 ends the list. The extractor checks the resulting range against a 0x8000-byte background bank. These are reader checks; no resource was extracted here.

## [21005] Layout streams and sparse area pages

decode_layout_stream reads a three-byte relative stream reference plus a u16 decoded length. The decoded stream uses a literal sentinel, a bank-advance sentinel and common-byte/mask blocks. It then expands three MSB-first bitplanes into metatile high bits. The bank marker changes the stream bank; it is not an output pixel.

decode_area_overlay handles flag-dependent headers and either a fill case or sparse row masks. The sparse path writes 256-byte pages and separately records which positions were authored. Initializing a page with a fill byte does not mean every cell was explicitly present in the source.

The source's 8192-entry and 16-row/group checks are implementation bounds. They do not establish all engine limits. Its asserted 466 populated area IDs are not 466 unique rooms. [Decoder functions and validation](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Extract-Bof2-Gba.py).

The accompanying [Bof2GbaLiveAtlas](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Android/source/com/chimeragaming/pixelnavigator/games/breathoffireiigba/Bof2GbaLiveAtlas.java) captures live background pages and recalibrates camera origins. That observed-page atlas is different from complete offline reconstruction of every cartridge map. The exported catalog's pending-renderer wording and the live reader's functionality have separate scopes.

[Official artwork](artwork.md) | [Sprite pieces and animation](sprites.md) | [Map research](../maps/index.md) | [Text format](../scripting/index.md) | [Research pass](../research/pass-2026-12-30.md) | [Master index](../master-index.md)
