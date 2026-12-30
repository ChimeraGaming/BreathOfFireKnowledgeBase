# [20700] File Formats

Contents: [fixed tables](#20701), [record fields](#20702), [conflicts](#20703), [text](#20704).

## [20701] USA SNES fixed tables

These are headerless file ranges, with an exclusive end. Counts and layouts below come from the disassembly's confirmed table catalogue. Several are independently represented in Painsong's table list. This is documentary corroboration, not a local ROM read. [ROM map](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/docs/reference/rom-map.md), [structure legend](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/STRUCTS.md), [Painsong tables](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/tables/tables_list.txt).

| Table | Start | End | Layout |
| --- | --- | --- | --- |
| Initial character records | `0x0087C` | `0x00D3C` | 19 records, 64 bytes each |
| Character experience | `0x56880` | `0x571B0` | 8 tables, 98 entries, 3 bytes per entry |
| Character stat gains | `0x571B0` | `0x57DF0` | 8 tables, 98 entries, 4 bytes per entry |
| Monster formations | `0x57DF0` | `0x584F0` | 256 records, 7 bytes each |
| Spells | `0x584F0` | `0x58A30` | 84 records, 16 bytes each |
| Shaman combinations | `0x58A61` | `0x58B09` | 8 records, 21 bytes each |
| Fusion bonuses | `0x58B10` | `0x59000` | 158 records, 8 bytes each |
| Enemies | `0x59000` | `0x5A900` | 200 records, 32 bytes each |
| Items | `0x70000` | `0x71000` | 256 records, 16 bytes each |

A 3-byte integer is not a 32-bit field. The source legend specifies little-endian integers. The character experience span is eight regular tables; a separate Bleu growth interpretation overlaps formation data and retains a lower confidence in the catalogue. Do not silently extend every table to nine records.

## [20702] Selected record fields

Offsets here are relative to one record, not the whole ROM.

| Record | Offset | Width | Meaning documented by source |
| --- | --- | --- | --- |
| Initial character | `0x07` | 1 | Level |
| Initial character | `0x08`, `0x0A` | 2 each | Current and maximum HP |
| Initial character | `0x13` | 2 | Agility |
| Initial character | `0x2E` | 3 | Experience |
| Enemy | `0x08` | 2 | Maximum HP |
| Enemy | `0x14`, `0x16` | 2 each | Experience and zenny rewards |
| Enemy | `0x18` | 1 | Drop-set index |
| Enemy | `0x1A` | 1 | Drop-rate/treasure-class field |
| Item | `0x08` | 2 | Price |
| Item | `0x0D` | 1 | Equip mask |
| Item | `0x0E` | 1 | Power |

Source: [structure field order](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/STRUCTS.md). Painsong's [enemy schema](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/tables/monster_table.txt) corroborates the byte widths and calls `0x1A` `treasure_class`. Names such as a character's status, condition or availability flag need their own semantic checks; knowing a field's size does not establish every bit's behavior.

## [20703] Disagreements that matter

| Subject | Source difference | How this guide handles it |
| --- | --- | --- |
| Character agility | Painsong divides the two bytes into `agility` and `zero3`; the later structure legend uses `u16le` | Preserve the two-byte layout and identify the differing labels |
| Enemy byte `0x13` | Earlier source interpretation guessed a drop rate; Painsong calls it `ms` | Keep `ms`/unknown separate from `0x1A` |
| Item bytes `0x0A-0x0B` | Painsong calls them `itemtype` and `unknown`; the later catalogue uses a two-byte description pointer | [Original category construction](../items/index.md#21302) uses item-ID ranges rather than reading those bytes as a type |
| Spell word `0x0A` | Catalogue calls the word `descPointer`; consumers mask it with `0x0FFF` and separately use byte `0x0B` bit 7 | Keep the [twelve-bit message reference](../combat/spell-records.md#21261) separate from the upper control bits |
| Fusion bonuses | Omquark's script uses `0xC58B09 + index*8`; the catalogue gives the table's first complete record at file `0x58B10` | The [original coefficient reader](../combat/shaman-union.md#21242) confirms the former origin; form 1 coefficients begin at first-row offset +1 |
| Growth table count | Painsong lists nine `LevelUpObject` objects; the later map distinguishes eight regular tables and an overlapping Bleu interpretation | Retain the catalogue's confidence boundary |

Sources: [Painsong character schema](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/tables/character_table.txt), [table list](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/tables/tables_list.txt), [ROM map conflict notes](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/docs/reference/rom-map.md), [Omquark shaman script](https://github.com/Omquark/RandomStuff/blob/7e56cae5d5d83224a6fedf64895cb0e6cbbd4d8b/BoF2%20Shamans.lua). The original union routine also uses a 16-bit agility input, while several other base stats are bytes. These observations do not independently adjudicate every runtime effect.

## [20704] Text and dictionary references

The catalogue identifies a dictionary data span at `0x22D000-0x22D532` and 256 little-endian 16-bit dictionary offsets at `0x22DE00-0x22E000`. It separately marks the main script span `0x290000-0x2CADA6` probable. Text encoding, script control and compressed token references must be distinguished from plain ASCII strings. [ROM map, Script and text encoding](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/docs/reference/rom-map.md).

This review has not reproduced a complete script decoder or established a GBA equivalent. See [item consumers](../items/index.md), [maps](../maps/index.md), [modding](../modding/index.md) and [research gaps](../research/index.md#22503).

[Return to master index](../master-index.md)
