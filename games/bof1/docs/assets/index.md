# [11000] Graphics and Assets

The references below cover selected USA SNES sprite and tile-patch consumers, plus a separate USA GBA portrait reader. Addresses describe the cited input and source pin. Source inspection is not a reproduced game test.

Contents: [sprite ownership](#11001), [visibility](#11002), [tile-patch records](#11003), [moving patches](#11004), [GBA portraits](#11005), [boundaries](#11006).

## [11001] Objects and sprite pieces

rages4calm's motion source identifies the original sprite builder at CPU $84:EFBA, object-list routine $84:F05A and per-object emitter $84:F23E. At that emitter, X identifies an object and Y names the start of its pieces in WRAM staging at `$0180 + 4 * slot`. An object can therefore own several four-byte display pieces. Changing a walk-cycle tile or facing direction does not by itself identify a different object. [Original entry contracts described in bof_motion.c](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_motion.c#L14).

The observer reads object coordinates at +$06 and +$09, subtracting camera words $0CC6 and $0CC9. Its MatchOam routine accepts a recorded build only when the staged piece bytes match the displayed OAM, the hardware's sprite attribute memory. It then assigns the pieces between one object's start address and the next object's start address to that owner. HUD pieces without an observed owner remain separate. [AnchorX, AnchorY, MatchOam and BofMotionSlotAnchors](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_motion.c#L103).

That matching history and the optional interpolation belong to the native port. They are not an original animation-file format, an original eight-frame buffer or proof of a fixed number of NPCs.

## [11002] Original visibility checks

The same author's widescreen research identifies a native test at CPU $80:C6DA/$80:C6EE. For both axes, the ordinary path accepts:

```text
((object_coordinate - camera_coordinate + 0x40) & 0x1FFF) < 0x180
```

The mask gives this test an 8192-pixel period. Around an ordinary camera origin, its 384-pixel window spans -64 through 319. A second path at $80:C71E omits the Y mask. A separate right-edge path beginning at $82:A2E8 hides a nonnegative relative X at 0x140 or above. These are particular visibility paths, not global collision or world-size rules. [Cull, BofWsCull2 and BofWsCullRight](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_widescreen.c#L902).

The port optionally widens the horizontal window for its extra display area and retains the vertical test. That modified window must remain separate from the original constants.

## [11003] Dynamic tile-patch work records

Doors, bridges and some changing scenery can overlay the base map. The existing reader identifies four live work slots at WRAM $1500, $1520, $1540 and $1560. Each slot occupies 0x20 bytes; byte +$00 marks it live. Original routine $8B:F357 creates slots from bank-$A9 descriptors, and $8B:F438 updates their on-screen graphics. [Tile-patch research and Patch](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_widescreen.c#L633).

| Slot field | Meaning used by the inspected reader |
| --- | --- |
| +$01, u16 | Per-tick handler, selected through CPU $81:FEAD |
| +$03, byte | Current frame-list byte offset, described as frame index times two |
| +$05 and +$08, u16 | World X/Y used for clipping |
| +$07, bit 7 | Column-major traversal |
| +$0A, bit 7 | BG2 selection |
| +$0D, bit 7 and low seven bits | Periodic-column flag and period in the column-major path |
| +$0E, u16 | Index into the trigger-mask table at CPU $81:9ACE |
| +$10, u16 | Frame-list address within bank $A9 |
| +$12, u16 | Destination tilemap address |
| +$14 and +$16, bytes | Column-major: columns and bytes per column; row-major: bytes per row and rows |

The u16 values above follow the reader's little-endian W/Rd16 accesses. This is a runtime work layout, not a claim that the original ROM descriptor has the same field offsets. Fields omitted here remain undescribed.

## [11004] Why patch destinations and triggers matter

The original drawing paths are identified as $8B:F5BF for columns and $8B:F6B2 for rows. The reader uses slot +$12 to locate the actual tilemap destination. The clipping coordinates alone are insufficient: handler $F4B8 grows a bridge leftward by decrementing +$12 and increasing its width, while $F4A0 reverses those changes. The X clipping word can remain unchanged. [Destination handling](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_widescreen.c#L659).

Handlers $F56C and $F5A7 wait for a bit in WRAM $0CB0 or $0DE6. PatchShown obtains the mask through CPU `$81:9ACE + slot_word_0E`; a live waiting slot must not automatically replace the underlying map. In the periodic column path, +$0D's low seven bits specify a repeat width. Columns beyond that width restart from the frame list's first frame, rather than reading indefinitely past the current frame. [PatchShown and periodic columns](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_widescreen.c#L646).

These are useful distinctions when comparing a static [map sheet](../maps/index.md#10901) with a live room. They do not establish every trigger's story meaning or every animated tile format.

## [11005] USA GBA portrait and panel graphics

The optional GBA-art reader targets a 4 MiB USA ABFE image, checked by size, game code, declared digest and literal-pool values. Its author credits Normmatt's GBA disassembly as a research reference. Normmatt's own target is European En/Fr/De; the USA offsets below belong to this separate reader. [Input checks and attribution](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gbaui.c#L5).

| Bare USA GBA offset | Reader interpretation |
| --- | --- |
| 0x2D4CE4 | 64 panel tiles, 32 bytes per 8 by 8 tile |
| 0x2D4CC4 | Panel palette |
| 0x240268 | Small portraits, 16 by 32 pixels |
| 0x241268 | Large portraits, 32 by 32 pixels |
| 0x1505A8 | Portrait palettes, 32 bytes per reader ID |

The reader accepts 12 portrait IDs. Small faces are interleaved by tile row, not stored as 12 consecutive complete pictures. For tile row r, tile column c and local pixel p, its byte address is:

```text
0x240268 + r*0x400 + id*64 + c*32 + floor(p/2)
r = 0..3; c = 0..1; p = 0..63
```

An even pixel uses the low nibble; an odd pixel uses the high nibble. Each palette contains 16 little-endian words, masked with 0x7FFF. The large-face sheet is eight faces wide: tile (tx,ty) for a face uses tile index `((floor(id/8)*4 + ty)*32 + (id%8)*4 + tx)`. [load_rom and tile4](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gbaui.c#L172).

These are source-defined read relationships. No image was decoded here. The port's optional import and color correction do not describe original SNES art or an original palette-correction formula.

## [11006] Remaining graphics questions

Complete sprite asset banks, every animation selector and timing consumer, graphics compression variants, palette ownership and regional relocation still need their own evidence. A map viewer, an OAM viewer and an asset replacement option answer different questions. None establishes map editing.

[Official artwork](artwork.md) | [File formats](../file-formats/index.md) | [Engine](../engine/index.md) | [Maps](../maps/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)
