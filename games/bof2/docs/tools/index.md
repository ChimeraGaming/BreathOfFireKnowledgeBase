# [22200] Development Tools

Contents: [existing tools](#22201), [Code Hut versions](#22202), [research scripts](#22203), [limitations](#22204), [map scope](#22205), [zanto's editor](#22206).

## [22201] Existing tools by task

| Task | Existing work | Checked scope |
| --- | --- | --- |
| Edit supported SNES/GBA values | Tony Hedstrom's Breath of Fire II Editor | Author's v1.7 announcement and download-page notes |
| Edit selected English SNES enemy statistics | zanto1's Monster Editor | [Fixed-table C# read/save paths](#22206); names are not saved by the inspected source |
| Compare English/Japanese SNES text | Clyde Mandelin's Wanderbar plugin | [Author-described II scope](../modding/index.md#22106); package endpoint inaccessible |
| Inspect/edit supported save fields | Lucasifium's Universal Save Editor | Separate source tables and parser; no retail save test |
| Edit supported emulator-state values | The_Fake_God's historical editor | [Windows 9x listing and v1.0/v1.1 announcements](../save-data/native-saves.md#21927); exact state format and packages unchecked |
| Randomize a USA SNES image | abyssonym's Painsong | README, Python routine and table definitions |
| Explore emulator memory and tables | Omquark's Lua scripts | Actual reads/writes and author's proof-of-concept description |
| Rebuild the identified USA SNES image | rages4calm's disassembly | Source documentation and upstream validation report |
| Compose a specific patch sequence | asilverthorn's BoF2 Patcher | Python source, SHA-256 validator and license |

The [resource directory](../resources/index.md) supplies primary links, authors, dates, terms and limitations. These programs are existing community work; this project documents them.

## [22202] Tony Hedstrom's editor versions

The Code Hut home page credits Tony Hedstrom for its codes, documents and programs. It lists **BoF2 Editor v1.7 on 2026-04-14**, superseding the older version references visible elsewhere. The download page distinguishes:

| Editor version note | Stated change |
| --- | --- |
| v1.5 | Adds Definitive Edition v1.3 support and an option concerning editor notices |
| v1.6 | Character renaming for Definitive Edition v1.3 |
| v1.7 | Experience edits up to 9,999,999 |

Sources: [author's dated update log](https://codehut.gshi.org/index.html), [author's editor page](https://codehut.gshi.org/NES-SNESdownload.html). Download availability was inspected on the page; the utility payload, operating-system requirements and actual edits were not tested. The old ROMhacking.net utility page was inaccessible, so it cannot override the author's current notes.

## [22203] Research scripts have different risks and purposes

Omquark describes personal notes and a map-pointer proof of concept for Snes9x Rerecording. `Bof2Util.lua` displays RNG, step/encounter information and also writes RNG memory when locking is enabled. `BoF2 Shamans.lua` reads selected-shaman and character values and estimates displayed bonuses. Those calculations remain the script author's model until checked against game code or runtime evidence. [README](https://github.com/Omquark/RandomStuff/blob/7e56cae5d5d83224a6fedf64895cb0e6cbbd4d8b/README.md), [utility Lua](https://github.com/Omquark/RandomStuff/blob/7e56cae5d5d83224a6fedf64895cb0e6cbbd4d8b/Bof2Util.lua), [shaman Lua](https://github.com/Omquark/RandomStuff/blob/7e56cae5d5d83224a6fedf64895cb0e6cbbd4d8b/BoF2%20Shamans.lua).

A desktop editor, emulator Lua, ROM patcher, save parser and disassembly build are not interchangeable tools. Their data addresses belong to different containers and execution environments. See [technical conventions](../technical/index.md#20601) and [save layouts](../save-data/index.md).

## [22204] Review limitations

No binaries, game assets, patches or ROMs were fetched for this guide. An accessible source file establishes its implementation at that commit, not that the utility works on every named version. A license on one repository does not cover bundled third-party patches or Capcom data.

## [22205] Map viewing and editing scope

The checked sources include Omquark's SNES map-pointer proof of concept, the native port's Field Guide and ChimeraGaming's [European GBA extractor/live atlas](../assets/index.md#21004). These establish particular readers or viewers, not a visual map editor.

Tony Hedstrom's original listings describe supported value editing, without establishing map painting or map export in this review. No Porymap-style II map editor was confirmed among the checked resources. Additional original tools may exist; unsuccessful searches do not establish absence.

Mystica's December 19, 2007 [preserved RHDN discussion](https://ximwix.net/mirrors/rhdn/index.php@topic=5248.0.html) asks about making II maps from captures. creaothceann recommends vSNES and explains that its selected background mode must match the scene. The discussion concerns viewing and stitching captured backgrounds, which can omit terrain loaded later. It does not demonstrate map painting or export back to a game. ximwix preserves the discussion; the original participants retain their credits.

## [22206] zanto1's monster editor

The [original repository](https://github.com/zanto1/Breath-of-Fire-2-Monster-Editor/blob/8b01fe88f7a710950ee5b63b0405bdee0af8063e/README.md) explicitly links ROMhacking.net utility 1180, connecting the previously inaccessible listing to its C# source. The project targets Windows Forms and .NET Framework 3.5. Its README asks for an English SNES image but supplies no exact image validation. No root reuse license was found; default assembly metadata is not a reliable creator, release-date or license statement. [Project target](https://github.com/zanto1/Breath-of-Fire-2-Monster-Editor/blob/8b01fe88f7a710950ee5b63b0405bdee0af8063e/BoF2Editor.csproj).

loadMonsterData reads 200 records, stride $20, from bare file 0x59000. The constructor detects a possible 512-byte copier prefix from file length, but the inspected read/write helpers do not apply that flag to their fixed offsets. This source therefore does not establish correct headered-image support. [Constructor and reads](https://github.com/zanto1/Breath-of-Fire-2-Monster-Editor/blob/8b01fe88f7a710950ee5b63b0405bdee0af8063e/Rom.cs#L56).

Two details limit advertised editing:

- The README mentions names, but saveMonsterData skips the first eight name bytes, and the form's saveMonsterFields transfers numeric fields only.
- The source labels row +$13 as drop rate. The [later USA catalogue](../file-formats/index.md#20703) keeps that byte separate from treasure class +$1A. Do not assume changing the old control changes actual drop probability. The item-set byte at +$18 is written despite a stale comment saying otherwise.

These observations concern the pinned source, not every distributed build. [Record reads/writes](https://github.com/zanto1/Breath-of-Fire-2-Monster-Editor/blob/8b01fe88f7a710950ee5b63b0405bdee0af8063e/Rom.cs#L368), [form fields](https://github.com/zanto1/Breath-of-Fire-2-Monster-Editor/blob/8b01fe88f7a710950ee5b63b0405bdee0af8063e/Form1.cs#L158).

Bulk EXP and zenny doubling clamp each value to 0-65,535. Save writes to the selected input path, and the source's backup File.Copy call is commented out. Use a separate working copy when evaluating this existing editor. No editor, game image or output was executed or generated here. [Bulk operations](https://github.com/zanto1/Breath-of-Fire-2-Monster-Editor/blob/8b01fe88f7a710950ee5b63b0405bdee0af8063e/Rom.cs#L530), [Save handler](https://github.com/zanto1/Breath-of-Fire-2-Monster-Editor/blob/8b01fe88f7a710950ee5b63b0405bdee0af8063e/Form1.cs#L183).

[Research gaps](../research/index.md#22503) | [Credits](../credits/index.md) | [Return to master index](../master-index.md)
