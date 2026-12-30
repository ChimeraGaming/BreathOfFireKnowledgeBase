# [21920] Original SNES Save Consumers

The USA SNES instructions below come from rages4calm's disassembly at 4fec3a9. They add original read, write and validation consumers to the [editor-declared layouts](index.md). No cartridge save, emulator state or runtime result was used.

Contents: [slot selection](#21921), [block transfer](#21922), [validation](#21923), [write order](#21924), [erase](#21925), [position snapshots](#21926), [existing tools](#21927), [gaps](#21928).

## [21921] Slots use a one-bit selector

code_0037DD converts the zero-based menu selection at WRAM $1D5F into a one-bit selector at $1D75. The intended three selections produce 1, 2 and 4. code_003955 uses that selector to index a word table at headerless ROM offset 0x1813C. The validation scan names the three SRAM locations directly:

| Menu slot | Selector byte | CPU SRAM start | Offset within an 0x2000-byte battery-save image |
| --- | --- | --- | --- |
| 1 | 0x01 | $30:6000 | 0x0000 |
| 2 | 0x02 | $30:6AA0 | 0x0AA0 |
| 3 | 0x04 | $30:7540 | 0x1540 |

The difference between starts is 0xAA0. These SRAM bus addresses are not ROM offsets. code_003955 does not validate arbitrary selector values; its intended inputs come from the menu path. [code_0037DD and validation scan](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L6703), [code_003955](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L6954).

## [21922] Read and write transfer the whole block

The original read entry at CPU $C0:38CA copies 0xAA0 bytes from the selected SRAM slot to WRAM $7E:5000. It copies words backward, starting with offset 0xA9E and ending with offset zero. The write entry at $C0:38F0 performs the reverse transfer, then writes the recognition text and sum. [code_0038CA and code_0038F0](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L6870).

The write entry first tests bit 7 of memory byte $0000EF and returns without the transfer when it is set. The meaning of that gate is not assigned here. The raw read entry performs no signature or checksum test itself; separate menu validation must not be confused with the copying routine.

This independently establishes the original consumer's block size and direction. It does not prove every byte's meaning, make a RAM snapshot a battery save or establish GBA compatibility.

## [21923] Signature and sum validation

code_003847 clears the valid-slot mask at WRAM $1D76, tests the three slot starts and sets masks 0x01, 0x02 or 0x04 only when the selected checks pass. Its helper first compares eight bytes at slot +2 with the ROM reference at 0x18125, then verifies the additive sum. Carry clear indicates success; carry set indicates failure. [code_003847 through code_003884](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L6774).

The signature helper also rejects when bit 7 of memory byte $0000EE is set. Its purpose remains unassigned. The text and byte positions agree with Lucasifium's `SAN!BOF2` recognition rule, while the original instruction sequence establishes how the comparison is performed. [Editor table](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_2.txt).

The checksum verifier, code_0038A4, adds little-endian 16-bit words from slot offset 2 through 0xA9E inclusive. Equivalently, the covered byte range is `[0x02, 0xAA0)`. Carry is cleared before each addition, so overflow does not carry into the next word. The low 16-bit result is compared with the stored word at slot offset zero. [code_0038A4](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L6842).

This confirms a word sum, unlike the GBA table's byte sum. It is an ordinary integrity check, not authentication.

## [21924] Write order and checksum destination

After transferring the work block, code_0038F0 calls code_003967 to place the eight-byte recognition string at slot +2. It then calls code_003922 to compute the sum over the stored SRAM bytes and write the two checksum bytes at slot +0 and +1. The covered data therefore includes the refreshed recognition string. The existing checksum word is excluded. [Write sequence and code_003922](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L6895).

The helper's processor-width changes matter: code_003955 returns with an eight-bit accumulator, so the final two stores write separate checksum bytes. Treating those stores as two overlapping 16-bit writes would misdescribe the signature at +2. These are original instruction observations, not a new save-writing implementation.

## [21925] The selected erase entry clears recognition bytes

code_00397C resolves the chosen slot and zeros exactly eight bytes beginning at slot +2. That entry does not wipe the complete 0xAA0-byte body or recompute its checksum. The erase caller subsequently refreshes the validity mask. [code_00397C](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L6981), [code_0030B7](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L5700).

This describes that erase path only. It does not establish every initialization path, safe restoration of deleted progress or the behavior of modified games.

## [21926] Two distinct position snapshots

Selected original setters copy map and actor coordinates into different positions of the work block:

| Entry | Map word from $0C99 | X word from $1006 | Y word from $1009 |
| --- | --- | --- | --- |
| code_003A20 | WRAM $5030 | $5033 | $5036 |
| code_003A4F | WRAM $503A | $503C | $503E |

The first also copies actor bytes $1005/$1008 to $5032/$5035 and $1090 to $5038. The second copies $1090 to $5039 and selected control words/bytes into the block's earlier fields. Those additional field meanings are not named here. [code_003A20 and code_003A4F](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L7066).

The two coordinate groups must remain separate. Their destinations alone do not establish which is a respawn point, last-saved point or current entrance in every caller. They are WRAM addresses; their offsets inside the copied block begin at +0x30 and +0x3A.

## [21927] Existing tools and host observations

The later native port routes its two save notifications through Bof2SlotRead and Bof2SlotWritten at $C0:38CA/$C0:38F0. Its Field Guide and lifetime statistics are separate host records, not newly discovered cartridge fields. [Save notification source](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_saveslots.c).

The_Fake_God also released an older save-state editor. Zophar's preserved [listing](https://www.zophar.net/utilities/snescheat/breath-of-fire-ii.html) identifies Windows 9x; outsider's [v1.0 announcement](https://www.zophar.net/news-archive/breath-of-fire-ii-save-state-editor-v1.0-2424.html) credits the creator, and a [v1.1 announcement](https://www.zophar.net/news-archive/breath-of-fire-ii-save-state-editor-v1.1-2564.html) reports item-editor corrections. Its exact state format, region, source and license remain unchecked. It is not evidence of map editing.

## [21928] Remaining save questions

Still open: complete callers for both coordinate snapshots, character-to-work-block synchronization, the two gate bytes, every unused field, revision differences and compatibility with translation/rebalance saves. The inspected sources support selected USA SNES behavior. They do not transfer these bus addresses or word-sum rules to GBA.

[Save fields and GBA comparison](index.md) | [Maps](../maps/index.md) | [Events](../scripting/native-events.md) | [Existing tools](../tools/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)
