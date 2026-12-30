# [40940] Field Steps and Collision

plaught-armor's `8906ac0` notes and Odin replacements describe the USA `SLUS_013.24` field path. The addresses below identify that executable and FLD_MAIN overlay `0x0F`, loaded at `0x801CC800`. They are source observations, without an independent gameplay comparison.

Contents: [step dispatch](#40941), [cell lookup](#40942), [blocked edges](#40943), [ground](#40944), [diagonals](#40945), [port boundary](#40946).

## [40941] A step has several consumers

The field notes identify `STAND` (`0x801D10E0`), `CHOOSE_STEP` (`0x801D1298`) and `STEPPER` (`0x801D1B30`). Direction selection tries the held direction, then one eighth-turn clockwise, then one counterclockwise, using the `0,+1,-1` table at `0x801E315C`. It computes a neighbor, checks passability and tests exits before the following frames complete the step. Events and [random encounters](encounters.md) also depend on this path. [Movement notes][field].

`PASSABLE` at `0x801D60F8` receives from/to position records and flags. Its reader takes signed cell x/z from `+0x02`/`+0x0A` and layer bytes from `+0x0C`. Bit `0x80` of the u16 field flags at `0x801172AA` returns success before the normal checks. This bypass is distinct from an ordinary open tile. [`passable_native`][collision].

## [40942] Attribute lookup uses half tiles

`attr_lookup_native`, corresponding to `0x801537F0`, adds the u8 floor base at `0x8011C946` to the layer argument modulo 256. That descriptor selects the tile grid and attribute array. A `width` by `height` tile grid has `2*width` by `2*height` attribute cells, one byte each, row stride `2*width`.

The reader compares the low eight bits of x/z against those dimensions and returns `0x10` outside the grid. The matching attribute writer (`0x801538C4`) lacks these bounds checks in this source. A reader's off-grid result does not make an unchecked write safe. See [block and floor origins](index.md#40902). [`attr_lookup_native`, `attr_write_native`][collision].

## [40943] An open-looking cell can reject an edge

The following are selected tests, with `a` the starting attribute and `b` the destination:

| Test | Rejection |
| --- | --- |
| `PASSABLE` destination check | `b=0x11` or `0xF0..0xF2` |
| `edge_open`, original locator `0x801D5C74` | `b=0x10,0x12,0x13,0x30,0x50,0xA3,0xFF`, or high nibble `0x4` |
| Field flag `0x200` set | `b=0xA4` |
| Both attributes have high nibble `0x2` | Different low bit |
| Paired ramp boundaries | For example `0x2F` against high nibble `0xA`, in either order |

Other paired ramp rules are present in the source. Attribute colors or a single wall mask therefore cannot replace the complete edge test. [`edge_open`, `passable_native`][collision].

## [40944] Ground is a separate test

Unless argument flags contain bit `2`, `heights_meet` (`0x801D5FEC`) calls `GROUND` at the two cell corners and requires an absolute difference no greater than `0x10000`, one unit in the wrapper's 16.16 coordinates. Its destination exceptions are `0xA4` and `0x11`; the outer `PASSABLE` check can still reject `0x11` first.

Do not confuse this returned scale with `GROUND_CORE`'s signed 1/256-unit height. The core searches walkable placed models before tile polygons or a heightfield quad. Attribute bytes alone supply neither surface height nor a complete collision mesh. [`heights_meet`, `GROUND_CORE`][collision], [collision notes][field].

## [40945] Diagonals also test side cells

After the direct edge/height checks, an axis-aligned step succeeds. A diagonal additionally checks `(from.x,to.z)` and `(to.x,from.z)`: `corner_open` rejects incompatible ramp/level boundaries and calls `edge_open` from the start to each side cell. Ground checks apply to those legs unless bit `2` disables them.

When leaving a high-nibble `0xC` stair, the side-cell layer depends on the stair direction `(attribute & 3)*2` and the position computed by `NEXT_POS` (`0x80153A3C`). Looking up both side cells on one fixed layer loses that distinction. [`passable_native`, `corner_open`][collision].

## [40946] Port options and remaining gaps

The port's free walking replaces `STAND`, probes `PASSABLE` while sliding and runs a synthetic step when crossing a cell so event/encounter consumers still fire. That is a port feature, not evidence that retail movement was continuous. [Movement notes][field].

The source has comparison hooks for its rewritten ground and passability routines; no comparison was run for this guide. Complete object-contact behavior, every attribute meaning and other regional revisions remain open. See the [existing editor](index.md#40905), [field actors](../graphics/sprites.md) and [source credits](../credits/index.md).

[Return to Maps and World Data](index.md) | [Master index](../master-index.md)

[field]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md
[collision]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/collision.odin
