# [50900] Maps and World Data

The Bozos' USA `SLUS-20499 v1.00` research at `d96abd4` identifies area warp records and original function contracts. Host navigation code interprets a useful subset of field data. Original-game comments, host code and independent tests remain separate evidence; no retail area was loaded for this guide.

<!-- illustration:bof5-rpgfan-catwalks -->
![Ryu looks over the wooden stairs and platforms of EndSector Borough.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-ss-014.jpg)

*Ryu looks over the wooden stairs and platforms of EndSector Borough.*

Dragon Quarter gallery image; capture region and revision unidentified. Capcom (game imagery); RPGFan (gallery publication and host). Mike Salbato is named on the media index; individual screenshot capture credit is not established. Identified by comparison with part 7 of the Breath of Fire: Dragon Quarter playthrough at the Let's Play Archive. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-screenshots/).
<!-- /illustration:bof5-rpgfan-catwalks -->

<!-- illustration:bof5-rpgfan-nina-water -->
![Nina stands in water. The small map reads -1566.0M.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-ss-010.jpg)

*Nina stands in water. The small map reads -1566.0M.*

Dragon Quarter gallery image; region and revision not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-screenshots/).
<!-- /illustration:bof5-rpgfan-nina-water -->

Contents: [area identifiers](#50901), [warp records](#50902), [destination filters](#50903), [native calls](#50904), [segment consumers](#50905), [gaps](#50906).

## [50901] Area names encode a kind and index

The warp generator uses `kind << 12 | index`: kind 0 for X, 1 for T and 2 for E. Area names format the low twelve-bit index in decimal, so `T007` has encoded ID `0x1007`. A conditional destination uses kind `0xF`, not a fourth ordinary area family. [`KINDS`, generator][generator], [`areaName`][cheats].

The generator obtains each `warp_tbl` symbol's offset and size from the USA executable's module section, then reads matching MWo3 modules in area EMI containers. A symbol-relative table offset is distinct from an EE address or EMI entry offset. See [module registration](../file-formats/modules.md#50764). [`main`][generator].

## [50902] Direct warp table entries are sixteen bytes

| Relative offset | Generator's little-endian interpretation |
| --- | --- |
| `+0x00` | u32 word; low sixteen bits contain the destination selector |
| `+0x04` | float spawn x |
| `+0x08` | float spawn y, the generator's name |
| `+0x0C` | float facing |

The generator uses Python's little-endian `I3f` struct layout, with each entry advanced by sixteen bytes. It omits scenario-dependent entries. The [runtime conditional-list reader](../scripting/index.md#52003) instead follows the area's `+0x44` table for kind `0xF`; the direct-table floats must not be overlaid on those separate `0x14`-byte conditional records. [`main`][generator], [`warpDestinations`][bot].

## [50903] A generated destination list loses information

The generator retains kinds 0-2 and indices no greater than `0x200`, requires finite floats with magnitude below `100000`, and checks each entry fits its prepared module bytes. These are tool filters, not established native format limits.

It deduplicates by destination and rounded coordinates/facing: x/y to two decimal places, facing to three. The first retained source area becomes `from`. Consequently its generated list is neither an exact raw-table dump nor a complete many-to-many exit graph. No list or game-derived destination data was generated here. [`main`][generator].

## [50904] Native warp contract and control boundary

The source comments identify `Warp_set` at `0x00170270`, used by game initialization and `Pl_warp_set`, with a warp request at `0x0076D360`. They describe the later `Warp` path loading an area through `Area_filecode_get`/`Cd_read_emi`, or moving the player without a load when already in that area. These are attributed native-path observations, not a fresh execution trace. [Warp commentary][cheats].

The port's `plMapCheck` override enters that native function by putting the area in general register 4 and x/y/facing in float registers 12/13/14, preserving the caller's return address. It runs at the identified `Pl_map_check` control site (`0x0015E120`), so a queued host warp waits until player control. It does not prove that every native transition has that same guard. [`plMapCheck`][cheats].

The bot reads the player's planar position as x/z, while the generated warp struct calls the second planar coordinate y; `exitSegment` explicitly assigns `w.y` to its `mz`. Keep these consumer names distinct from elevation. [`exitSegment`, player constants][bot].

## [50905] Collision kinds guide host navigation

The [live collision reader](../scripting/index.md#52002) supplies vertex/segment origins and strides. Its `isWall` classifies `(kind & 0xF000) == 0x1000` as a wall. It treats those masked bits equal to `0x4000`/`0x5000` as doors and `0x26NN` as a door when that warp-table entry leads to the current area; otherwise the latter can be an exit.

`exitSegment` searches segments whose masked bits equal `0x2000`, using low byte `NN` as a warp-table index. If none matches, it can fall back to the generated reverse entrance and opposite arrival facing. These are host routing choices, not the native collision-response implementation. The two-unit grid, three-unit clearance, nearest/farthest choice and remembered shut-door flags are also host policy. [`loadNav`, `isWall`, `exitSegment`, `Nav`][bot].

## [50906] Existing viewers and remaining formats

[Pixel Navigator](tracking.md) supplies another read-only Android map/actor consumer with a separate source/version scope. Neither its tracker nor the warp generator establishes map editing. No additional editing-capable IV/V project was confirmed among the checked map/level search results.

Still needed: complete original collision responses, native warp bounds and conditional arrival types, event-trigger dispatch, height/floor geometry relationships, and regional comparisons. The [event-state reference](../scripting/index.md) and [source directory](../resources/index.md) retain the current evidence.

[Enemy route-search timing](route-timing.md) identifies an original Timer 0 work budget and the port's separate calibrated replacement. It does not define the route-node or collision-file formats.

[Doors, lifts and teleporter triggers](interactions.md) distinguish segment crossings, interaction-driven movement and special collision triangles.

[Technical specifications](../technical/index.md) | [Master index](../master-index.md)

[generator]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_warps_gen.py
[cheats]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_cheats.cpp
[bot]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_bot.cpp
