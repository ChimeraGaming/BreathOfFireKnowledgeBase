# [51900] Save Data

Lucasifium's Universal Save Editor contains a Dragon Quarter layout table. These notes describe that table at `adba73b20203911d325c744ca78f91a74d6ffca8`. They do not certify a PS2 memory-card round trip, all regions or a native port's save states.

## [51901] Raw payload recognition

The table recognizes a file size of `0x7F20`, text markers for Nina, Lin and Bosch, and an upper-bound check on a numeric field. The shared table reader defines the recognition syntax and defaults to little-endian numbers unless a table requests otherwise. There is no region discriminator in this game table. These checks are recognition heuristics, not a complete validity proof. [Game table][table]; [table-reader grammar][reader].

A raw game payload is different from an entire PS2 card, an exported save container, a directory of card files or an emulator save state. The editor advertises memory-card support, but the offsets below are relative to the byte buffer consumed by this specific table. They must not be applied directly to a whole card. [Game configuration][config]; [project README][readme].

## [51902] General fields

| Raw file offset | Stored type | Table label |
| --- | --- | --- |
| `0x04B8`, with mirror at `0x0038` | `u32` little-endian | Zenny |
| `0x04BC` | `u32` little-endian | D-Counter, hundredths of a percent |
| `0x04C0` | `u32` little-endian | Party XP |

The final `38` on the Zenny row declares an additional location, which the shared reader handles through its mirror mechanism. This source-defined relationship is not an independent comparison of original save copies. The table's editable limits are tool restrictions, not independently established game maxima. It declares no checksum rule; that omission does not prove that every retail save/container is checksum-free. [Layout and limits][table]; [mirror handling][reader].

## [51903] Character fields

The table starts its character-value group at raw offset `0x68`, with `0x118`-byte spacing. It names four records: Ryu, Nina, Lin and Bosch. Four stored records do not establish a four-member active party.

| Relative to the group's value base | Type | Field |
| --- | --- | --- |
| `+0x00` | `u32` | Current HP |
| `+0x04` | `u16` | Current AP |
| `+0x06` | `u16` | Level |
| `+0x4C` | `u32` | Maximum HP |
| `+0x52` | `u16` | Maximum AP |
| `+0x9C` | `u16` | Attack |
| `+0x9E` | `u16` | Defense |
| `+0xA0` | `u16` | Speed |
| `+0xA2` | `u16` | Magic |
| `+0xA4` | `u16` | Movement |

The shared parser and game table supply these widths and origins. No private save was used to verify values or omitted fields. [Character layout][table]; [parser][reader].

## [51904] Runtime coordinates

The Bozos' USA runtime notes locate `Save_work` at EE address `0x00765340`, with `0x118`-byte party records. There, HP is at record `+0x18`, maximum HP at `+0x64`, and AP at `+0x1C`. The raw table instead chooses HP as its group origin. The differing relative numbers therefore need not describe different underlying stats. They are still different coordinate systems and have not been connected by an original-file comparison here. [Runtime field notes][cheats].

The runtime counter address `0x007657AC` is not raw save offset `0x04BC`. Whole-card offsets, save serialization, header contents, current-slot selection and native-port state formats need separate documentation.

The [inventory reference](inventory.md) adds live bag/key representations and name-reader behavior. Its [selected-field comparison](inventory.md#51965) finds a consistent arithmetic difference while keeping the copy origin and raw regional scope unverified.

## [51905] Remaining checks

The [memory-card reference](containers.md) separates physical pages/ECC, directory allocation and extracted payloads. Page-level ECC is not evidence that any game-specific payload check is absent or understood.

[Native-port checkpoints](checkpoints.md) have their own host archive, dependency version and restore scope. They do not establish original save/SOL serialization.

[Save-picture consumers](pictures.md) identify original capture functions and named later save/checksum calls. The picture's raw-file offset and native integrity algorithm remain open.

Needed evidence includes recognized regional payloads, exact container boundaries, any original integrity fields, save/load round trips, raw inventory and story flags, SOL transfer fields and malformed-input behavior. The [research register](../research/index.md) preserves the distinction between inspected reader code and tested game behavior.

[table]: https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_dragon_quarter.txt
[reader]: https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables.rs
[config]: https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/data/games/breath-of-fire-dragon-quarter-playstation-2.toml
[readme]: https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/README.md
[cheats]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_cheats.cpp
