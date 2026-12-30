# [10820] GBA State and Object Consumers

Selected USA GBA `ABFE` functions in Adeelshah001 and contributors' decompilation at `34333fb2dc858e72d24485332b3a09f304692bfa`. Addresses below are GBA memory addresses; object offsets are relative to the argument. They are not SNES fields or cartridge-file offsets.

Contents: [state gate](#10821), [position query](#10822), [initializers](#10823), [countdown](#10824), [RAM setter](#10825), [source differences](#10826), [limits](#10827).

## [10821] A gated state-byte increment

`sub_08007B1C` first checks byte `D_030023DC`. Value 1 skips its body. Otherwise it calls `sub_0800312C(0x10, 4)` and increments byte `D_03004830[0x2B]`. The increment is an eight-bit store, not a sixteen-bit script cursor. The surrounding state byte's full meaning and the frequency of calls remain unknown. [Named function](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_08007B1C.c).

The separately named `sub_0800312C` clears `D_030023DC`, sets `D_03001694` bit 0, obtains a result from `sub_080003D8` and passes it with the second argument to `sub_08058728`. That is the inspected call chain; it does not identify a dialogue command or a battle transition. [Helper](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_0800312C.c).

`0x03004830` is in **IWRAM**, despite an EWRAM label in the [shared header](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/include/common.h). The GBA's internal RAM begins at `0x03000000`; external RAM begins at `0x02000000`. [gbadoc memory layout](https://gbadev.net/gbadoc/memory.html).

## [10822] Position adjustment precedes a field query

The three named functions show this sequence:

| Consumer | Selected operation |
| --- | --- |
| `sub_080327A4` | Read two u16 values at object +2 and +6; pass both by reference to `sub_0803238C` |
| `sub_0803238C` | Select one of four u16 offset pairs at `D_080A63A8` using byte `D_03002AB0[0x61]`; add the pair to the supplied values |
| `sub_08031940` | Pass the adjusted pair to `sub_08038AB4`, then pass its u16 output with the original argument to `sub_0802E788` |

The adjustment writes the resulting u16 values to globals `D_03004120` and `D_03004100`. Conversion back to u16 retains the low sixteen bits of each sum. The selected source does not bound the four-pair index itself. These operations establish a position-dependent query chain, not the query's collision meaning or its coordinate units. [Position reader](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_080327A4.c), [offset consumer](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_0803238C.c), [query caller](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_08031940.c).

The body of `sub_08038AB4` was not located among the inspected files, and the pinned tree has no separately named file for it. Its header annotation alone does not establish a tile size, layer order, passability bit or packed-map format. Compare the separately scoped [existing map readers](../maps/index.md#10906).

## [10823] Initializers install different callbacks

These are selected writes in the named functions, with helper calls retained in order:

| Function | Observed sequence |
| --- | --- |
| `sub_08048358` | Store callback `sub_08048620` at +0x64; store u16 `0x021E` at +0x2A; call `sub_08048284(object, 0, 8, 1)`; clear bit 5 and set bit 4 of byte +0x41 |
| `sub_080483D4` | Call `sub_080482D8`; install `sub_0804AC0C`; store u16 `0x00EA` at +0x2A; call `sub_08048284(object, 8, 0, 1)` and `sub_08037FC4(object, 0)` |

The latter function then tests byte +0x3B. If nonzero, it stores `0x10` at byte +0x54 and replaces the callback with `sub_0804AB80`. Finally, global u16 `D_030023E0+0xA4 == 0x0088` causes object u16 +0x1C to become `0x01D0`. No scene, character or animation name is assigned to those constants here. [First initializer](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_08048358.c), [second initializer](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_080483D4.c).

The first initializer's final byte operation is `(old & 0xCF) | 0x10`, applied **after** its helper call. Other bits of the byte at that point survive. A callback stored in an object is not itself an event opcode or a save-file pointer.

## [10824] A two-stage byte countdown

`sub_0804AB80` calls `sub_08037C98(object, 0)` before decrementing byte +0x54. If that byte remains nonzero, it calls `sub_0803A974`. On reaching zero, it decrements byte +0x3B:

| Result of the second decrement | Following operations |
| --- | --- |
| Zero | Replace the +0x64 callback with `sub_0804AC30` |
| Nonzero | Reload +0x54 with `0x10`; call `sub_080379D4(0x25)` and `sub_08037FC4(object, 0)` |

This supplies a consumer for the initializer's +0x54 value and +0x3B condition. It counts calls through this path; a call is not proven to equal a displayed frame. The called helpers and outer scheduler must be traced before assigning duration or object identity. [Named countdown function](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_0804AB80.c).

## [10825] Three word stores are RAM state

`sub_0807F5CC` receives three s16 arguments and stores their sixteen-bit patterns into the RAM block at `0x0202DBD0`:

| Argument | Relative offset | EWRAM address |
| --- | --- | --- |
| First | +0x290 | `0x0202DE60` |
| Second | +0x16 | `0x0202DBE6` |
| Third | +0x1A | `0x0202DBEA` |

It then sets byte `D_03004584` to 1 and calls `sub_08002BBC` with byte `D_03004F50[0x5B]`. This establishes widths, destination addresses and ordering. It does not establish whether the arguments are scene IDs, coordinates or persistent save fields. A RAM offset becomes a file-format claim only after its serializer is identified. [Named setter](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_0807F5CC.c), [save-format scope](../save-data/index.md).

## [10826] Check the named function, not every neighbor

The [README](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/README.md) distinguishes matching `src/` functions from attempts in `best/`. A file can nevertheless contain neighboring definitions. The helper `sub_080482EC` appears beside `sub_0804833C`, but its own named file is in [best](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/best/sub_080482EC.c). The bundled 13-record loop therefore does not establish a matching retail pool limit.

There is also a concrete difference between duplicate helper definitions. The separately named [sub_08048284](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_08048284.c) copies nine u16 entries from `D_080A6660` and indexes them with `arg1 >> 1`. The definition bundled inside [sub_0804833C.c](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_0804833C.c) instead indexes with `arg1`. Neither variant supplies its own bounds check. These definitions cannot be silently combined into one verified program. The separately named target is the narrower source for its documented operation; its matching claim was not rebuilt here.

## [10827] Remaining GBA questions

Open points include the queried map data, coordinate scale, complete dispatch tables, valid selectors, field producers, callback scheduling, save serialization and regional equivalents. The USA target must remain separate from Normmatt's En/Fr/De work. This page summarizes existing source without retrieving a cartridge image or running the game.

[Engine index](index.md) | [Maps](../maps/index.md) | [GBA technical scope](../technical/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
