# [1803] Gift Workers and Battle Counts

Gift rewards use each worker's saved battle anchor. These notes extend the [short gift summary](mechanics.md#1829) with its full threshold table and surrounding callers. Source scope: Raúl Correia and contributors' USA PlayStation `SLUS-00422` reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. No original game or save was run.

[Counting](#1804) | [Reward windows](#1805) | [Worker anchors](#1806) | [Inventory failure](#1807) | [Data and checks](#1808) | [Community comparison](#1809) | [Gaps](#1810)

## [1804] The counter advances on battle entry

`Game_UpdateField` increments the saved `u32 battle_count` when it handles `GAME_REQUEST_BATTLE`, after selecting the entrance mode and before the battle result exists. It is not a victory-award counter. Successful [escape](../combat/encounters-and-escape.md#1271) takes the reload/write-back route; the inspected result module does not subtract this increment. [Entry writer][entry], [result module][result].

This supports Vg65's [earlier player explanation][vg65] that escaped battles count. It does not make every world-map exclamation mark a counted battle: the increment belongs to the actual request branch. Complete scripted exceptions and replacement of state when an older save is loaded need separate treatment.

The [inn's battle-record reader](fortune-and-records.md#1875) displays the same saved word used by gift anchors. [Fahl's resting streak](../characters/field-recovery.md#1121) is a different counter.

## [1805] The full reward windows

The table below derives inclusive ranges from the source's 20 ascending minimum thresholds. At zero elapsed battles there is no reward. Category 0 means ordinary items; category 3 means accessories. The two IDs are kept separate because, for example, ordinary item 27 and accessory 27 identify different things. Every successful gift call requests **one** item. [Gift rows][table], [category and item IDs][ids], [grant][grant].

| Elapsed battles | Source item name | Category / item ID |
| --- | --- | --- |
| 1 | Healing Herb | 0 / 3 |
| 2-3 | Antidote | 0 / 10 |
| 4-6 | Vitamin | 0 / 4 |
| 7 | Fish Head | 0 / 30 |
| 8-10 | Vitamin | 0 / 4 |
| 11-15 | Panacea | 0 / 13 |
| 16-20 | MultiVitamin | 0 / 5 |
| 21-25 | Firecracker | 0 / 21 |
| 26-30 | Icicle | 0 / 22 |
| 31-40 | Life Shard | 0 / 25 |
| 41-50 | Magic Shard | 0 / 26 |
| 51-60 | Power Food | 0 / 27 |
| 61-70 | Protein | 0 / 28 |
| 71-76 | Swallow Eye | 0 / 29 |
| 77 | Coupons | 3 / 27 |
| 78-80 | Swallow Eye | 0 / 29 |
| 81-90 | Fish Head | 0 / 30 |
| 91-200 | Wisdom Fruit | 0 / 8 |
| 201-499 | Shaman's Ring | 3 / 25 |
| 500 or more | Spirit Ring | 3 / 26 |

Thus Coupons require exactly 77 elapsed battles. At 78 the selected row returns to Swallow Eye; the source does not reserve a missed Coupons reward. Spirit Ring is the final row, beginning at 500. These are facts about this pinned table, not a tested equivalence across regions or PSP.

## [1806] Progress belongs to a worker

The entry helper copies byte 5 of its UI record into the scene selection. `Fairy_GrantGift` uses that selected saved job's `progress_anchor`, rather than a shared room timer. Successful collection stamps only that job's anchor with the current battle count. Other workers can therefore remain on different reward windows. [Entry helper][start], [grant][grant], [job layout](state.md#1843).

Assignment changes stamp the moved job's anchor, while room-setting changes can reset matching jobs as described under [room settings](merchants.md#1886). Returning to the village is not itself the gift-reset write. Use the [job/actor mapping](jobs-and-names.md#1861) when distinguishing a saved worker from its visible actor.

## [1807] Inventory failure has its own message step

The three handlers are Grant, End and Items Full. Grant starts the received-message path before calling `Item_Add`. A false return advances to step 2 without resetting the anchor; once the message request becomes idle, Items Full starts the full-inventory message and backs the step to End. End waits for idle before clearing the scene and resuming the actor. [Grant and continuations][flow], [handler table][steps].

The item helper returns false for an existing stack already at 99 or when it cannot find a free slot for a new item. Here the requested quantity is one. A failed insertion preserves the anchor, but a later interaction can select another reward if additional battles have passed. [Inventory helper][add], [threshold selection][grant].

## [1808] Data layout and calculation limits

`FairyGift` is four bytes: a `u16` minimum at offset 0, item index at 2 and category at 3. Its declared count is 20 and stride is `0x04`. These are source table records, not save offsets or a located disc span. [Structure][layout], [count/stride][constants].

The grant function reads elapsed battles, the selected row and inventory results. It makes no direct roster-stat or RNG call. Its unsigned battle subtraction is not a validated range check for edited anchors. The selected grant path contains no port-specific alternate reward formula. The separate native vital-item guard in `Item_Add` is for category 4; the unmodified gift rows use only categories 0 and 3. This does not certify arbitrary edited categories or indices. [Grant][grant], [item helper][add], [IDs][ids].

## [1809] Earlier reports agree in part and differ in part

RRPG's [Japanese gift section][rrpg] lists the same narrow 7/77 windows and the 201/500 ring thresholds, and describes separate progress for each worker. Its localized names remain separate from the US source identifiers above.

Vg65's [comment][vg65] describes counting starts, including escapes, and the Coupons exception to Swallow Eye. Those points fit the selected source paths. Its broader staffing advice was not independently checked.

u/guiguipvn's [original count report][report] instead gives Shaman's Ring after 144 counted battles and Spirit Ring after 396. That differs from the pinned table's 201 and 500 minima. The post does not establish a platform, revision or identical starting anchors. No cause for the discrepancy, or correction to that player's experiment, is established here.

## [1810] Credits and remaining gaps

Raúl Correia and contributors supply the code and declarations. RRPG, Vg65 and u/guiguipvn supply their separately credited player accounts; Reddit hosts the two discussions. The complete original interaction dispatch, exact persisted/loaded counter history, arbitrary edited state and regional/PSP comparisons remain open.

Other displayed records already have separate producer notes: [earned Zenny](casino.md#1898), [chests/search](../scripting/flags.md#2028) and [fishing sessions](../fishing/mechanics.md#1731). Their units should not be inferred from the inn's message labels.

[Fairy Village](index.md) | [State layout](state.md) | [Save data](../save-data/index.md) | [Master index](../master-index.md)

[entry]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_update.c#L157-L186
[result]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c
[table]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L284-L305
[grant]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L357-L389
[start]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L194-L200
[flow]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L357-L411
[steps]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L704-L706
[add]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_add.c#L6-L57
[layout]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/fairy.h#L37-L44
[constants]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/records.h
[ids]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h
[rrpg]: https://rrpg.jp/breath_of_fire_3/work.html
[vg65]: https://www.reddit.com/r/breathoffire/comments/1vkuho8/comment/p309sy4/
[report]: https://www.reddit.com/r/breathoffire/comments/mky18p/bof3_gift_shop_i_counted_how_many_battles_you/
