# [22000] Text Commands and Dispatch

USA SNES message decoding is better documented than a complete field-event language. Keep message controls, native dispatch tables and gameplay event logic separate.

Contents: [message pointers](#22001), [dictionary](#22002), [commands](#22003), [glyphs](#22004), [event limits](#22005).

## [22001] Four message banks

The disassembly's [format research](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/reference/formats-report.md) identifies 4096 message IDs behind cumulative thresholds at file 0x22DDF2: 977, 1941 and 3440.

| Message IDs | Pointer-table file range, end exclusive | Text bank file base |
| --- | --- | --- |
| 0-976 | 0x22E000-0x22E7A2 | 0x290000 |
| 977-1940 | 0x22E7A2-0x22EF2A | 0x2A0000 |
| 1941-3439 | 0x22EF2A-0x22FAE0 | 0x2B0000 |
| 3440-4095 | 0x22FAE0-0x230000 | 0x2C0000 |

Each pointer is a little-endian u16 within the selected text bank. The source associates this selection with file 0x74B6 and a second reader at 0x7CB2. These are headerless HiROM file coordinates, not the first game's LoROM model.

The later [code-map report](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/CODE_MAP.md) records the author's structural decoding pass. Its message count is not a translation, an event count or an independently repeated extraction here. No dialogue dump is bundled.

## [22002] Dictionary tokens

Message command $03 takes a one-byte dictionary index. The 256 u16 pointers at file 0x22DE00 are relative to 0x22D000. A dictionary entry begins with a glyph-count byte, then that number of glyph bytes.

The source traces DictionaryWordHandler at file 0x767D and lookup helper 0x768B. This length byte is part of the dictionary representation, not an ordinary printed glyph or a zero-terminated string. Dictionary substitution is the established text compression mechanism here; it does not identify a graphics LZ codec. [Original research and consumer traces](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/reference/formats-report.md).

## [22003] Selected command widths

These selected commands are supported by the author's code map and applied string definitions. Operand widths are bytes after the command itself.

| Byte | Operand | Source label and documented effect |
| --- | --- | --- |
| $01 | None | End message |
| $02 | None | New line |
| $03 | u8 | Dictionary entry |
| $04 | None | Page break |
| $07 | u8 | Character-name lookup |
| $08 | u8 | Extended subcommand selection |
| $0B | u16 | Handler calls CPU $C0:A421 |

The main command dispatcher is named TextCommandDispatch at file 0x7575; its word table begins at 0x7586. The $08 subcommand table begins at 0x7758 and has its own targets. An operand can contain bytes that look like another command. A decoder cannot advance one byte at a time without the operand widths. [CODE_MAP](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/CODE_MAP.md); [applied string format](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/us/stringTypes.json).

Some additional labels describe low-level actions rather than established story semantics. This selected table is not a global event-opcode list, a statement about GBA text or a replacement for checking each consumer.

KingMike's [preserved dictionary notes](https://wiki.superfamicom.org/breath-of-fire-2/history/1757278094591) provide an earlier reference. Their abbreviated operand notation does not specify every width. The pinned [TextControl0BHandler](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L15082) increments the cursor, reads two operand bytes as a word, and increments it again before the shared continuation.

## [22004] Glyphs and termination

The source identifies a glyph-to-tilemap-word table at file 0x185A1. A glyph can require two tilemap words, so direct byte-to-ASCII assumptions lose display information. The author's readable output retains approximations for unresolved glyphs.

$01 is the applied message terminator. End-of-dictionary handling is different. The source also reports uncommon messages without ordinary termination and boundary continuation handling. A viewer's fallback glyphs or truncated display are not proof of the original renderer's output. [Format evidence](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/reference/formats-report.md); [code map's later integration notes](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/CODE_MAP.md).

## [22005] Native event dispatch remains separate

The code map describes event-facing code in banks 04 and 06 and several indirect dispatch families. One recovered family at file 0x40343 uses four-byte records containing a u16 ID and u16 target. Its research inventory reports five tables and 58 distinct targets.

That establishes a dispatch representation, not the meaning of all commands or a complete event VM. Many names remain address-derived. Scene metadata, actor records, text pointers and actual event handlers should be connected through their callers before assigning narrative meanings. [Dispatch recovery discussion](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/CODE_MAP.md).

The [native event reference](native-events.md) now traces this matcher, selected table wrappers and separate test/set/clear flag helpers. Those native call contracts do not form a universal bytecode operand table.

[Maps](../maps/index.md) | [Graphics formats](../assets/index.md) | [Research pass](../research/pass-2026-12-30.md) | [Master index](../master-index.md)
