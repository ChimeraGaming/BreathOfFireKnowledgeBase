# [41020] Field Actors and Sprite Banks

plaught-armor's US `SLUS_013.24` notes and source at `8906ac0` connect field objects, sprite lookup, animation banks and palette slots. The selectors below have different meanings. No sprite, palette or animation was extracted or displayed for this reference.

## [41021] Live field records

| Record family | USA RAM base | Stride / selected scope |
| --- | --- | --- |
| Party field objects | `0x80116FB0` | `0xFC` bytes; leader index is read separately |
| NPC slots | `0x801172B0` | 32 slots, `0xC8` bytes each |
| Model-object slots | `0x801192CC` | 32 slots, `0x9C` bytes each |

The field leader is `0x80116FB0 + u8[0x801172AF] * 0xFC`, matching `leader_obj` and the documented original lookup at `0x801CD178`. It is not necessarily party object zero.

Position begins at object `+0x0C`: signed 32-bit x, height and z at `+0/+4/+8`, with layer byte at `+12`. The field position uses 16.16 fixed-point; the notes describe one collision cell as `0x10000`. These coordinates must remain separate from the [geometry records' units](index.md#41002). Byte `+4` is the field state and byte `+5` a substate; reading both as a u16 would combine distinct values. [Objects and NPCs][field]; [`leader_obj`][movement].

Sprite data begins at object `+0x54`. The notes identify `ANIM_STEP` at `0x80152BB4`, called with that sprite-record address. `NPC_UPDATE` at field-overlay `0x801DA4B0` runs the 32-slot NPC loop; that count does not establish a universal count or update path for every field record family. [NPC consumers][field].

## [41022] Sprite ID, entry index and palette slot

The map's sprite table is described at RAM `0x8004E000`, with a u32 count and eight-byte entries. `SPRITE_TABLE_PTR` at `0x8011A850` points to the entries after that count. The original lookup at `0x80153260` searches by sprite ID.

| Entry offset | Byte view used by the helper |
| --- | --- |
| `+0` | u16 little-endian sprite ID |
| `+2` | Palette/sprite slot byte |
| `+3` | Following byte written as zero by the helper |
| `+4` | Texture-page x divided by 64 |
| `+5` | Vertical texture offset |
| `+6` | u16 written as zero by the helper |

The field note also describes the `+2/+3` and `+4/+5` pairs as u16 slot and packed VRAM words. These are two views of the same eight-byte entry; the helper's zero writes do not prove all remaining native meanings.

Sprite ID is the search key. Entry index selects the animation-bank offset. Slot selects palette storage, with the documented RAM CLUT address `0x80038200 + slot * 32`. Reusing the ID as an animation index or palette index would conflate those selectors. [Sprite-table notes][field]; [table constants and readers][teacher].

## [41023] Animation-bank pointers and copy boundaries

The source identifies animation-table pointer `0x8011A84C`, normally pointing at `0x8003E000`. Its u32 offsets are relative to the animation-table base, indexed by the sprite-table entry number. `ANIM_STEP` is a consumer; this does not yet specify its complete frame-command language.

The port's `dog_read_disc` finds a donor sprite's bank start and chooses the smallest greater bank offset as its end. That is this copy helper's boundary method. Its 64-entry table limit, `0x800` bank buffer and relocated table at `0x8004B000` are host choices, not demonstrated original format maxima. No general last-bank length rule is established by a helper that requires a following offset. [`dog_read_disc`, constants and `sprite_add`][teacher].

The helper separately reads the donor sheet, CLUT and animation bank. Copying a bank alone does not supply its pixels, colors or sprite-table metadata. No donor data was fetched here. [Existing copy path][teacher].

## [41024] Original consumers and port additions

The original NPC initializer is documented at field-overlay `0x801E0598`. The port's `npc_swap` changes a spawn record's sprite ID before calling that initializer; it does not establish an original runtime sprite-selection menu. The optional travelling combo teacher also adds its own sprite, spawn and lesson behavior. [Initializer commentary and swap hook][swap]; [teacher implementation][teacher].

Complete animation opcodes, frame durations, sprite-record fields, sheet bounds and regional variations remain unresolved. The tables above identify relationships rather than a complete sprite decoder or tested relocation workflow.

[Field geometry](index.md) | [Android map/actor reader](../maps/tracking.md) | [NPC talk dispatch](../scripting/talk.md) | [Events and scripts](../scripting/index.md) | [Master index](../master-index.md)

[field]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md
[movement]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/movement.odin
[teacher]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/teacher.odin
[swap]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/npc_swap.odin
