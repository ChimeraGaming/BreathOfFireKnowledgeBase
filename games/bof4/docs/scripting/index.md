# [42000] Events and Scripting

Field story state, NPC spawn streams, object scripts and native map functions use distinct structures. This chapter follows plaught-armor's USA PlayStation research at `8906ac0`; it does not transfer III script opcodes to IV. The [talk and merchant reference](talk.md) follows live slot fields through message/event and shop dispatch.

## [42001] Saved story state

The tracker source identifies a region from RAM `0x8011B5C0` to `0x8011B898`, end exclusive, containing event arrays, per-area progress and global state. Its constants explicitly exclude resume-position bytes `0x8011B7C0..0x8011B7C7` from flag interpretation.

Per-area progress words are u32 values at `0x8011B7D0 + area*4`. The port's objective tracker reads selected bits; its objective text is newly written host UI, not original game dialogue. Sources: [story research](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/story-and-maps.md), [tracker constants and `OBJECTIVES`](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/tracker.odin).

| Game routine documented by the source | USA address |
| --- | --- |
| Set a bit in a supplied array | `0x801917D4` |
| Clear a bit | `0x801917FC` |
| Test a bit | `0x80191828` |
| Local-area set / clear / test | `0x80191848` / `0x80191884` / `0x801918C4` |

These code addresses require the appropriate game-mode overlay. The [save-origin reference](../save-data/origins.md#41922) explains the independently named buffer coordinates. A region that contains flags can also contain ordinary structured fields.

## [42002] Spawn streams

The map-overlay header points to per-section exits at byte `0x00`, a spawn stream at `0x10`, an object-script table at `0x20` and a native-function table at `0x24`. The documented spawn-list runner is FLD_MAIN `0x801DFDE8`.

Its byte classes distinguish ordinary records, conditional controls, a nested-block control and a terminator. Common NPC records are thirteen bytes. The source maps their fields as follows:

| Record byte | Meaning |
| --- | --- |
| `0x00` | Record type |
| `0x01..0x02` | Sprite ID; `0xFFFF` means none |
| `0x03`, `0x04` | Tile x and z |
| `0x06` | Animation |
| `0x07` | Movement kind |
| `0x0A..0x0B` | Message/event ID |
| `0x0C` | Object-script index |

The parser's record-length table is not a universal NPC structure: other spawn types have different lengths. Initializers copy selected values into live NPC records, which have a different stride. [Spawn-list research](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md).

## [42003] Object bytecode and native calls

A live object's script pointer is at object `+0xB0`. FLD_MAIN's interpreter at `0x801DC798` dispatches the script. The documented examples include:

| Opcode | Encoded length | Operation in the inspected path |
| --- | ---: | --- |
| `0x0D` | 3 | Show a u16 message ID |
| `0x0F` | 2 | Call an indexed native map function, passing the object |
| `0x5B` | 9 | Request map, section, arrival coordinates and facing |
| `0x89` | 2 | Request the world-map return path |

For `0x5B`, the map is u16 at `+1`, section at `+3`, signed x/z at `+4/+6`, and facing at `+8`. Coordinates use 256 units per cell. The source identifies its handler at `0x801DDFC0`, `AREA_SET` at `0x801CFE5C` and `MAP_REQUEST` at `0x801CF598`. [Script dispatch and examples](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md).

This is a selected opcode reference. The source's scans can mistake data for an opcode, so their counts do not constitute a verified complete script database. The boundary between bytecode and native map functions matters when interpreting an apparent event.

[Map exits](../maps/index.md#40904) | [Save origins](../save-data/origins.md) | [Master index](../master-index.md)
