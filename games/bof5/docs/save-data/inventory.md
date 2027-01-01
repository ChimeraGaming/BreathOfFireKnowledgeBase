# [51960] Inventory Records and Item Names

The Bozos' USA `SLUS-20499 v1.00` inventory reader at `d96abd4` exposes live bag records, key IDs and name lookup. Its giving command writes those records directly. That command does not specify the original treasure/drop acquisition routine or every valid item state.

<!-- illustration:bof5-rpgfan-item-pickup -->
![The Japanese message shows that one こんらんキノコ was picked up.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-ss-013.jpg)

*The Japanese message shows that one こんらんキノコ was picked up.*

Dragon Quarter gallery image; region and revision not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-screenshots/).
<!-- /illustration:bof5-rpgfan-item-pickup -->

<!-- illustration:bof5-english-item-pickup -->
![The English message shows that one Dynamite was picked up. Bosch is leading the party.](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2002/129-129.png)

*The English message shows that one Dynamite was picked up. Bosch is leading the party.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Scintilla (Breath of Fire: Dragon Quarter playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2002/).
<!-- /illustration:bof5-english-item-pickup -->

## [51961] Live bag slots and key IDs

| USA EE location | Meaning in the inspected reader |
| --- | --- |
| `0x007657B8` | Slot count, read as u16 and bounded to 256 by the host |
| `0x0076582A` | Start of four-byte bag slots |
| `0x007657FA` | Key-ID array; the reader examines 48 bytes, zero indicating a free entry |

For a bag slot, byte 0 is kind/state, byte 1 item ID and byte 2 quantity. The giving path writes byte 3 as zero when allocating a slot; its meaning in existing original records is not established by this reader. A free ordinary slot is selected by ID byte 1 being zero, rather than by quantity being zero.

These are `Save_work` runtime coordinates. They are not offsets in the [raw payload](index.md) or [physical card](containers.md). The reader's 256-slot bound and 48-key loop are inspected source limits, not independently established engine capacities. [Constants, `applyItems` and inventory enumeration][items].

## [51962] Kind includes state

`itemName` masks kind with `0x0F` before selecting one of five name lists. The source associates higher bits with item state, citing `Mikantei_check` and unidentified items without assigning every flag value.

| Low kind | Name bank used by the source |
| --- | --- |
| 0 | Items, common message bank 2 |
| 1 | Weapons, bank 3 |
| 2 | Armor, bank 4 |
| 3 | Shields, bank 5 |
| 4 | Key items, bank 6 |

Name classification is therefore different from the complete stored byte. The host's stack search compares the complete kind byte and ID, while its name reader uses the masked class. The source does not establish every original identification, equipment or stacking rule from that distinction alone. [`itemName` and stack comparison][items]; [common-bank roles][text].

## [51963] Giving policy and key insertion

The host command rejects ID zero and nonpositive requested counts. For ordinary items it fills matching stacks first, up to its chosen quantity ten, then takes free-ID slots, writing kind, ID, quantity and a zero fourth byte. Leftovers are reported when those slots run out.

Kind 4 follows another path: it searches the key array, inserts an absent ID once in a free byte, and treats an already-held key as handled. It stores no ordinary stack quantity there. A request for multiple copies therefore does not demonstrate key-item quantity storage.

The ten-per-stack policy and direct insertion bypass original acquisition conditions. This source does not prove that every numerical ID is valid, that the fourth byte is unused, or that a drop and a direct write perform equivalent game work. [`giveItem` and `applyItems`][items].

## [51964] The name reader has a narrow scope

`readNames` accepts its common-message block only when three u16 values at `0x01150000 +0/+4/+8` equal `0x000A/0x0030/0x0800`. It derives the five table addresses from the low sixteen bits of entries at `+8 +4*k`, clearing bit zero. The general text reader instead describes u32 common-bank offsets; this selected shortcut is not proof that their upper halves are irrelevant in every release.

Its table count is first-offset divided by two, bounded to 256. It reads at most 32 printable ASCII bytes per name, trims trailing spaces and caches the lists. These are host-label lookup choices, not the full [game text encoding](../file-formats/text.md). [`readNames`][items]; [general message banks][text].

## [51965] A limited raw/runtime correspondence

Two selected fields give the same arithmetic difference when compared with Lucasifium's region-unspecified table:

| Field | USA runtime address | Raw-table offset | Difference |
| --- | --- | --- | --- |
| Ryu HP | `0x00765358` | `0x68` | `0x007652F0` |
| D-Counter | `0x007657AC` | `0x4BC` | `0x007652F0` |

This is a source comparison, not a demonstrated serialization mapping. The raw table's regional input, header origin, copy interval and original save/load path remain unidentified. Derived bag offsets are consequently not published as confirmed raw-save fields. [Runtime constants and HP field][items]; [raw table][table].

Original drop selection, treasure acquisition, identification flags, byte 3, equipped-item linkage and colony inventory persistence still need their native consumers. No save, key, item or game file was changed or loaded here.

[Save data](index.md) | [Message banks](../file-formats/text.md) | [AP/runtime state](../combat/ap-and-turns.md) | [Master index](../master-index.md)

[items]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_cheats.cpp
[text]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_text.cpp
[table]: https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_dragon_quarter.txt
