# [41940] Active and Inactive Inventories

Red Herring's inventory note assigns the two halves of each category's `0x200`-byte region to active and inactive party inventories. This explains bytes that the selected-field save readers do not expose. The labels and addresses below retain the original researcher's scope; the note does not establish every regional revision or the original swap/copy routine.

## [41941] Eight inventory tables

| Category | Active RAM | Active complete-save offset | Inactive RAM | Inactive complete-save offset |
| --- | --- | --- | --- | --- |
| Items | `0x8011AD98` | `0x5CC` | `0x8011AE98` | `0x6CC` |
| Weapons | `0x8011AF98` | `0x7CC` | `0x8011B098` | `0x8CC` |
| Armor | `0x8011B198` | `0x9CC` | `0x8011B298` | `0xACC` |
| Accessories | `0x8011B398` | `0xBCC` | `0x8011B498` | `0xCCC` |

Each table is 256 bytes: 128 consecutive pairs of u8 category-local item ID and u8 quantity. The inactive table is `0x100` bytes after its active partner; the next active category is `0x200` bytes later. Do not combine the ID spaces of items, weapons, armor and accessories. [Red Herring's inventory note][inventory].

## [41942] Relating RAM and complete saves

The [save-builder correspondence](origins.md#41922) gives the source interval beginning at RAM `0x8011A94C` and the complete-save payload beginning at `+0x180`. Applying `0x180 + (RAM - 0x8011A94C)` reproduces all eight offsets above. This arithmetic is a consistency check between existing sources, not a measured save/load experiment. [Inventory note][inventory]; [save-builder source][builder].

The inventory note leaves its Zenny save-offset line unfinished. Its RAM address `0x8011AD80` maps to complete-save `+0x5B4` under that same correspondence, agreeing with the [existing save readers](index.md#41903). Keep this derived comparison separate from a value actually printed in the inventory note.

## [41943] Storage width and unresolved behavior

A one-byte quantity can store more than 99. Red Herring warns that values above `0x63` do not behave well, but provides no precise failing case or original comparison instruction. That warning does not establish an exact engine cap, overflow behavior or safe editing range.

The original inventory-switch consumers, category sorting, invalid IDs, item acquisition and behavior of the inactive inventory still need precise call sites or controlled observations. The note's active/inactive labels alone do not establish when either table is selected or copied. [Original note][inventory].

[Save data](index.md) | [Save origins](origins.md) | [Master index](../master-index.md)

[inventory]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Inventory.md
[builder]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/save.odin
