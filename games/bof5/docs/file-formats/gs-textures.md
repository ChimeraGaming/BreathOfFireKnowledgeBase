# [50780] GS Transfers and Texture State

The Bozos' USA `SLUS-20499 v1.00` texture reader explains how loaded game images reach PS2 Graphics Synthesizer memory. It is a renderer-side reference, not a complete texture-file or model-container specification. General GS fields are cross-checked against PS2Tek and Lion's PS2SDK header.

## [50781] Three image paths

The source identifies libgraph image-load calls, GIF IMAGE transfers and local-to-local copies as separate paths. Images can arrive in rectangular pieces, share memory or be sampled through a different pixel format. The host keeps a four-megabyte representation of GS-local memory and decodes the state selected by a draw's `TEX0`.

Its opening notice credits `Amplitude_Recomp`'s `amp_gs_state.cpp` for layout tables. The page/block/column lookup is therefore existing upstream work, not a newly discovered archive codec or a single linear image layout. [Source notice and memory readers][texture].

## [50782] Logical dimensions and storage width

Selected `TEX0` fields in the inspected code and PS2SDK declaration are:

| Bits | Field |
| --- | --- |
| 0-13 | Texture base pointer |
| 14-19 | Buffer width |
| 20-25 | Pixel-storage mode |
| 26-29 / 30-33 | Texture width / height exponents |
| 37-50 | CLUT base pointer |
| 51-54 | CLUT pixel format |
| 55 | CLUT storage mode |
| 56-60 | CLUT offset |
| 61-63 | CLUT load/cache control |

Base pointers use 256-byte units and buffer width uses units of 64 pixels. Buffer width describes storage; the logical texture dimensions come from separate exponents. PS2Tek documents a 1024 limit for the dimension values. The host's initial `1 << exponent` expression alone must not be turned into a claim that larger raw exponents are valid original textures. [`decode`][texture]; [PS2SDK `GS_TEX0`][sdk]; [PS2Tek field reference][ps2tek].

## [50783] Transfer rectangles have their own state

The host's `upload` decodes destination base, width and pixel mode from `BITBLTBUF`, destination x/y from `TRXPOS`, and rectangle width/height from `TRXREG`. The selected fields are separate from the next draw's logical texture dimensions.

`writeImage` processes at most `min(width * height, source_bytes * 8 / bits_per_pixel)` pixels and substitutes one for a zero destination buffer width. Those are host bounds/fallback behavior, rather than evidence that the original game emits or accepts such incomplete commands. [`writeImage`][texture].

`copyLocal` also reads source base/width/mode and source x/y, plus the transfer direction. Its block-copy path can move 256-byte blocks, while other cases preserve pixel-format behavior. A complete texture reconstruction therefore needs both transfers and subsequent draw state; naming one EMI entry or dumping one rectangle does not identify every final sampled image. [`upload`, `copyLocal`, `readPixel` and `writeImage`][texture].

## [50784] Palette loads are conditional

`loadClut` treats CLD 0 as reuse, 1 as reload, 2/3 as reload while remembering one of two base pointers, and 4/5 as reload only when that remembered pointer differs. A later draw can use a palette cached by an earlier operation.

The reader distinguishes CSM1's arranged entries from CSM2's line selected through `TEXCLUT`. In its CSM2 branch, the origin uses `COU * 16` and `COV`, with buffer width from CBW. Its `max(CBW, 1)` expression is a host guard. The current CLUT bytes, load controls, selected bank and texture format all matter; a palette address alone is insufficient. [`loadClut`, `palette` and cached slot descriptors][texture].

## [50785] Alpha and reader boundaries

The texture reader preserves GS alpha with `0x80` representing opaque; the host renderer performs its `255 / 128` scaling. The TEXA path separately handles 16/24-bit texel alpha and the black-transparent control. Treating every stored byte as ordinary PNG-style RGBA alpha would lose that distinction. [Source alpha comments and `paletteColour`][texture].

The host cache, generation counters, fallback paths and rejection guards are implementation choices. They do not prove every original transfer or malformed command is supported, and this reference does not assign a model, sprite or archive compression format. No game image, palette, transfer dump or rendered output was loaded here.

## [50786] Source credit and scope

PS2Tek originates in the PSI-Rockin repository; the inspected reorganized documentation is ISrapps' fork at `295bc613`. Its reuse license remains unverified. Lion's `libgs.h`, inspected at PS2SDK `88b94d2e`, carries an Academic Free License 2.0 notice. These are general hardware/interface references. They do not establish that Capcom's game links the homebrew PS2SDK library. [PS2Tek upstream][upstream]; [inspected fork][fork]; [PS2SDK header and notice][sdk].

[Archives and modules](index.md) | [Drawing overview](../graphics/index.md) | [Master index](../master-index.md)

[texture]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_tex.cpp
[ps2tek]: https://github.com/israpps/ps2tek/blob/295bc61391fa841b97b7000f17463eb41b45d50e/PS2/GS/Textures.md
[upstream]: https://github.com/PSI-Rockin/ps2tek
[fork]: https://github.com/israpps/ps2tek
[sdk]: https://github.com/ps2dev/ps2sdk/blob/88b94d2e9f33ac94eaa78cff827dcd7b7502bb8c/ee/libgs/include/libgs.h
