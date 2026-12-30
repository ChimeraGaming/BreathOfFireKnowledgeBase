# [21900] Save Data

Contents: [source and scope](#21901), [SNES](#21902), [GBA](#21903), [field comparison](#21904), [sums and limits](#21905), [original SNES save consumers](native-saves.md).

## [21901] Source and scope

Lucasifium's Universal Save Editor has separate declarative tables for SNES and GBA. This chapter interprets those tables using the same commit's `tables.rs` parser. It describes the editor's supported layouts, not a complete independently tested save specification. No regional revision or retail save fixture is identified in those two files. [SNES table](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_2.txt), [GBA table](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_2_gba.txt), [grammar and parser](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables.rs).

Upstream credits **Almar's Guides** for Breath of Fire II Action Replay address facts. That credit does not identify the original author of every slot/checksum observation. The tables, parser implementation and credit trail should be kept distinct. [Third-party notices](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/THIRD_PARTY_NOTICES.md).

## [21902] SNES layout declared by the editor

| Property | Source declaration interpreted |
| --- | --- |
| Accepted file size | `0x2000` bytes |
| Slots | Three, each `0xAA0` bytes apart, first at file offset zero |
| Signature | ASCII `SAN!BOF2` at slot offset `0x02` |
| Stored sum | Little-endian 16-bit value at slot offset `0x00` |
| Sum input | Little-endian 16-bit words in slot range `[0x02, 0xAA0)` |
| Money | 24-bit value at slot offset `0x4A` |
| Character group | Starts at slot offset `0x1E0`; nine entries, stride `0x40` |

For zero-based slot `s` and character entry `c`, a declared character field is at file offset `s*0xAA0 + 0x1E0 + c*0x40 + fieldOffset`. This follows the editor grammar; it does not prove the meaning of bytes the editor omits. [SNES table](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_2.txt), [slot/group grammar](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables.rs).

## [21903] GBA layout declared by the editor

| Property | Source declaration interpreted |
| --- | --- |
| Accepted file sizes | `0x8000` or `0x10000` bytes |
| Slots | Three, each `0x6DC` bytes apart, first at file offset zero |
| Signature | ASCII `CAPCOM` at slot offset `0x02` |
| Stored sum | Little-endian 16-bit value at slot offset `0x00` |
| Sum input | Bytes in slot range `[0x02, 0x514)` |
| Money | 32-bit value at slot offset `0x50` |
| Character group | Starts at slot offset `0x1DC`; nine entries, stride `0x38` |

The accepted container sizes are editor recognition rules. They do not by themselves identify the cartridge's physical save chip, used region, backup strategy or quick-save format. Data outside the declared fields remains undocumented here. [GBA table](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_2_gba.txt).

## [21904] Character fields are not interchangeable

All field offsets below are relative to an entry in the corresponding character group. Integers are little-endian under the parser's default mode.

| Field | SNES offset/type | GBA offset/type |
| --- | --- | --- |
| Level | `0x07 / u8` | `0x07 / u8` |
| Current HP / maximum HP | `0x08 / u16`, `0x0A / u16` | `0x08 / u16`, `0x0A / u16` |
| Current AP / maximum AP | `0x0C / u16`, `0x0E / u16` | `0x0C / u16`, `0x0E / u16` |
| Strength / stamina | `0x11 / u8`, `0x12 / u8` | `0x11 / u8`, `0x12 / u8` |
| Agility | `0x13 / u16` | `0x14 / u16` |
| Experience | `0x2E / u24` | `0x30 / u24` |
| Wisdom / luck | `0x28 / u8`, `0x29 / u8` | Not exposed by this table |

Sources: [SNES layout](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_2.txt), [GBA layout](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_2_gba.txt), [number reader](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables.rs). The GBA group also declares an extra record filter; this review does not assign that filter a game-level meaning. Similar field positions do not establish direct save interchange.

## [21905] Sums, ranges and missing evidence

The parser's additive-sum implementation reads units in the declared byte order and stores the result in the declared output width. For these layouts that means a 16-bit stored sum, with word units on SNES and byte units on GBA. These are ordinary save integrity sums, not authentication. [`How::Add` and `number`](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables.rs).

The [original USA SNES consumers](native-saves.md) independently establish a 0xAA0-byte transfer, signature comparison and word-sum range. They also separate one-bit slot selection, menu validation, an opaque write gate and an erase entry that clears only the recognition bytes. Those original instructions do not establish GBA behavior.

The tables allow edits such as money up to 999,999 and experience up to 9,999,999. Those decimal limits belong to the editor interface; they do not prove in-game caps, safe outcomes or every revision's behavior.

The original USA money-addition routine separately clamps party money at 9,999,999. That is evidence for one original consumer, not a replacement interface limit or a bank-reserve specification. [code_03F7A4](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L16833), [commerce reference](../items/index.md#21306).

Still missing: independently checked save fixtures, event/inventory bit maps, unused-byte meanings, all regional revisions, quick-save semantics and compatibility with patched games. Keep these separate from [ROM initial-stat records](../file-formats/index.md#20702), which are a different data location.

[Game versions](../releases/index.md) | [Research register](../research/index.md) | [Return to master index](../master-index.md)
