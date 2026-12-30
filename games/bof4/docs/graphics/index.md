# [41000] Field Geometry and Drawing

plaught-armor's US `SLUS_013.24` map reader at `8906ac0` documents loaded tile layers, free polygons and placed models. These are different record types, with offsets relative to different parents. This reference summarizes the source; no original map or rendered frame was processed.

Contents: [layer header](#41001), [rows and tiles](#41002), [polygon references](#41003), [polygons and models](#41004), [drawing](#41005), [remaining work](#41006).

Related reference: [41020 Field actors and sprite banks](sprites.md) connects live record families, sprite IDs, animation indices and palette slots.

## [41001] Tile-layer header and offset origins

The [map-block header](../maps/index.md#40902) contains offsets relative to the whole block. An individual tile layer instead begins with this `0x14`-byte little-endian header:

| Layer-relative offset | Field in `Layer_Header` |
| --- | --- |
| `+0x00` | u16 width in tiles |
| `+0x02` | u16 row count |
| `+0x04` | u32 row-table offset |
| `+0x08` | u32 tile-table offset |
| `+0x0C` | u32 polygon-reference offset |
| `+0x10` | u32 polygon-pool offset |

Those four offsets are relative to the layer slice in `map_layer_decode`, rather than the whole block. The decoder requires ordered, contiguous arrays with sizes divisible by their record strides. It derives the final polygon count from the supplied layer extent; the selected header has no separate polygon-count field. `map_layer_spans` chooses the next greater object offset among the block's tables to bound that extent. These are the existing reader's assumptions and checks, not a complete malformed-file validator. [Packed headers, decoder and span reader][geometry].

## [41002] Rows and ground tiles

Each four-byte row contains u8 starting column, u8 tile count and a little-endian u16 first-tile index. A stored row can therefore describe a run within the grid; width times row count is not automatically the number of stored tile records.

Ground tiles are sixteen bytes:

| Tile-relative offset | Ground-tile interpretation |
| --- | --- |
| `+0x00` | Flags: bit `01` ground quad, `02` texture flip, `0C` UV turn, `10` semitransparent, `20` far-depth drawing |
| `+0x01` | Low eight bits of polygon-reference index |
| `+0x02` | Texture slot in bits 0-3, UV base in 4-5, reference high bits in 6-7 |
| `+0x03` | Texture cell: low nibble selects u in steps of 16; high nibble supplies v |
| `+0x04` | Four signed-byte corner heights, in units of 16 |
| `+0x08` | Four little-endian u16 corner colors; three five-bit channels, red highest in this stored representation |

The layer grid uses 256 world units per tile. Its geometry heights are separate from the [floor attributes and collision-height consumers](../maps/index.md#40903). A visible quad and a walkable surface need not be described by the same record. [`Map_Row`, `Map_Tile` and tile drawing][geometry].

## [41003] Ground and polygon-only reference forms

For a ground tile, the reference index is `tile.ref | ((tile.page & 0xC0) << 2)`. Value 1023 is the no-polygons sentinel in this reader. A four-byte `Poly_Ref` holds u16 count followed by u16 first polygon.

When the ground bit is clear, the first four tile bytes are interpreted differently: u16 at `+0` stores polygon count shifted left one, and u16 at `+2` stores the first polygon index. Reading those bytes as ordinary ground flags, texture slot and reference fields would give the wrong result. [`tile_polys` and its two branches][geometry].

## [41004] Free polygons and placed models

| Record | Stride | Selected fields and origin |
| --- | --- | --- |
| Free map polygon | 32 bytes | Four signed-byte xyz corners in units of 16 relative to the tile; texture byte `+3`, flags `+7`, eight UV bytes `+0x10`, four u16 colors `+0x18` |
| Loaded model placement | 12 bytes | Group `+0`, color set `+1`, flags `+2`, u16 xyz `+4/+6/+8` in units of 16, camera-octant mask `+0x0B` |
| Model polygon | 24 bytes | Four signed-byte xyz corners, texture `+3`, flags `+7`, four packed u16 UV values `+0x10`; colors come from separate model-color data |

The model-group header starts with a u16 polygon count, another u16 not explained by the selected declaration, and four signed-byte bounds in units of 128. It precedes the model polygons. A model polygon must not be decoded as the 32-byte free-polygon record.

The native model reader selects a descriptor through the map block's `+0xC4` table, then reads its u8 placement count at descriptor `+2` and placements from `+4`. This descriptor is distinct from the `0x14` tile-layer header. Placement low flag bits encode quarter turns; bit `04` enables the camera-octant hiding mask, and `20` is the loaded drawn flag used by this consumer. [`Placed_Model`, `Model_Poly`, `models_draw_native` and `model_place`][geometry].

## [41005] Original ordering and host drawing

The US graphics notes describe GPU packets linked into a double-buffered ordering table of 1024 buckets. Bucket zero is drawn last for the HUD. Packet allocation uses scratchpad pointer `0x1F80006C`; depth ordering here is not a PS2-style depth buffer.

The documented field consumers include `SCENE_DRAW` at `0x801420A4`, `MAP_DRAW` at `0x80144800`, `MODEL_DRAW` at `0x80145D90` and `SPRITE_DRAW` at `0x8014193C`. The tile path has separate ground-quad and free-polygon passes. Its fixed-camera culling and camera-octant model hiding are part of the original-path description. [Graphics notes, How the game draws][graphics]; [native geometry reader and original routine locators][geometry].

`model_unhidden` derives octant `((signed_yaw + 256) & 4095) >> 9` and checks the placement's hiding mask only when flag `0x04` is set. Its host `models_all_shown` path bypasses that mask. [Visibility consumer][geometry].

The port adds its own geometry drawing, third-person camera, culling changes and depth-buffer handling. Those implementations help expose the records but do not establish a retail third-person mode, hardware depth buffer or an independently tested renderer here. [Port and original paths][graphics].

## [41006] Remaining asset questions

Bone and animation formats, complete sprite-frame records, material flags, all color-set layouts and regional differences remain incomplete. The field structures above also do not define every battle model or every EMI payload.

A preserved 2015 discussion by lionheartuk and puggsoy raises model/texture and possible-compression questions without establishing a decoder. The ResHax import is dated 2025; the embedded original posts are dated February 2015. Its samples were not downloaded, so their relationship to the decoded US map structures remains unverified. [Preserved ZenHAX discussion][historical].

[Maps and world data](../maps/index.md) | [Archive formats](../file-formats/index.md) | [Existing tools](../tools/index.md) | [Master index](../master-index.md)

[geometry]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/map_geometry.odin
[graphics]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/graphics.md
[historical]: https://reshax.com/topic/15154-breath-of-fire-iv-modelstextures-possibly-compressed/
