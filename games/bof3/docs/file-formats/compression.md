# [30760] Compression and Packed Images

The USA PlayStation source and BOF3 Tools describe two different compressed streams. This reference credits Raúl Correia and contributors' source reconstruction at `b88c9bb` and tools at `70d1009`. Their formats and inspected behavior are not a claim that every region or PSP payload uses the same representation.

## [30761] Identify the enclosing record

| Reader | Selector | Stream boundary |
| --- | --- | --- |
| EMI loader / LZ77 decoder | EMI directory type 1 | Six-byte prefix, then control frames |
| Graphics transfer queue / LZSS decoder | Image-record type 2 | Width/height and image header determine the expected output |

The image type is not an EMI directory type. Raw texture uploads, packed image records, message tables and compressed code/data arenas need their own readers. [EMI types](emi.md#30707); [graphics queue][gfx]; [sprite-image reader][image].

## [30762] Type-1 EMI prefix and controls

BOF3 Tools reads a little-endian decoded-size word at `+0x00`, marker `0xFFFF` at `+0x04`, and the control stream at `+0x06`. Its decoder checks the marker and compares the final decoded length with the size word. [Tools decoder][lz77].

For each control byte `c`:

| Condition | Interpretation |
| --- | --- |
| `c == 0xFF` | End of control stream |
| `c & 0x10` | Literal run of `0x20 - (c & 0x1F)` bytes; when that initial count is 16, add the next byte |
| Otherwise | Back-reference; read a distance byte and a length code |

For a back-reference, the distance is `0x800 - (((c & 0xE0) << 3) | nextByte)`. The length is `(c & 0x0F) + 3`; a low nibble of 15 adds one extension byte. Copying moves forward one byte at a time, so a reference can use output produced earlier in the same copy. This is not an instruction to copy a fixed, non-overlapping block. [Tools implementation][lz77]; [decode-step C model][step].

## [30763] Streaming state is part of the decoder

The decompilation retains the handwritten assembly through `USE_ASM` and supplies a separate C model. The model's resume states are offsets `0`, `4`, `8`, `12` and `16`: normal control, pending distance, unfinished literal run, extended match length and extended literal length. Running out of the scratchpad input window returns 0 with state saved; the end control returns 15. [Decode step][step].

`LZ77_DecodeBegin` starts its input cursor six bytes into the scratchpad. The C model comments explicitly distinguish that model from the assembly implementation. Neither its existence nor the tools' whole-buffer decoder establishes a new matching build or an original-game test here. [Initialization][begin].

## [30764] Packed-image LZSS

`GFX_UpdateTransferQueue` reads a rectangle's width and height, then its image type. Width is in 16-bit VRAM words and height is in rows. Type 2 calls `GFX_DecodeLzss`. That routine skips one additional 32-bit word and uses `width * height * 2` as the output byte count. Its scratchpad ring has `0x200` bytes, starts writing at `0x1EE`, and initially zeroes only the bytes below `0x1EE`. [Queue and decoder][gfx]; [image header][image].

A flag byte describes eight tokens, least-significant bit first. A 1 bit supplies a literal byte. A 0 bit supplies two bytes: the first gives the low position byte, the second supplies the position's upper nibble and a length nibble. The copy length is that low nibble plus 3, giving 3 through 18 bytes. Reads and writes wrap with `& 0x1FF`, and overlapping copies use the ring's newly written bytes.

The source stops checking the expected image size between complete tokens. Its final back-reference can therefore write past that count before the outer loop ends. The tools decoder returns only the requested image bytes and rejects a reference to a ring byte that has not been initialized. Those are important implementation boundaries; they are not proof of safe malformed-input handling in the console routine. [Tools LZSS reader][lzss].

## [30765] Preservation and open questions

The tools' image writer retains the stored image when unchanged. For edited pixels it compares the LZSS, packed and raw representations and chooses the smallest available body. Its LZSS encoder is not the original packer, so equivalent decoded pixels do not establish identical stored bytes or the original representation. [Image preservation and encoding][image]. No image or compressed game payload was processed for these notes.

Remaining work includes release-specific compression coverage, all packed-image callers and exact original streaming/copy behavior.

[File formats](index.md) | [Graphics](../assets/index.md) | [PSP differences](../technical/psp.md)

[lz77]: https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-emi/src/lz77.rs
[lzss]: https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-emi/src/lzss.rs
[image]: https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/sprite/image.rs
[gfx]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/gfx/prim/gfx_transfer_decode.c
[step]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/cd/lz77/LZ77_DecodeStep.c
[begin]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/cd/lz77/LZ77_DecodeBegin.c
