# [22020] Native Event Selection and Flags

Selected USA SNES instructions from rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe. These native dispatchers are separate from the [message command stream](index.md).

Contents: [scene dispatch](#22021), [flag operations](#22022), [other groups](#22023), [example caller](#22024), [limits](#22025).

## [22021] Four-byte records select native scene handlers

code_040343 starts at CPU $C4:0343, file 0x40343. X supplies a table offset within bank $C4. The matcher reads a 16-bit ID, compares it with $0C99, and advances X by four bytes after a mismatch. A set high bit terminates the search and returns carry clear.

A matching record supplies the indirect jump word at record +2. This is a pair of little-endian words, not a one-byte opcode plus three operands. Table order matters because the first match wins. [Matcher](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank04L.asm#L802).

The wrapper code_04045C selects table $0462. That table's first record maps ID 0 to target $04B4; its end marker is $FFFF. Other wrappers select different tables, including $2FE6 and $2F4C. These are table-relative native targets in this bank, not universal event IDs or text pointers. [First wrapper and table](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank04L.asm#L977), [other wrappers](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank04L.asm#L5160).

The earlier research inventory reports five tables and 58 distinct targets. That is the scope of this recovered family, not every event handler in the game. [Code-map inventory](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/CODE_MAP.md).

## [22022] A shared bit-index helper

code_005E9B takes an eight-bit flag number b. It obtains the bit position from b AND 7, shifts b right three times for the byte index, then reads the mask table. Its first eight masks are the one-bit sequence, so:

    byte_index = floor(b / 8)
    mask = 1 << (b AND 7)

The helper is shared by several distinct RAM groups. Despite its current data_shaman_menu_list label, the same mask table is also used outside shaman selection. A label's name is not an exclusive ownership rule. [Index helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10818), [mask table](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L14).

## [22023] Test, set and clear have different return contracts

These are CPU addresses; the group base is WRAM. A dash means no clear helper is established by the selected instructions.

| WRAM base | Test | Set | Clear |
| --- | --- | --- | --- |
| $7E:5660 | $C0:5EAA | $C0:5EBB | $C0:5ECE |
| $7E:55C0 | $C0:5EE0 | $C0:5EF1 | $C0:5F04 |
| $7E:55E0 | $C0:5F16 | $C0:5F27 | $C0:5F3A |
| $7E:5650 | $C0:5F4C | $C0:5F5D | - |
| $7E:5630 | $C0:5F70 | $C0:5F81 | $C0:5F94 |
| $7E:5674 | $C0:5FA6 | $C0:5FB7 | $C0:5FCA |

Test returns carry set when the selected bit is present and carry clear otherwise. Set ORs the mask into the byte; clear ANDs its complement. These selected mutators finish with carry clear, so their carry is not an indication that the bit had previously been set.

The wrappers preserve the caller's X, Y and status before changing width for the operation, then restore them before establishing the carry result. The distinct bases must stay attached to flag numbers. No plot meaning or persistent-save coverage is assigned to every group here. [Original helper families](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10832).

## [22024] One concrete event caller

The ID-0 target code_0404B4 tests flag $0C through $C0:5F16. Thus this test addresses $7E:55E1 bit 4. When set, the handler takes an actor-work path and later clears the same flag through $C0:5F3A.

The following branch tests other flag IDs and scene-state values. Those conditions are evidence of a native event handler's state dependence; they do not independently identify the scene's story name or every actor field. [Handler and subsequent conditions](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank04L.asm#L986).

A flag accessor is not a bytecode decoder. The input byte here is loaded by a native instruction, rather than fetched as an operand by a general event interpreter.

## [22025] Remaining event questions

Needed evidence includes every dispatch caller, table lifecycle, per-scene state labels, event/NPC links, flag persistence and other regional/GBA equivalents. Eight-bit input to a helper does not establish that all 256 bits in every group are valid: these routines do not check a separate group length.

No original game data was loaded or event executed. The disassembly's GPL-3.0 terms and separate game rights remain with their owners.

[Text and dispatch index](index.md) | [Scene metadata](../maps/index.md) | [Save data](../save-data/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
