# [10700] File Formats

The following structures come from inspected consumers. They cover specific tables, not a complete asset or map specification.

[Room records](#10701) | [Text](#10702) | [Graphics](#10703) | [Gaps](#10704)

## [10701] SNES room item records

vinheim3's [randomizer](https://github.com/vinheim3/randomizers/blob/4871072c754783ed3a14d824408b9d626bf12005/src/js/bof.js) reads little-endian room offsets from `0A:A000` up to, but not including, `0A:A3E0`. With its [conversion helper](https://github.com/vinheim3/randomizers/blob/4871072c754783ed3a14d824408b9d626bf12005/src/js/bof/utils.js), that is file range `0x52000..0x523E0` in the bare USA image expected by this tool.

| Consumer behavior | Meaning established by the code |
| --- | --- |
| Skip zero offsets and offsets already seen | Multiple room entries can reference one list |
| Start at `conv(0xA, 0xA000 + offset + 1)` | The consumer skips one byte before the first record |
| Advance six bytes | Item-list record stride |
| Read a 16-bit word at record +4 | Packed item value; the high nibble selects item type |
| Stop when record byte 0 has bit 0 set | End-of-list marker used by this consumer |
| Exclude type 3 and a fixed value list | Its shuffle eligibility rule |

The meanings of the other record bytes are not established by this walk. These are item lists associated with rooms, not proof of map geometry, elevation, collision or event-opcode layout. The tool's 1,000-iteration guard is an implementation safeguard, not a documented engine limit.

Another USA reader now supplies [selected coordinate, container and flag meanings](../items/index.md#11305). It also distinguishes hidden-search records, which use another termination and flag convention.

Pelador's separate [table list](https://github.com/pelador/Breath-of-Fire-Rando/blob/4379ba8dc623461ed0b6114c822d313988a1aba9/tables/tables_list.txt) names character, formation, monster, chest, dresser, item and palette tables. Some coordinates describe different tables from the room walk above. A name and offset without the corresponding reader are a lead, not a verified structure definition.

## [10702] GBA text encoding

Normmatt's European [`charmap.txt`](https://github.com/Normmatt/bof/blob/6e322d6aa970300ae4734c50d2e437ad052aecdb/charmap.txt) maps text to game-specific byte values: space is `0x02`, digits begin at `0x20`, uppercase letters at `0x2A` and lowercase letters at `0x48`. This is not ASCII. The table belongs to the European target; it does not establish USA or SNES encoding, compression dictionaries, control-code semantics or pointer tables.

## [10703] GBA graphics build evidence

The same project's [graphics rules](https://github.com/Normmatt/bof/blob/6e322d6aa970300ae4734c50d2e437ad052aecdb/graphics_file_rules.mk) convert the intro-credit logo PNG to a `.4bpp` file and its palette to `.gbapal`. This establishes one build path for indexed graphics and a separate palette. It does not show that every graphic uses that representation or that SNES graphics share its byte layout.

A separate [USA GBA reader](../assets/index.md#11005) supplies interleaved portrait tile addresses and palette layout. The [SNES graphics reference](../assets/index.md#11003) documents live tile-patch work records, which are different from ROM descriptors.

## [10704] Formats still needing research

Complete map layers, tileset references, compression variants, animation timing, encounters, script opcodes and event persistence need further source-to-consumer tracing. Selected [sprite ownership and overlay consumers](../assets/index.md) are now documented. [Category-specific item records](../items/index.md#11302) and [save layouts](../save-data/index.md) are separate. No proprietary assets are bundled.

[Technical specifications](../technical/index.md) | [Development tools](../tools/index.md) | [Master index](../master-index.md)
