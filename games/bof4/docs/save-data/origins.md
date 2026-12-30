# [41920] Save Origins and the Game Builder

This follow-up compares plaught-armor's USA PlayStation source with the existing complete-save readers. It narrows the [offset disagreement](index.md#41906) without claiming to explain every export format. No save, executable or port was run.

## [41921] A game-side entry point

The port's `save.odin` identifies `SAVE_BUILD` at RAM `0x801ACB44`, in the SAVE overlay loaded at `0x801AA000`. The save buffer is `0x801AF438`, the complete output length `0x1880`, and the saved game-region base `0x8011A94C` with length `0x1650`.

Its `build_save` routine temporarily installs that overlay and calls the original builder. It then takes the completed buffer, supplies an icon, recalculates the XOR byte and restores the saved host machine state. Those icon and restoration steps are port-side work. The routine's comments identify a `0x180`-byte card header followed by the game region. [Pinned source, constants and `build_save`](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/save.odin).

This is stronger evidence for the documented complete-save origin than a stand-alone editor field table: it identifies the routine used to construct the image. It remains inspected upstream source, not an independently observed serialization trace.

## [41922] Consistent coordinates

For the region described above, the source's proposed correspondence is:

```text
complete_save_offset = 0x180 + (runtime_address - 0x8011A94C)
```

Use it only for fields established as members of that copied region.

| Named runtime field | RAM address | Corresponding complete-save offset |
| --- | --- | --- |
| First character record | `0x8011A94C` | `0x180` |
| Zenny | `0x8011AD80` | `0x5B4` |
| Party membership bytes | `0x8011AD84` | `0x5B8` |
| Resume-position region | `0x8011B7C0` | `0xFF4` |
| Per-area progress words | `0x8011B7D0` | `0x1004` |

The RAM names come from the [address map](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/address-map.md) and [tracker constants](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/tracker.odin). The first-record and currency results agree with the independent readers in [Save Data](index.md#41902). Other rows are explicit source-derived arithmetic, not newly measured file contents.

The current field map variable at `0x8011C944` is a different live location; it is not the saved resume-position record merely because both concern a map.

## [41923] What remains unresolved

Red Herring's [Field Party Data note](https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Field%20Party%20Data.md) states save `+0x106` beside RAM `0x8011A94C`. The game-builder source and complete-file readers support `+0x180` for their named format. They do not identify a wrapper or alternate origin that turns `0x106` into that value.

The note is retained as a disagreement, rather than silently corrected or explained by an invented header. Checking its original input/export convention, history or a version-identified serialization trace would resolve the remaining question. The formula above is not permission to apply runtime addresses to whole cards, emulator states or arbitrary PC storefront files.

[Save Data](index.md) | [Save operation boundaries](operations.md) | [Card allocation](cards.md) | [Story flags](../scripting/index.md#42001) | [Master index](../master-index.md)
