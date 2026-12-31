# [30950] Map Initialization and Live Changes

The stored bundle is not the complete live map state. Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `397b8a3c3f9d6dcac46410890519a7ddf9d87af8` shows separate renderer initialization, conditional patches and moving-gate updates. These are source observations; no original map or game runtime was used.

## [30951] Startup coordinates belong to different spaces

`Area_InitMapRenderer` sets the geometry-screen parameter to 1000 and the geometry offset to the configured screen halves. It seeds the following values from the fixed-point scroll target: [Initialization][init].

```text
camera X = 0x7FFF - (target X >> 8)
camera Y = 0x8000 - (target Y >> 8)
tile origin X = (target X >> 16) - 24
tile origin Y = (target Y >> 16) + 3
```

The camera words and whole-cell tile origin therefore are not interchangeable coordinates. The geometry-screen parameter is also separate from the terrain's corner-height scale; it does not establish a field of view by itself. [Projection reference](runtime.md#30930), [initialization][init].

Fishing initializes camera height to zero; other paths sample the scroll target. A nonzero bundle `scroll` supplies the initial vertical remainder, otherwise the remainder is negative twice the sampled height. Initialization publishes the byte-code pointer from `byte_code_offset * 4`, then calls `Area_BundleApplyObjects`, `Area_BundleRunOpcodes` and `Area_CellIndex` in that order. Native viewport hooks and configured screen dimensions remain separate from these source constants. [Setup and call order][init].

## [30952] Conditional patches change different layers

`Area_ApplyCellPatches` reads a signed 16-bit condition request and a 16-bit body-word count. Each patch head supplies row, column, selector bits and a top-byte type. The condition reader selects the applicable value. These tags describe this map-patch consumer, not a general event-opcode table. [Header and consumer][patch], [type declarations][patch-types].

| Type | Observed write |
| --- | --- |
| 0 / tile | Changes a descriptor word, then falls through to the live-quad path |
| 1 / quad | Updates the selected current-buffer quad when its cell has a primitive slot |
| 2 / cell | Replaces the four corner bytes together and sets the camera refresh counter to 2 |
| Other values in this switch | Writes one byte to the cell-code grid from the selected half of the following word |

The tile path follows the cell's descriptor index. A descriptor can be shared by several cells, while the immediate quad update addresses the selected cell. A corner replacement, code write and texture-descriptor edit are therefore distinct operations. The count is in words, not a count of uniform-size patch entries. [Write destinations and advances][patch], [descriptor references](representation.md#30907).

The request reader also has camera-angle, scene-mode and script-state cases alongside saved scene-flag tests. A patch condition is not necessarily a persistent save flag. [Condition reader][condition].

## [30953] Freighter gates rewrite codes and height offsets

In area086, `Area_FreighterUpdateGateCells` writes code `0x21` across the selected span, except when the actor's integer z is `-0x200`, when it writes zero. Both axes stop before the span's end coordinates. It then samples each cell and writes one height-table byte: [Gate update][freighter].

```text
height-table byte = integer quotient of (-2 * actor integer z - sampled height) / 32
```

The destination is bundle base plus `height_offset * 4 + x + width * y`. The sampler's offset-enable state remains relevant; this expression does not prove every call samples an unmodified floor. Height bytes and the four corner bytes are separate layers. [Write and sample][freighter], [height reader][height].

Initialization and every movement callback call the updater. Movement advances the phase after sixteen callback visits, rather than establishing sixteen seconds or a universal frame rate. Here the actor's integer x selects a gate, its low x half stores a flag ID and its integer y selects a movement phase. Treating those fields as ordinary world x/y would misread this actor. [Gate callers and state][freighter-state], [coordinate halves][fixed].

## [30954] Relay gates use another update schedule

Area112's gate zero writes code `0x11`, or zero while its actor step is 2. Other gate indexes instead fill all four corner bytes from a flag-selected value. All indexes then rewrite the per-cell height offset using the same expression above. The source's `shade` name does not change the destination: this write reaches the corner-height record. [Relay cell writes][relay].

The updater runs during initialization and when opening or closing begins. The movement callback changes z each visit but calls the cell updater only when its timer reaches sixteen. That differs from area086's update on every movement visit. Both modules draw their gate separately from these map writes. [Relay callbacks][relay-state], [Freighter callbacks][freighter-state].

## [30955] Comparing a stored view with a live scene

RRPG's Japanese Antenna Tower walkthrough describes separate jack and moving-platform puzzles. This is useful player context, without establishing the USA module indexes, update calls or raw flags. [RRPG's original account][rrpg].

Studio documents corner/code/descriptor editing and map layers; PixelNavigator documents separate extracted geometry, sampled-camera rendering and collision-placement paths. Comparing either with a live scene also requires the gate or patch state and the affected layer. These source observations do not establish which dynamic changes each tool reproduces. [Studio's map row][studio], [ChimeraGaming's pipeline guide][pixel].

Still open: all patch callers and record variants, initial contents of omitted height tables, every moving object's state, cache refresh effects, original instruction-level comparisons and regional/PSP equivalents. Findings `MAPRT-009` through `MAPRT-012` retain the inspected scope.

[Map index](index.md) | [Area representation](representation.md) | [Height and camera](runtime.md) | [Tool comparison](../tools/comparison.md) | [Research register](../research/index.md#32502) | [Master index](../master-index.md)

[init]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/map/area_cell.c#L450-L522
[patch]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/map/area_cell_tiles.c#L1053-L1140
[patch-types]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/include/area/area.h#L572-L577
[condition]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/map/area_cell_tiles.c#L434-L474
[freighter]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/overlays/area/area086/13/area086_13.c#L57-L85
[freighter-state]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/overlays/area/area086/13/area086_13.c#L24-L55
[relay]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/overlays/area/area112/13/area112_13.c#L82-L126
[relay-state]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/overlays/area/area112/13/area112_13.c#L20-L80
[height]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/src/engine/area/collision/area_height_sample.c#L9-L56
[fixed]: https://github.com/raulcorreia7/bof3-decomp/blob/397b8a3c3f9d6dcac46410890519a7ddf9d87af8/include/common/fixed.h#L7-L24
[rrpg]: https://rrpg.jp/breath_of_fire_3/chart_6.html
[studio]: https://github.com/raulcorreia7/bof3-tools/blob/d088c8dddd80a59de06f6740ad85c26e0d7dbadb/docs/editor.md#L145
[pixel]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Documentation/Development/BreathOfFireMaps.md#L57-L80
