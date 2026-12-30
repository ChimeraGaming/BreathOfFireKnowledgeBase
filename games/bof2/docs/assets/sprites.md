# [21020] SNES Sprite Pieces and Animation

This reference follows the USA SNES disassembly at 4fec3a9 and the separate native port at f4035f3. File offsets below are headerless; CPU addresses use the canonical HiROM window. Source inspection does not establish a reproduced animation or sprite extraction.

Contents: [descriptors](#21021), [piece fields](#21022), [visibility](#21023), [queues](#21024), [animation timing](#21025), [existing viewers](#21026), [gaps](#21027).

## [21021] Actor descriptor to piece list

The [scene-actor tables](../maps/index.md#20902) lead to three-byte descriptors. Original code at file 0x6282 copies a descriptor's first byte to actor +$17 and its following u16 to +$15. The emitter at file 0x5954 interprets +$17's low six bits as the number of four-byte pieces; +$15 is the piece-list offset. A zero piece count returns immediately. [Descriptor selection and emitter](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10027).

| Actor +$17 high bits | CPU data bank chosen by the emitter |
| --- | --- |
| Bit 7 clear | $E6 |
| Bit 7 set, bit 6 clear | $E7 |
| Bits 7 and 6 set | $E5 |

The documented table survey observed high-bit forms 0x00, 0x80 and 0xC0. The instruction path also sends a hypothetical 0x40 form to $E6; that does not prove such a descriptor occurs. The corresponding headerless banks are 0x26, 0x27 and 0x25. These bank choices are not GBA pointers. [Scene-table survey](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/SCENE_TABLES.md).

## [21022] Four-byte piece fields

The ordinary emitter reads this record before advancing four bytes:

| Piece byte | Consumer behavior |
| --- | --- |
| +0 | Signed Y displacement, added to the actor's screen anchor |
| +1 | Signed X displacement, with a separate horizontal-mirror path |
| +2 | Tile low byte, added to actor +$1A |
| +3 | Upper two bits contribute display attributes; bit 1 participates in sprite-size packing |

Actor attributes combine `(+1B OR +1F) XOR +1E XOR WRAM_B7`. Piece +3's upper two bits are XORed with that result. The routine emits X, Y, tile and attribute bytes through WMDATA, the SNES WRAM data port. Its ordinary Y clipping accepts `((anchor_y + signed_y + 15) & 0x0FFF) < 0x00EF`; a rejected piece restores the piece budget. [loc_0059AF through loc_005A97](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10087).

This is a partial field map. It does not decode every bit, palette relationship or alternate path selected by actor +$19 bit 7. A simplified X formula would also omit the routine's mirroring, width and processor-carry behavior.

## [21023] Visibility uses a 12-bit coordinate period

Original routine file 0x61F2, CPU $C0:61F2, returns immediately when actor +$00 is zero. Otherwise it clears that byte's bit 7. Unless +$19 bit 6 selects fixed-screen coordinates, it checks each axis with:

```text
((actor_coordinate - camera_coordinate + 0x40) & 0x0FFF) < 0x180
X: actor +0x06, camera WRAM 0x0E53
Y: actor +0x09, camera WRAM 0x0E55
```

Passing both checks sets +$00 bit 7. The fixed-screen branch compares the raw 16-bit coordinate plus 0x40 against 0x180, without camera subtraction or the 12-bit mask. [code_0061F2](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L11423).

The ordinary coordinate period is 4096 pixels, consistent with the [field-map resolver](../maps/index.md#20905). This differs from Breath of Fire I's selected 13-bit visibility test. Neither visibility formula defines collision or every object's lifetime.

## [21024] Object queues are different from OAM pieces

The original queue routines admit only actors whose +$00 visible bit is set. They maintain three bounded queues:

| Entry | Count bound | Actor-address queue | Companion sort-key storage |
| --- | --- | --- | --- |
| File 0x616C | 0x10 = 16 | WRAM $0320 | None in this routine |
| File 0x618B | 0x16 = 22 | WRAM $036C | WRAM $0340 |
| File 0x61B3 | 0x08 = 8 | WRAM $03A8 | WRAM $0398 |

The latter two read actor +$0B as a sort key. Actor flags select among queues; the +$00 bit 1 and bit 4 tests are not named NPC categories here. These are queue capacities, not a global maximum of 46 game objects. [code_00616C through code_0061E1](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L11342).

The sprite builder separately starts its piece budget at 0x80 and stages low OAM data at WRAM $0100. One queued actor may emit several pieces. Budget-decrement and early-return paths must be considered before deriving an exact displayed-piece count. [code_00580A](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L9830).

## [21025] Two animation-timer consumers

Original code_006266 initializes actor cursor +$12, timer +$14 and selector +$18 through bank10H.data_10B000, whose base is file 0x10B000, CPU $D0:B000. loc_006282 derives a descriptor byte offset using the low byte of `((value & 0xFE) / 2) + actor_18`, then adds that actor's index-table value. This is not a claim that every selector is a simple frame number. [code_006266 and loc_006282](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L11491).

The next two entries have different stopping and branching behavior:

| Entry | Behavior after the timer expires |
| --- | --- |
| File 0x62C0 | Decrements +$14 without an initial zero guard. Reads a control byte at old cursor+2. Zero returns; a positive byte becomes the new timer. A negative byte is sign-extended and added to the **old cursor**, then the target byte and following selector are loaded. |
| File 0x62EA | Returns immediately if the timer is already zero. After decrementing to zero, reads old cursor+2. Positive control uses the shared update path; negative control returns A=0 rather than following the signed branch. |

The shared update stores the chosen cursor, loads the following byte into +$18 and refreshes the descriptor. The signed branch is relative to the previous cursor, not the cursor+2 position where its control byte was found. Its target is read once; the shown path is not a recursive branch resolver. [code_0062C0, code_0062EA and loc_0062DE](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L11538).

Without all callers and control streams, terms such as universal loop opcode, frame rate and animation end would overstate what these entries establish.

## [21026] Existing observation and debug references

rages4calm's later port observes per-object emission at CPU $C0:5954 and completion at $C0:5862. It matches a closed staging build against recorded OAM before assigning pieces to owners. Its optional motion interpolation and build history are host features, separate from the timer routines above. [bof2_motion.c](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_motion.c#L62).

A VG Resource post by **Barack Obama** (forum handle) reports USA SNES OBJ Test controls: ID NO selects sprites, SEQ NO selects animation and PAT NO steps through it. The post credits Random Talking Bush's bsnes-rawpalettes viewer. These are reported observations; linked assets and binaries were not retrieved. [Original discussion, 26 March 2025](https://archive.vg-resource.com/printthread.php?tid=43428).

This is viewing and extraction research, not a map editor. Debug output can have different palette or display conditions from ordinary play.

## [21027] Open questions

Complete animation call chains, all alternate emitters, compression and tile-bank loading, every piece attribute, debug-menu coverage and regional relocation remain open. A sprite index or a viewer's sequence number does not establish an event-script opcode. Original art and source implementations retain their own rights; these notes provide original descriptions of the cited behavior.

[Portraits and GBA resources](index.md) | [Maps](../maps/index.md) | [Events](../scripting/native-events.md) | [Combat](../combat/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)
