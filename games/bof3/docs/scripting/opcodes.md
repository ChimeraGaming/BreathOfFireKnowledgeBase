# [32031] Action Opcodes and Source Callers

USA PlayStation `SLUS-00422`, reconstruction commit `b88c9bbf`. Recovered names and interpretations are credited to raulcorreia7 and contributors. This supplements the [script representations](index.md) and [flags](flags.md); no original script was executed.

## [32032] Contents

[Callers](#32033) | [Cursor rules](#32034) | [Instructions](#32035) | [Variable lengths](#32036) | [Scenario callbacks](#32037) | [Build boundaries](#32038) | [Gaps](#32039)

## [32033] Stream ownership and callers

`Script_Run` receives a state record and a byte pointer. Its caller selects the stream.

| Caller | Stream source | Scheduling |
| --- | --- | --- |
| `Actor_RunRoute` | `AreaLoad.scripts`, +`0x10`, indexed by actor script index | Actor timer, movement and route checks |
| `Actor_ScrollScriptStep` | `AreaLoad.camera_scripts`, +`0x1C` | Scroll actor state; decrement wait timer before reading |
| `Party_ScriptWalkRead` | Packed pointer in current field state | Countdown, then movement/message/fade substeps |

Sources: [route caller](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_wander.c), [scroll caller](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_move.c), [party caller](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/party/party_script_walk.c), [AreaLoad](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/map.h).

`Actor_RunInteractions` and `Area_StepPartyActors` select actor modes. They differ from `Actor_DispatchAll`, which dispatches staged scene objects by type. A staged object is not automatically an action-stream actor. [Interaction dispatcher](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/task/actor_run_interactions.c), [party dispatch](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_party_update.c), [scene-object dispatch](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/task/actor_dispatch_all.c).

## [32034] Cursor and yielding rules

`Script_Run` publishes its state as `g_ScriptState`, runs flow/variable/sound-request operations, then dispatches an action group. One call can consume several flow instructions.

The outer dispatcher increments the cursor after its action handler returns. A handler can subtract one to hold the effective cursor. Opcode `0B` resets to zero inside the flow loop; `FF` holds the current action. Neither is a universal file terminator. [Dispatcher](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/script_run.c), [flow loop](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/script_ops_flow.c), [motion wait](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/script_ops_motion.c).

The 65,536-iteration flow budget is inside `PORT(...)`. It is a portable safeguard, not an original script-length limit.

## [32035] Selected instruction consumers

Lengths include the opcode and outer cursor increment. Two-byte action operands are big-endian.

| Opcode | Nominal bytes | Source behavior |
| --- | --- | --- |
| `03` | 2 before callback changes | Call area's compiled callback, then continue flow |
| `85` | 1 | Scroll toward party; hold while target/movement conditions require |
| `C1` | 4 | Read three palette-fade adjustment bytes |
| `D4` | 8 | Three signed 16-bit angle targets and timer byte; zero timer assigns immediately |
| `D5` | 1 | For slot below 4, hold while its turn-ramp counters remain nonzero |
| `D9` | 1 | Hold during `GAME_REQUEST_MESSAGE` |
| `DA` | 1 | Hold while window effect is busy |
| `DE` | 2 before callback changes | Call area's compiled callback from the action/wait path |
| `DF` | 1 | Hold during `GAME_REQUEST_BATTLE` |
| `E2` | 3 | Write a word to `ScriptState.message_id`; recovered name SET_WAIT |
| `E5` | 1 | Clear script-active flag; restore actor mode from variable 0 |
| `E9` | 9 | Two signed bytes, two words and two more bytes; hold while movement dispatch is unfinished |
| `F4` | 4 | Set z velocity toward signed target; zero timer becomes 1; clear x/y velocity |
| `F6` | 2 | Store byte in `g_ScenarioState.step` |
| `FF` | 1 | Hold current instruction |

Sources: [constants/word reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/ops.h), [stage](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/script_ops_stage.c), [appearance](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/script_ops_appearance.c), [wait](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/script_ops_wait.c), [control](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/script_ops_control.c), [motion](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/script_ops_motion.c).

D4's declaration comment says position deltas, but its consumer writes angle/turn-ramp fields. E9's comment says seven operand bytes; its handler reads through operand 8. The table follows assignments rather than assuming the comments are exact.

## [32036] Boundaries are not always table lengths

`Script_FindLabel` special-cases `0E/0F` as four or five bytes according to the begin flag, and `F8` as two or five according to actor mode. A raw search for label byte `0A` is insufficient. [Label walker](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/script_labels.c).

The upstream [area-program analysis](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/docs/area-program.md) records a C1 disagreement: five bytes in the length table versus four consumed by the handler. The three operand reads and handler cursor advance were directly checked here; the upstream corpus parsing percentages were not rerun.

`Script_CallArea` calls a function pointer from `AreaLoad.area_scripts` at +`0x3C`, passing the area record. The published `g_ScriptState` lets callbacks modify the cursor. Shared examples include `Area_TurnAtCell` adding two on its fallback path and `Area_SkipScriptIfAdultRyu` conditionally adding three. Callback index and area therefore matter before asserting an instruction boundary. [Bridge](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/ops.h), [cell callbacks](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/shared/Area_CellScripts.inc.c), [conditional skip](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/shared/Area_SkipScriptIfAdultRyu.inc.c).

These definitions alone do not identify every callback-table binding or actual stream that reaches them.

## [32037] Compiled scenario callback paths

| Entry path | Behavior |
| --- | --- |
| `Game_ScenarioUpdate` | Active scenario update handler, then scene update |
| `Game_ScenarioDispatchRecord` | Message-id bit `0x4000` selects `Scene_DispatchObject`; otherwise scenario record handler; afterward callback index becomes `0xFF` |
| `Area_IsStepBlocked` | Scenario `step_test`; zero falls back to area-cell hook |
| `Area_TestStepHooks` | Scenario `cell_test`; zero falls back to return-point hook |
| `Game_ScenarioCall` | Null/negative optional call result falls back to `Game_CallArea`; nonnegative result becomes 1 |

Sources: [update/record dispatch](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_scenario_update.c), [step wrappers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/collision/area_step_blocked.c), [interaction call](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_scenario_call.c).

Zero therefore triggers fallback in the step wrappers, but counts as handled in `Game_ScenarioCall`. These are compiled callbacks, not map-bundle opcodes. [Movement hooks](../maps/runtime.md#30927).

## [32038] Build-dependent safeguards and value readers

Matching builds erase several apparently protective helpers: `ReturnIfNull`, `ReturnValueIfOob` and related macros become no-ops. The callback bridge's null checks and label walker's zero-length rejection are portable-only. Original behavior must not be described as safely rejecting all malformed streams. [Bounds](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/bounds.h), [portability](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/port.h), [bridge](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/ops/ops.h).

`Script_ReadValue` is also not a generic flag-test API. Event-flag selector 12 reads the bank's first little-endian word; the vital-item selector returns constant 1 as a value. Setup tests have separate readers and operands. [Value reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/script/script_read_value.c), [test context](flags.md#32025).

## [32039] Evidence and gaps

Findings `OPCODE-001` through `OPCODE-006` preserve these relationships. No cutscene, original stream or upstream corpus test was run.

Open work: every area's callback-index bindings/extra operands, all action values, setup-chain coverage, interaction timelines, malformed retail behavior, complete scenario call graphs and PAL/PSP equivalence. Imported [EU scripting notes](https://github.com/loopyd/bof3-decompilation/blob/cbb5611f2f95a3c7535cbe24763b7530f89e2704/docs/specs/bof3-eu/12-scripting-scena.md) remain another version's research, with original-project provenance unresolved.

[Scripting index](index.md) | [Flags](flags.md) | [Collision/camera](../maps/runtime.md) | [Master index](../master-index.md)
