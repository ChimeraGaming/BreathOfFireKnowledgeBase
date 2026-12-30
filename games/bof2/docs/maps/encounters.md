# [20920] Overworld Encounter Indexing

USA SNES, headerless HiROM image covered by rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe. This source trace resolves an indexing difference between the ROM catalogue and Omquark's overlay. It does not establish a complete encounter-rate or RNG model.

## [20921] Two bases describe the same first row

The catalogue starts 64 eight-byte zone rows at file 0x55668. Omquark instead reads CPU $C5:5660 plus eight times the zone byte. The original consumer code_00DF20 uses the latter expression: at loc_00DF46 it loads the zone, shifts it left three times, adds the selected slot and reads bank05L.binary_0555E1+7F. That named operand resolves to file 0x55660. [Original consumer](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L8037), [ROM map](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/docs/reference/rom-map.md), [Omquark's DisplayMobGrid](https://github.com/Omquark/RandomStuff/blob/7e56cae5d5d83224a6fedf64895cb0e6cbbd4d8b/Bof2Util.lua).

For a nonzero zone z and row slot s, the address relationship is:

    file address = 0x55660 + 8*z + s
                 = 0x55668 + 8*(z-1) + s

Zone 1 therefore reaches the catalogue's first complete row. Replacing 0x55660 with 0x55668 while keeping the same zone index would shift every lookup by a row. The source-level discrepancy is an index-base convention, not evidence that Omquark's constant is eight bytes wrong.

The encounter eligibility path code_032849 checks for a zero map-zone byte and rejects it before continuing. The selection routine itself does not repeat that zero check. This does not prove that every possible caller or hacked zone value is safe. [Zero-zone check](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3792).

## [20922] Coordinates, slot selection and formation data

loc_00DF46 takes the upper coordinate nibbles from $12CB and $12CC to index the map-to-zone bytes at file 0x55460. Omquark's emulator overlay obtains coordinates from a different live location, $7E:0D39/$7E:0D3B. The shared ROM-table expression does not establish that those RAM fields are interchangeable in every state.

The slot comes from code_00E279. That helper masks a Random result to six bits and compares it against accumulated table values. The [input-table trace](formation-selection.md#20952) now establishes accepted masked-input counts 17,16,12,8,5,4,2,0 for this caller. The eight cells have unequal accepted-input counts, and the last is unreachable through that call. Complete Random distributions and other callers remain separate questions. [Selection helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L8494).

After obtaining a one-byte formation ID, code_00DF20 looks up a separate formation-graphics pointer. It then multiplies the ID by seven to address data_monster_formations. Presentation pointers and the seven-byte enemy list are distinct tables. The separate non-overworld branch derives its row from scene state; it must not be assigned the overworld coordinate formula. [Formation consumers](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L8082).

## [20923] What remains open

The zone-table address relationship is explained by original instructions. The [step-rate reference](encounter-steps.md) separately adds counted-check profiles, ordered item effects and selected rate-state consumers. The [formation trace](formation-selection.md) adds exact local thresholds and six-candidate handling. Map-to-zone contents, Random correlations and every special scene path have not been reproduced in gameplay. No address here applies to the GBA release or an unidentified translation/revision.

Omquark's overlay includes memory writes and RNG controls. This trace documents its source; it does not turn it into a read-only map editor.

[Map index](index.md#20903) | [File formats](../file-formats/index.md) | [Combat](../combat/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
