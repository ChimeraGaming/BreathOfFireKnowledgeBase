# [40700] File Formats

This chapter records existing IV format research and reader behavior. It does not apply III layouts to IV. Save files have their own [chapter](../save-data/index.md).

Contents: [file lookup](#40701), [EMI](#40702), [textures](#40703), [maps](#40704), [PC DAT](#40705), [text](#40706).

## [40701] Disc lookup

For US SLUS_013.24, Red Herring and plaught-armor identify the file-LBA table at executable +0x7AC10 / RAM 0x80172C10. Each entry is a u32 start sector. This lookup differs from a disc directory or a table of file byte offsets. Exact sector-to-image conversion depends on the image's sector representation; no universal byte multiplier is asserted here. [Red Herring's file-system note](https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Meta/File%20System.md); [plaught-armor's disc-file notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md).

## [40702] EMI container layout

The following is plaught-armor's documented little-endian US PS1 layout:

| Container offset | Field |
| --- | --- |
| +0x00 | u32 entry count |
| +0x04 | u32 value reported as 1 |
| +0x08 | Eight-byte MATH_TBL signature |
| +0x10 | Directory of 16-byte entries |
| +0x800 | First payload; each payload padded to a 0x800-byte boundary |

| Within a directory entry | Field |
| --- | --- |
| +0x00 | u32 payload size |
| +0x04 | u32 destination address or data-kind value |
| +0x08 | u32 information; global overlay ID for code entries |
| +0x0C | u16 type, followed by padding |

The field can contain a load destination or a data kind, so it should not always be dereferenced as a pointer. The overview's address-range shorthand is insufficient: its own CLUT kind 0x80036400 also has the high bit set. The actual [overlay extractor](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/tools/emi_extract.odin) requires both a high address and an is_code test based on return instructions or an overlay-header pattern. That test is a tool heuristic, not a complete native type specification. [Source: EMI overview](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md).

Red Herring's existing [emi_tools.py](https://github.com/glitch-in-the-herring/bof-text-editor/blob/7b8147b274a79e2f1038731c3cadc53d56337a2e/bof_text_editor/emi_tools.py) checks the same signature and advances padded entry sizes from 0x800, but reads the entry count from only two bytes. This is a reader implementation difference. It does not settle whether the native count is limited to 16 bits. No file was used to resolve that difference in this survey.

The layout description alone does not prove arbitrary repacking safe. Relocations, executable references, load destinations, directory space, alignment and consumers also matter.

## [40703] Texture blocks and palettes

plaught-armor describes entry type 3 as VRAM data tiled in 32 by 32 halfwords: 2048 bytes per tile, with 64 bytes per row. A halfword is two bytes; it is not necessarily one displayed pixel. The drawing texture page chooses 4-bit or 8-bit texels.

In the documented kind value, byte 3 selects the first tile column and byte 1 gives the number of tiles across. The notes identify 0x80036400 as a CLUT-data kind, with 256-color tables. A CLUT is a color lookup table. Texture-to-CLUT association comes from the map geometry/consumer rather than a universal pair stored with each texture. [Source: texture section](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md).

These are source-documented US relationships, not an independently rendered texture sample. No conclusion about every container, transparency bit or PC texture representation follows from them.

## [40704] Map number and AREA filename

The same [disc-file research](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md) relates map-number bits to WORLD containers:

| Area selector | Filename letter |
| --- | --- |
| 0x1000 | M |
| 0x0200 | S |
| 0x0400 | D |
| 0x0800 | E |

The low byte supplies the file number. The cited examples map 0x0805 to WORLD/AREAE005.EMI and 0x1000 to WORLD/AREAM000.EMI. They carry map content and code, with map overlays at RAM slot 0x801F0800. This is a naming relationship, not a complete world map or proof of every possible selector combination.

## [40705] PC DAT archive reader

watto studios' [Plugin_DAT_86.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_86.java) explicitly names Breath Of Fire 4 on PC. Its reader treats the first offset divided by 16 as the directory-row count, then rereads the directory as offset, length and eight skipped bytes per row. It generates entry names instead of obtaining path strings from these rows.

The plugin declares read support and disables write, replace and rename. Its match logic rejects a count of one to reduce false positives. That restriction belongs to this plugin; it is not proof that the game's format forbids a one-entry archive.

The exact PC release targeted is unspecified. No archive from original Windows, GOG or Steam was checked. A BOF4-<NN>.DAT save is a different structure despite sharing the extension. General Game Extractor features must not be interpreted as verified IV archive-writing support. See [tool scope](../tools/index.md#42202).

## [40706] Text editing references

[Red Herring's text editor](https://github.com/glitch-in-the-herring/bof-text-editor/blob/7b8147b274a79e2f1038731c3cadc53d56337a2e/README.md) provides an existing EMI extractor and markup editor for both III and IV, with separate processing paths. Its [syntax reference](https://github.com/glitch-in-the-herring/bof-text-editor/blob/7b8147b274a79e2f1038731c3cadc53d56337a2e/SYNTAX.md) belongs to that tool; it is not a verified global script-opcode specification.

The [text-bank reference](text.md) covers pointer origins, selected control lengths, sector padding and two source-visible round-trip gaps. The default edit mode patches the target file. Upstream documents copy and separate-binary modes, so preserve originals and follow the author's exact version instructions. No text round-trip, relocation or translated build was tested here. The [CRHack translation record](../tools/index.md#42205) separately names its supported PS1 versions.

[Return to the master index](../master-index.md)
