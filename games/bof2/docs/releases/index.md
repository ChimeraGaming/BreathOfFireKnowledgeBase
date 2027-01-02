# [20300] Game Versions

[Books and music](books-and-music.md) has a page of its own. [Official release history](history.md) adds publisher chronology and later rereleases while preserving the target-specific records below.

Contents: [release evidence](#20301), [USA SNES identity](#20302), [SNES/GBA differences](#20303), [compatibility](#20304).

## [20301] Release evidence

| Edition | Date supported by this review | Evidence |
| --- | --- | --- |
| SNES USA | 1995-12-10, publisher retrospective | [Patrick Kulikowski / Capcom](https://news.capcomusa.com/nukacola/blog/2018/04/03/breath-of-fire-looking-back-at-25-years); this does not identify a particular cartridge revision |
| GBA Japan: Shimei no Ko | 2001-12-21 | [Nintendo's official 2001 catalogue](https://www.nintendo.co.jp/n08/before/01_1012.html) |
| GBA North America | 2002-04-16, secondary listing | [Nintendo World Report preview and game metadata](https://www.nintendoworldreport.com/hands-on-preview/2827/breath-of-fire-ii-game-boy-advance) |

Serials and unverified revisions remain unknown in the structured records. This table is not a complete regional release list. A source commit, patch version or editor update date is not a game release date.

## [20302] USA SNES input identity

The disassembly, Painsong README and native recompilation identify the same unheadered USA input. The patcher's SHA-256 check agrees. These are inspected source declarations, not hashes calculated from a local game file. [Disassembly provenance](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/PROVENANCE.md), [Painsong README](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/README), [native identity](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/rom_identity.txt), [patcher validator](https://github.com/asilverthorn/BoF2_Patcher/blob/d199fb8aa8248daab8e0c18359a3693f484fb11a/valid_rom_file.py).

| Property | Value |
| --- | --- |
| Size | 3,145,728 bytes, `0x300000` |
| Mapping | HiROM |
| CRC32 | `67CDACC5` |
| MD5 | `e1ff1ed4ad5dbdbe86774920dfb5e9d4` |
| SHA-256 | `fede9d4aec8c35ed11e2868c3c517bce53ee3e6af724085c92500e99e43e63de` |
| Internal header location | File offset `0xFFC0` |
| Internal version byte | `0x00` in the disassembly's documented input |

A 512-byte copier header is an external prefix, distinct from the cartridge's internal header. It changes file offsets and whole-file hashes. Filename extensions alone do not identify its presence. See [address conventions](../technical/index.md#20601).

## [20303] What is actually established about GBA?

Jonathan Metts' 2002 hands-on preview specifically describes quick save and item trading. It is contemporary testimony rather than a complete technical comparison. Exact reward multipliers and every regional gameplay change have not been established here. [Preview](https://www.nintendoworldreport.com/hands-on-preview/2827/breath-of-fire-ii-game-boy-advance).

The inspected save editor uses different sizes, slot spacing, signatures and character-record layouts for SNES and GBA. Those source-level differences are documented in [Save Data](../save-data/index.md); they do not prove direct save conversion or compatibility.

GBATEK documents the GBA's ARM7TDMI and memory map. SNES 65816 instructions and banked addresses cannot be carried into the port as if they were the same executable. [GBATEK](https://problemkaputt.de/gbatek.htm), [technical overview](../technical/index.md#20603).

## [20304] Compatibility is version-specific

| Existing project | Declared or inspected input scope |
| --- | --- |
| GaiaLabs disassembly | Identified headerless USA SNES image |
| SNES Recomp | Plain, unpatched USA SNES image; translations are handled by the port's own workflow |
| Painsong | USA SNES input named in its README |
| Ryusui v1.2b | Unheadered USA SNES input |
| Code Hut editor | SNES/GBA; specific Definitive Edition v1.3 support in older update notes |
| Universal Save Editor | Separate SNES/GBA tables; regions and revisions not specified in those files |

Sources and limitations are in the [resource records](../resources/index.md). Do not infer support for a new patch, GBA revision or translated ROM from a related project's name.

## [20305] Structured release records

<!-- releases -->

[Return to master index](../master-index.md)
