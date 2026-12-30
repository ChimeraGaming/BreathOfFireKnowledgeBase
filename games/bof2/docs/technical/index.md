# [20600] Technical Specifications

Contents: [address conventions](#20601), [SNES reference](#20602), [GBA reference](#20603), [research map](#20604).

## [20601] Address conventions

Unless a table states otherwise, ROM offsets in this guide refer to the identified headerless USA SNES image. Hexadecimal values have a `0x` prefix. A bus address such as `$C5:9000` names the SNES CPU's view, not an offset in a save file.

For this input's canonical HiROM window, the documented conversion is:

| Headerless file offset | Canonical SNES bus address |
| --- | --- |
| `0x0087C` | `$C0:087C` |
| `0x571B0` | `$C5:71B0` |
| `0x59000` | `$C5:9000` |

The bank is `0xC0 + (offset >> 16)`; the within-bank address is `offset & 0xFFFF`. This is the catalogue's convention for offsets below 4 MiB, not a universal conversion for every SNES mapper or RAM address. [Normalized ROM map, address conversion](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/docs/reference/rom-map.md).

If an image has a confirmed 512-byte copier prefix, the corresponding prefixed file location is the headerless offset plus `0x200`. The original image's identity must be established first. A declared `HEADER_SIZE` constant alone does not prove a particular utility strips it: the [patcher's inspected validator](https://github.com/asilverthorn/BoF2_Patcher/blob/d199fb8aa8248daab8e0c18359a3693f484fb11a/valid_rom_file.py) hashes the complete file against the headerless digest.

## [20602] SNES reference points

| Subject | Source observation |
| --- | --- |
| CPU code | The disassembly tracks 65816 instructions and processor-width states |
| ROM mapping | Internal map byte `0x31`, documented as HiROM plus FastROM |
| ROM size | `0x300000` bytes in the identified input |
| Initial character records | 64-byte records beginning at file `0x0087C` |
| Enemy records | 32-byte records beginning at file `0x59000` |
| Main script | Catalogue span `0x290000` to `0x2CADA6`, end exclusive; classified probable |
| RNG state | Documented RAM bytes `$7E:00D6` and `$7E:00D7`; routine at file `0x648B` |

These are existing community findings consolidated from the [ROM map](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/docs/reference/rom-map.md), [structure legend](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/STRUCTS.md) and [provenance](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/PROVENANCE.md). They were not independently measured here. The script span's probable confidence does not become confirmed merely because it appears in this table.

## [20603] GBA platform reference

GBATEK describes a 32-bit ARM7TDMI CPU with ARM and THUMB instruction modes. Its general map places on-board WRAM at `0x02000000-0x0203FFFF`, on-chip WRAM at `0x03000000-0x03007FFF`, and Game Pak ROM starting at `0x08000000`. These are hardware ranges, not identified Breath of Fire II variables. [GBATEK, Technical Data and Memory Map](https://problemkaputt.de/gbatek.htm).

GBA-specific references cover [save recognition and fields](../save-data/index.md#21903), a [USA portrait reader](../assets/index.md#21003) and [European field-resource tables](../assets/index.md#21004). These selected readers do not establish a full GBA disassembly, matching build or general address correspondence with SNES.

## [20604] Where to look next

| Question | Chapter |
| --- | --- |
| What does complete byte coverage measure? | [Disassembly and Source Research](../decompilation/index.md#20502) |
| How much native code does the port execute? | [Native Ports and Recompilations](../native-ports/index.md#20402) |
| Which tables have confirmed record sizes? | [File Formats](../file-formats/index.md#20701) |
| What do scene pointers point to? | [Maps and World Data](../maps/index.md#20901) |
| Which offsets belong to save slots? | [Save Data](../save-data/index.md) |
| Which statements remain uncertain? | [Research gaps](../research/index.md#22503) |

[Return to master index](../master-index.md)
