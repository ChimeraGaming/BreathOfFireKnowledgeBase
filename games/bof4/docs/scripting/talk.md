# [42020] NPC Talk and Shop Dispatch

plaught-armor's US `SLUS_013.24` field research at `8906ac0` follows ordinary messages, event messages and merchant types through different consumers. A spawn record's fields can acquire different meanings after initialization or script commands.

## [42021] From spawn data to a live slot

The [spawn reference](index.md#42002) describes thirteen-byte NPC records. The documented initializer `0x801E0598` copies their fields into a [live NPC slot](../graphics/sprites.md#41021), retaining no pointer to the original record. Selected live fields include u16 message ID at `+192`, shared byte at `+186`, and script pointer at `+176` (`+0xB0`). These offsets are decimal unless written with `0x`.

For an ordinary scripted NPC, spawn byte 12 supplies an index into the map overlay's script table, and initialization resolves its pointer. The script interpreter at field-overlay `0x801DC798` later consumes that pointer. These are map-overlay scripts, distinct from native callbacks and from the spawn-list control language. [NPC initialization and Scripts][field].

## [42022] Message and event paths

The talk handler at `0x801DAC08` works on the faced NPC, identified through pointer `0x801E3494`. Its documented ordinary-message path requires slot `+194` bit 3 clear and message ID other than `0xFFFF`.

Message bit 15 selects the event path at `0x801DAAC0`. Without that bit, `SHOW_MESSAGE` at `0x8014C090` looks up text through `MESSAGE_TEXT` at `0x8014C0DC` and changes field state `0x80114870` to 2. The notes locate message state at `0x8011DE2C`, including the ID at `+8` and text pointers at `+12/+16`. [Talking path][field]; [bank and text consumers](../file-formats/text.md#40741).

The initializer also describes slot `+196` bit 0 as talk-enabled when its conditions hold. Bit 1 has a different role: the documented random-walk path can hold the NPC still through it. A movement kind of zero alone is not enough to establish that an NPC never wanders. [Spawn initialization and random-walk conditions][field].

## [42023] Merchant types and shared index

The talk handler first checks special slot types under its documented global guard, byte `0x8011A8FC + 6 != 255`:

| Slot type at `+1` | Use of slot `+186` | Field state / resulting game mode |
| --- | --- | --- |
| 5 | Shop index | 6 / 7 |
| 21 | Manillo trade index | 9 / 10, MSHOP overlay `0x13` |
| 6 | Inn index | 7 / 8 |

The inn helper `0x801DAE4C` uses its index with the price table at `0x801A1080`. The shop paths write the selected index to `0x8011A909`; the GAME overlay's field-state dispatch is documented at `0x8018E068`. These are selected dispatch relationships, not complete shop inventories or every eligibility condition. [Merchant checks and mode changes][field].

For ordinary NPCs, the same `+186` begins as a script index; several script operations later use it as a step counter. Its meaning depends on type and execution state. An extractor should not label every value at that offset as a permanent shop ID. [Shared-field uses][field].

## [42024] Scripted type changes

The documented four-byte opcode form `A0 TT SS II`, handled at `0x801DF77C`, sets slot type `+1` to TT, state `+4` to SS and the shared byte `+186` to II. A script can therefore convert an existing NPC to a merchant type rather than requiring every shop to be fixed by its initial spawn record.

The remaining event-message interpreter, full shop stock consumers, inn price calculations, persistence and regional equivalents still need their complete original callers. No NPC script or shop was executed here. [Opcode and source locators][field].

[Events and scripting](index.md) | [Field actors and sprite banks](../graphics/sprites.md) | [Master index](../master-index.md)

[field]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md
