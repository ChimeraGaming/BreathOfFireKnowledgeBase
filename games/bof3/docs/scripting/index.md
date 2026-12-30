# [32000] Events and Scripting

Several different structures are called scripts in Breath of Fire III. A sprite animation is not an actor's movement/interaction program, an area setup stream, a text record, or a MIPS overlay. The format and interpreter must be identified together. This chapter records source observations for USA PlayStation `SLUS-00422`, checked on 2026-12-30. No retail script was executed here.

The [event flags and persistence reference](flags.md) traces saved flag banks, reset behavior, conditional exits, treasure markers and specific scene consumers.

The [action opcode and caller reference](opcodes.md) follows stream owners, cursor changes, selected instruction lengths and compiled callbacks.

## [32001] Contents

- [32002 Representation map](#32002)
- [32003 Animation-bank directories](#32003)
- [32004 Animation steps](#32004)
- [32005 Scene/actor selection records](#32005)
- [32006 Actor action and route programs](#32006)
- [32007 Area setup and compiled scenarios](#32007)
- [32008 Text containers and controls](#32008)
- [32009 Inspection and remaining work](#32009)

## [32002] Representation map

| Representation | Established reader | Role |
| --- | --- | --- |
| Animation bank at `0x800D3800` | `Script_Begin`, `Script_Seek`, animation steppers | Selects frames/cells for area actors |
| Character section animation table | `Actor_SelectSprite`, then the same stepper | Selects a sprite's visual animation |
| Scene/actor definitions at `0x800E3800` | `Area_SceneSelectRecord` | Chooses page, palette information and animation-bank section |
| Actor action/route byte stream | `Script_Run`, `Script_OpsUpdateFlow` and opcode handlers | Movement, facing, waits, state changes and callbacks |
| Area setup stream | `Area_RunSetupRecords` and setup handlers | Creates/configures entities and branches on area tests |
| Scenario overlay | `Scene_LoadOverlay` and scenario callbacks | Compiled game code loaded for the current scenario |
| Text stream | Message/UI readers | Glyphs, substitutions, window state and choices |

The first two share an animation representation. Their selection mechanism differs from the action interpreter despite overlapping terminology in the reconstruction. Sources: [animation selection](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/actor_script.c), [action interpreter](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/script_run.c), [setup reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_setup_script.c).

## [32003] Animation-bank directories

An area's bank uses a self-sizing directory of little-endian `u32` section offsets. Word zero is the directory's byte length and also section zero's offset. Dividing it by four gives the number of section slots. Each section has its own little-endian `u16` record-offset table; its first halfword is both the table byte length and record zero's offset. Those offsets are relative to the section, while section offsets are relative to the bank.

`Script_Begin` first selects the actor's `script_section`, then `script_record`, and hands that record to `Script_Seek`. Repeated record offsets can share one record; an index and a unique record count are different quantities. [Recovered declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/area.h), [actual reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/actor_script.c), [inspected bank codec](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/script/mod.rs).

The Tools codec also identifies battle and magic-effect banks at `0x800F0800` and `0x800C3800`, and a specifically recognized dragon-effect bank at `0x8003B800`. That last destination is also used by character sprite containers. A load address alone cannot classify every payload; the caller and structure must agree.

## [32004] Animation steps

| Record portion | Stored representation |
| --- | --- |
| Header | Byte frame count, byte step count |
| Steps | Two bytes per step |
| Frame directory | Little-endian `u16` offsets relative to this directory |
| Frame body | Byte cell count, then five bytes per sprite cell |

`Script_Seek` reads the second header byte, positions the frame directory after the step pairs, and stages a step. The loop/once steppers interpret first bytes below `0x80` as delay/frame pairs; first bytes at least `0x80` redirect to the step index in the second byte. A stored delay of zero wraps the byte countdown, producing 256 stepper calls before expiry. The reverse stepper follows its own backward traversal and does not apply the same jump test. [Stepper source](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/actor_script.c).

The tools' `show` and `jump` names describe this two-byte stream. They are not a complete event-opcode set. The frame count and canonical frame layout are additionally checked by the inspected codec; the source reader does not use every stored header byte. No wall-clock duration is asserted here without establishing the caller's update rate. [Animation codec](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/animation.rs), [program interpretation](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/script/program.rs), [cell layout](../assets/index.md#31007).

## [32005] Scene/actor selection records

The bank at `0x800E3800` has a little-endian `u32` count followed by eight-byte records:

| Record offset | Type | Meaning established by its reader |
| --- | --- | --- |
| `0x00` | `u16` | ID used for lookup |
| `0x02` | `u16` | Palette selector field |
| `0x04` | `u8` | Texture page |
| `0x05` | `u8` | Texture V / sheet row |
| `0x06` | `u8` | Texture/palette mode |
| `0x07` | `u8` | Animation-bank section index |

`Area_SceneSelectRecord` searches by ID and copies these fields into the current actor. The final byte is a section index, not the record's ordinal. Its loop reads the count as a byte; the Tools codec consequently limits accepted tables to 255 rows. That codec limit reflects this reader's width, rather than changing the stored count field to `u8`. [Declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/area.h), [record reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_scene_record.c), [codec bounds](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/scene.rs).

## [32006] Actor action and route programs

`Script_Run` handles an action stream at a `ScriptState.cursor`, after processing flow/variable operations. The 12-byte [ScriptState declaration](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/sys/task.h) includes flags, a wait byte, loop count, script index, movement state, direction, callback index, steps, a signed message ID at `0x08`, and a `u16` cursor at `0x0A`.

The source groups action opcodes by high nibble: flow `0x00`, walking `0x10`-`0x4F`, route wait `0x50`, facing `0x60`, staging `0x80`, spawning `0x90`, variables `0xA0`, sound requests `0xB0`, appearance `0xC0`, waiting `0xD0`, control `0xE0`, and motion `0xF0`. A group assignment does not establish that every byte in that group has a defined operation. [Group definitions and dispatch](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/script.h), [dispatcher](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/script_run.c).

Selected directly inspected flow operations are:

| Opcode | Operand / effect |
| --- | --- |
| `0x01` | Two-byte jump operand; relative advance or label lookup according to its flag bits |
| `0x02` | Signed byte relative loop displacement, then byte repeat count |
| `0x03` | Byte index into the current area's compiled callback table |
| `0x04` | Value, variable selector, then/else two-byte targets |
| `0x0A` | Two-byte label record; skipped during execution |
| `0x0B` | Resets the cursor to zero |

**Action-stream two-byte operands read by `SCRIPT_ARG16` are big-endian.** This differs from the little-endian container and animation-bank offsets. The jump/label path uses flag `0x4000` and `Script_FindLabel`; that search advances through opcode-specific lengths, including operand-dependent lengths. Do not scan for byte `0x0A` without decoding record boundaries. [Opcode/operand definitions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/ops.h), [flow handler](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/script_ops_flow.c), [label reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/script_labels.c).

## [32007] Area setup and compiled scenarios

Area setup has another dispatch scheme. `Area_RunSetupRecord` uses the high nibble for entity variants, blockers, scroll routes, callbacks and staged actor creation. Records below `0xF0` advance through a length table. The control definitions include `0xF0` if, `0xF1` if-not, `0xF4` chained conditions, `0xFD` else, `0xFE` block end and `0xFF` stream end. These byte meanings belong to setup streams; they must not be substituted for action opcodes with the same numeric values. [Setup record dispatcher](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_run_setup_record.c), [control definitions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/map.h), [branch reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_setup_script.c).

Compiled scenario logic is separate again: `Scene_Start` resets scenario state, invokes `Scene_LoadOverlay`, waits for EMI readiness, then updates the scenario. The load selects `scenario_id + EMI_SLOT_SCENA`. This is an overlay code path rather than proof that every story event lives in one generic bytecode language. [Scenario loader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/scene/scene_start.c), [resident and overlay architecture](../engine/index.md).

## [32008] Text containers and controls

An area message table uses little-endian `u16` offsets. Its first offset is the directory byte length, giving `first_offset / 2` slots. Several slots can reference one record. Changing a record length can move later offsets while slot IDs must retain their meaning. A fixed-width name field has a different boundary and can be completely occupied without a terminator. [Text container research](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/data/text.md), [text editing explanation](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/guides/text.md).

Text has its own controls, including end/newline, color selection, variable expansion, page/wait, choices and box state. The field message interpreter and a simple glyph-string drawer use different subsets. Byte value `0xFF` is a message-font space, while setup `0xFF` ends that stream and action `0xFF` holds its cursor. A disassembler must know which reader owns the bytes. [Text control declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/text.h), [glyph rendering](../assets/index.md#31008).

## [32009] Inspection and remaining work

Existing Tools code decodes/encodes the animation bank, exposes animation steps as an editable program/text representation, and decodes scene selection records. Those capabilities do not amount to a complete action/setup/scenario editor. Some map-list opcode meanings and cell-code relationships remain unresolved in the pinned declarations. Unknown values require preserved bytes and their specific reader context, rather than an invented command name or a series-wide unsupported claim. [Map representation](../maps/representation.md), [existing tool comparison](../tools/comparison.md).

The [archive inspection references](../tools/archive-inspector.md) distinguish existing upstream tools from format descriptions. This knowledge base documents the interpreters and does not supply a script runtime or editor. No retail input was parsed for this chapter, and no Japanese, PAL or PSP opcode compatibility is established. Findings `SCRIPT-001` through `SCRIPT-004` record the inspected evidence in the [research register](../research/index.md#32502).

Source observations are credited to the decompilation contributors and existing Tools/wiki research. This page contains original summaries and no reused decoder code. Game data and third-party code keep their own rights. [Credits and license boundaries](../credits/index.md).

[Graphics and assets](../assets/index.md) | [Maps](../maps/index.md) | [Technical specifications](../technical/platforms.md) | [Master index](../master-index.md)
