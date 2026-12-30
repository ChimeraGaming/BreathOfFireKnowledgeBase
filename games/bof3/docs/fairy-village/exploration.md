# [31852] Exploration Rewards and Retry State

The [trip resolver](mechanics.md#31827) decides whether an explorer dies, returns empty or reaches reward state 2. The later item handler makes a separate selection. These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`; no game or save was loaded.

## [31853] Reward groups use inclusive boundaries

`Fairy_RollExploreReward` takes a seven-bit draw, clamps values 101 through 127 to 100, then applies the selected trip row. Values below that row's first byte become zero; otherwise the first byte is subtracted. Two successive weight comparisons use `>=`, subtracting a weight only when that comparison fails. The third group is the fallback: this loop never compares the row's third weight byte. [Consumer][roll], [four-byte row layout][layout], [trip rows][rows].

| Subtype / menu choice | First byte | First two compared weights | Third stored weight |
| --- | ---: | --- | ---: |
| 0 / Daytrip | 65 | 30, 5 | 100 |
| 1 / Nearby | 55 | 25, 20 | 100 |
| 2 / Distant | 25 | 30, 30 | 15 |

The menu's option renderer and text rows establish that choice order. The Distant first byte, 25, is distinct from the trip resolver's separate value 15; they serve different calculations. [Option renderer][options], [choice text and rows][choice-text], [trip-state reference](mechanics.md#31827).

The exact sets of possible **raw first-draw values** are:

| Choice | Group 0 | Group 1 | Group 2 |
| --- | --- | --- | --- |
| Daytrip | 0-95: 96 values | 96-127: 32 values | None |
| Nearby | 0-80: 81 values | 81-127: 47 values | None |
| Distant | 0-55: 56 values | 56-85: 30 values | 86-127: 42 values |

These ranges derive from the clamping and inclusive comparisons. They are not measured frequencies or whole-trip success rates. Calling them probabilities would require evidence about the masked RNG output and its relationship to the earlier trip draws. The item-group selector itself reads no fairy-stat byte. [Consumer][roll], [rows][rows].

## [31854] Three groups contain sixteen slots each

After selecting a group, a four-bit draw selects one of its sixteen entries: `group * 16 + draw`. The 48-entry reward table stores an item index and category for each slot. It is not a list of 48 equally likely, distinct items. [Selector][roll], [reward table][rewards].

Group 0 contains two Clay Vase slots and two Marbles slots. Group 1 includes `WEAPON_AP_SHELLS` and `ARMOR_ICE_SHIELD`. Group 2 includes `ITEM_DRAGON_TEAR`, `ACCESSORY_IVORY_CHARM`, `ACCESSORY_SPIRIT_RING` and `WEAPON_GHOSTBUSTER`; none of those four appears in the first two groups. Under the checked selector, those entries therefore require the Distant subtype and reward state 2. This does not give their unconditional chance per dispatched trip. [Group membership][rewards].

## [31855] Inventory failure does not reserve the rolled item

The reward entry helper retains the active UI record, selects scene mode 22 and copies UI byte 5 into the job selection. In state 2, the item handler makes its draws and calls `Item_Add` for one item. A false return selects the inventory-full message without storing the chosen item pair or resetting the worker's state and battle anchor. Another invocation while that record remains in state 2 performs the draws again; it does not retrieve a saved award. This is a source path, not a reproduced inventory exploit. [Entry helper][entry], [selection and failure branch][roll].

Successful insertion clears state 2, stamps the current battle count and changes the actor message to `0x51`. State 3 instead takes the empty-result message, clears the state and stamps the anchor without making either item-selection draw. The shared end step waits for an idle request, clears scene state and resumes the actor. [Reward branches][roll], [end step][end], [handler table][handlers].

## [31856] Player references and remaining checks

RRPG's Japanese job page and Alex Pelton's v1.2 guide both distinguish checking a trip's return outcome from collecting its item. Pelton's guide is preserved by Mogelpower; its credits name Jim Irwin for additional input. These accounts support the broad separation, without proving the US source's exact group ranges or retry sequence. [RRPG][rrpg], [Pelton preservation][pelton].

Original RNG traces, complete interaction-message wiring, retail inventory-failure cases and regional/PSP comparisons remain open. The earlier [trip-length disagreement](mechanics.md#31827) is not resolved by this reward table. No item list, chance or timing from one release is silently transferred to another.

[Fairy Village](index.md) | [Saved job records](state.md#31843) | [Research register](../research/index.md#32502) | [Master index](../master-index.md)

[roll]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L421-L487
[layout]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/commu00_00.h#L122-L130
[rows]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L307-L312
[options]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L1168-L1195
[choice-text]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L1439-L1465
[rewards]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L714-L763
[entry]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L203-L208
[end]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L392-L397
[handlers]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L708-L711
[rrpg]: https://rrpg.jp/breath_of_fire_3/work.html
[pelton]: https://www.mogelpower.de/cheats/loesung.php?id=5125
