# [11920] Save States and Live Party Records

A battery save, an emulator save state and the current WRAM work area are different containers. This page documents Fuindin's existing SNES editor at e879df2, with selected comparisons to Snes9x 1.63 and rages4calm's USA SNES reader. No save or game was loaded here.

Contents: [existing editors](#11921), [state blocks](#11922), [live and persistent data](#11923), [field disagreement](#11924), [roster matching](#11925), [dragon mask](#11926), [save boundaries](#11927), [limits](#11928).

## [11921] Existing editor scope

[Fuindin's BreathOfFireSaveEditor](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/README.md) is a C# Windows Forms project targeting .NET 10 for Windows. It advertises Snes9x 1.63 states and edits supported statistics, gold and consumable quantities. Level, equipment and magic are displayed rather than edited. Its source is MIT, with Jack Reed named in [LICENSE](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/LICENSE). No executable was downloaded or built.

This is separate from The_Fake_God's older editor. Zophar's [2001 release announcement](https://www.zophar.net/news-archive/breath-of-fire-i-save-state-editor-1.0-3332.html) credits that author; its [preserved listing](https://www.zophar.net/utilities/snescheat/breath-of-fire-i.html) offers distinct Snes9x and ZSNES downloads for Windows 9x. Those listings do not establish modern state compatibility. Zophar's Domain is the host, and groat wrote the announcement.

## [11922] State-file blocks and reader boundaries

Fuindin's Snes9xState.Load detects gzip by its leading bytes, then parses a text header and named, length-prefixed blocks in the decompressed image. BofSave.Load requires a RAM block of at least 0x20000 bytes. That block represents WRAM, rather than the entire state being a bare game save. [Snes9xState](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/Snes9xState.cs#L38), [BofSave.Load](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/BofSave.cs#L124).

The original Snes9x 1.63 source defines snapshot version 12 and writes a `#!s9xsnp:0012` header. Its FreezeBlock normally writes a three-character name and six decimal length digits. For sizes above 999,999 it has an extended representation with a dash marker and a four-byte big-endian length. Fuindin's decimal-only parser does not implement that extension. Six decimal digits are therefore the editor's supported case, not a complete Snes9x format specification. [Snes9x snapshot.h](https://github.com/snes9xgit/snes9x/blob/921f9f7b83660eb44ad263022a57a4a029057c37/snapshot.h#L12), [FreezeBlock](https://github.com/snes9xgit/snes9x/blob/921f9f7b83660eb44ad263022a57a4a029057c37/snapshot.cpp#L2084).

The editor preserves unedited decompressed bytes and rewrites gzip when the input was compressed. That does not promise identical compressed-file bytes. Its header check accepts the broader `#!s9x` prefix, and the inspected load path does not verify a game-image identity or the CAPCOM signature. A file passing those checks is not automatically a verified Breath of Fire revision. [Constructor, ParseBlocks, Load and Save](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/Snes9xState.cs).

## [11923] Live records and the save block

Fuindin's BofSave separates these locations inside WRAM:

| Location | Source-defined use |
| --- | --- |
| $7E:1040 + slot*0xA0 | Live character record considered by the editor |
| $7E:5000, length 0x500 | Game save block |
| Save block +0x20 | Three-byte gold field |
| Save block +0x38 | Character-ID roster, terminated by 0xFF |
| Save block +0x140 | Inventory |
| Save block +0x1C0 + record*0x40 | Persistent character copies |

The implementation considers eight candidate character records. BofCharacter.PersistentSize is 0x30; Poke mirrors only those leading bytes when a persistent counterpart was matched. The live stride 0xA0, persistent stride 0x40 and mirrored length 0x30 have different purposes. An older introductory comment still describes a whole 0xA0 record inside SRAM, but the actual constants and matching code do not use that layout. [BofSave constants](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/BofSave.cs#L25), [BofCharacter.PersistentSize and Poke](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/BofCharacter.cs#L80).

The author's examples report that gold and inventory stay current while copied character statistics can lag behind live play. Those examples are upstream observations, not tests repeated here. Neither the state container's RAM block nor these live records should be substituted for the [battery-save slot](index.md#11902).

## [11924] HP and AP labels disagree between readers

The field names in the initial save chapter reproduce Lucasifium's table. Fuindin assigns the pairs differently:

| Character-relative field | Lucasifium SNES table label | Fuindin live/persistent interpretation |
| --- | --- | --- |
| +0x0C / +0x0E | HP / Max HP | Maximum HP / current HP |
| +0x10 / +0x12 | AP / Max AP | Maximum AP / current AP |

This disagreement is present in the inspected sources. Fuindin describes before/after damage probes. Separately, rages4calm's panel reader uses member-base +0x4C/+0x4E as maximum/current HP and +0x50/+0x52 as maximum/current AP, agreeing with the live arrangement at member-base +0x40. That corroborates the live interpretation; it does not independently reproduce every persistent-copy or GBA field. [Lucasifium SNES table](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire.txt), [Fuindin field definitions](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/BofCharacter.cs#L43), [panel reader](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gbaui.c#L570).

Keep that conflict visible before treating either editor's labels as a complete retail format. It is not evidence of a regional difference.

## [11925] Party position is not persistent-record identity

MatchBlockRecords searches all eight candidate persistent records, comparing four raw name bytes and the 0x40 standing flag at record +0x08. It avoids reusing a matched record. MatchRoster walks occupied, unbenched records alongside the terminated roster; running out of roster leaves later records unidentified. [Matching routines](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/BofSave.cs#L240).

The author's examples describe reordered live parties, stale copies between current members and characters who joined after the last save. Consequently, live slot n is not paired automatically with saved record n. These matching rules are the editor's interpretation of those examples, not a proven universal identity scheme for duplicate custom names or every story party.

## [11926] Reported dragon-unlock mask

BofSave reads a little-endian word at save-block +0x482. BofSpells.Dragons tests nine successive bits starting at bit 4, so form index i uses `1 << (4+i)`, for i=0..8. The author reports menu probes supporting those bits and treats other bits as outside that form list. The editor reads this mask without offering form edits. [BlockDragons](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/BofSave.cs#L38), [FirstDragonBit and Dragons](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/BofSpells.cs#L153).

This is credited community research and an inspected reader. Trial-setting callers, the other bits' meanings and regional equivalents remain open. It does not establish that changing a mask safely completes related story events.

## [11927] Existing port save observations

rages4calm's stats observer identifies CPU $80:FC5C as slot load and $80:FC8E as slot save, taking a zero-based slot from A's low byte. Its BofStatsNewGame name is broader than the event it observes: the source says $80:F6E6 clears the work block on the way to the title at boot/reset, rather than being the New Game choice itself. Its separate stats file is a host addition and is not stored inside the cartridge slot. [Entry comments, hook constants and callbacks](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_stats.c#L15).

## [11928] Remaining checks

The editor's inspected project has no published GitHub release entry. Exact regional identity, all party/mirror cases, the HP/AP conflict and compatibility beyond the stated state format need version-identified evidence. Its backup file is overwritten on each save, not a permanent version history. Source availability and an MIT license do not establish safe edits or license Capcom's data.

[Battery-save layouts](index.md) | [Items](../items/index.md) | [Combat work](../combat/index.md#11204) | [Existing tools](../tools/index.md) | [Master index](../master-index.md)
