# [30921] Collision, Height and Camera

USA PlayStation `SLUS-00422`, reconstruction commit `b88c9bbf`. Names and recovered behavior are credited to raulcorreia7 and contributors. These are source observations, not retail movement tests.

## [30922] Contents

[Layers](#30923) | [Cell classes](#30924) | [Height](#30925) | [Step tests](#30926) | [Hooks](#30927) | [Reach](#30928) | [Camera](#30929) | [Projection](#30930) | [Controls](#30931) | [Gaps](#30932)

## [30923] Separate map readers

| Reader | Input and result |
| --- | --- |
| `Area_CellGetCode`, executable `0x80166CB0` | Bundle byte at `x + width*y`; high nibble selects behavior class |
| `Area_GetWidth`, GAME overlay `0x801C6FD4` | Separate packed grid; four-bit clearance class despite its recovered name |
| `Area_HeightSample`, executable `0x8015477C` | Signed corners and optional offset bytes; ground sample |
| `Area_HeightGet`, executable `0x80154ABC` | Height or direction-dependent step difference; scratch byte 0 identifies which |

The packed-grid reader explicitly returns zero outside its dimensions. The byte-grid reader uses `GridReadU8`, which is direct indexing in matching builds and gains bounds checks in portable builds. Their edge behavior differs. [Byte reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_cell_get_code.c), [packed reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_width.c), [bounds configuration](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/bounds.h).

## [30924] Cell classes are one movement test

`Area_CellIsBlocked` masks the byte with `0xF0`:

| High nibble | Recovered class | Return |
| --- | --- | --- |
| `10,20,30,40,50,A0,B0,F0` | Solid, split layer, counter, blocked terrain, examine, exit, ladder, prop | 1 |
| `00,60,C0` | Open, walkable terrain, threshold | 0 |
| `70,80` and defaults | Ledge, hazard, other | 0 |

Zero does not establish unrestricted movement. Height, reach, occupancy and script hooks have separate readers; an exit or ladder returning 1 can use a specialized path. [Declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/area.h), [blocked-cell switch](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/collision/area_cell_blocked.c).

`Party_GetWalkType` selects single- or wide-footprint logic from the actor's scene flag. It probes several cells and can change facing. Coloring one byte grid cannot reproduce that decision. [Party classifier](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/party/party_script_walk.c).

## [30925] Half-cell height sampling

Inputs are 16.16 x/y positions. The sampler clears the low 15 fractional bits, retaining integer and half-cell positions. Corner and offset bytes are signed.

| Position | Calculation |
| --- | --- |
| Neither axis at half cell | Opposite corner pair 1 and 2, with offset added to each; sum multiplied by 16 |
| One axis at half cell | Corners from two neighboring cells; larger of two pair sums multiplied by 16 |
| Both axes at half cell | Corners meeting across four cells; largest multiplied by 32 |

This is not bilinear interpolation. Initial out-of-map checks return zero. Neighbor-edge guards are separate: `Port_GuardHeightSampleEdge` and `Port_GuardHeightGetEdge` are no-ops under `MATCHING=1`. [Sampler](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/collision/area_height_sample.c), [portable guards](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/port.h).

`Area_HeightEnableOffset` latches bit 0 of the active mode's state, or the indicator parameter. `Area_HeightRead` and `Area_HeightReadStep` enable that offset for a read and clear it afterward. Identical corners can therefore produce different samples according to state; this does not name a universal floor for each value.

## [30926] Step difference versus absolute height

At a discontinuity, `Area_HeightGet` sets scratch byte 0 and returns a direction-dependent absolute difference. Otherwise it clears the byte and returns ground height.

`Area_IsStepTooHigh` samples the midpoint between supplied cells. A set scratch flag and difference above `0x40` block its test. Selected party/actor cases use the equivalent signed `>= 0x41`. [Midpoint reader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_is_step_too_high.c), [party probe](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/party/party_walk_probe.c).

The exit-related actor case separately tests a non-discontinuity sample against current z, branching at absolute difference `>= 0x81`. These are different tests in internal units. [Actor step](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_walk_step.c).

## [30927] Scenario and area hooks

`Actor_StepWalk` calls `Area_IsStepBlocked`, which calls scenario `step_test`. Zero falls back to `Area_RunCellHook`, including return-point logic and selected area-specific functions. The actor caller bypasses that test during `GAME_REQUEST_SCENE_CAMERA`. [Caller](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_walk_step.c), [wrapper](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/collision/area_step_blocked.c), [area switch](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_run_cell_hook.c).

`Area_TestStepHooks` is separate: scenario `cell_test`, then `Scene_RunReturnPointHook` when zero. [Callback comparison](../scripting/opcodes.md#32037).

## [30928] Reach and connection tests

`Area_IsWithinReach` returns **0 inside**, **1 outside** its axis-aligned box. Each absolute axis difference must be strictly less than `(reach + other_reach + 2) * 0x8000`; equality is outside.

`Area_CanStepBetween` instead returns 1 for an accepted connection and reads the packed grid. Horizontal, vertical and diagonal cases have different class tests. `Area_CanWalkBetween` tries a greedy axis walk in both endpoint directions; it is not a general shortest-path solver. [Reach readers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/collision/area_reach.c).

## [30929] Camera and terrain-cache updates

The field frame runs scroll control, party/actor interactions, `Camera_Update`, projected actors and drawing in that order. Scenario frames add scenario work; loading frames omit the full party/interactions sequence. [Frame callers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_frame.c).

`Camera_Update` adjusts tile remainders and refills edges at signed remainder `>= 0x200` or `< -0x1FF`, then reindexes cells. Angle changes request three refreshes; movement usually requests two. These are update counters, not a frame-rate declaration. Desert of Death's map has a separate camera path. [Camera update](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/camera/camera_update.c).

## [30930] Live projection

`Camera_SetMatrix` rotates the halved camera position, adds x/y/z offsets, then adds `0x1194` to translated z. `Camera_ProjectPoint` converts x/y with `(position >> 9) - 0x4000`, converts integer z with sign reversal and division by two, then calls `RotTransPers`. [Projection](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/camera/camera_matrix.c), [origin constant](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/area.h).

The [GTE reference](https://psx-spx.consoledev.net/geometrytransformationenginegte/) describes perspective transformation and separate matrix/translation registers. A fixed isometric preview does not reproduce this entire camera path. The translation constant alone does not establish a field of view.

`Camera_SetEncounter` separately averages active enemy and party-placement ground samples, quantizes the average to a multiple of 32, and combines encounter offsets with rotation. [Encounter camera](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/camera/camera_set_encounter.c).

## [30931] Manual look and scripted pans

Manual look reads logical `FIELD_INPUT_VIEW`. Direction inputs change x/z angles by 22 subject to pre-step comparisons. Releasing view begins a return to rest; completion requires x `-682` and z `ANGLE_45`. This is bounded look-around. [Input/easing](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_clock.c), [look mode](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_camera_look.c), [step constant](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/sys/scene.h).

Scripted pans use an actor target, timer and fixed-point increments. Start sets scenario flag `0x20`; end snaps to the target, clears the flag and frees the actor. The zoom variant also changes camera z offset. No wall-clock duration or zero-timer guarantee is established. [Angle pan](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/camera/camera_pan_angle.c), [pan/zoom](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/camera/camera_pan_zoom.c).

## [30932] Evidence and gaps

Findings `MAPRT-001` through `MAPRT-008` preserve these relationships. No original maps, grids, saves or recordings were retrieved.

The imported [EU geometry notes](https://github.com/loopyd/bof3-decompilation/blob/cbb5611f2f95a3c7535cbe24763b7530f89e2704/docs/specs/bof3-eu/04-map-geometry.md) target `SLES_013.04`. Their addresses and experiments have not been transferred into these USA claims; the original bof3js provenance still needs checking.

[Initialization and live map changes](live-changes.md) add the geometry-screen setup, separate startup coordinate spaces and selected Freighter/Relay gate writes. They do not cover every moving prop.

Open work: every clearance value, all footprint modes, area overrides, remaining moving-prop collision, the Desert camera and comparisons across retail revisions.

[Map index](index.md) | [Area format](representation.md) | [Action callers](../scripting/opcodes.md) | [Master index](../master-index.md)
