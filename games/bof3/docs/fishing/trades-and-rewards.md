# [31740] Manillo Trades and Fishing Rewards

This reference follows Raúl Correia (raulcorreia7) and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. Manillo exchanges, catch records and the fisherman's rank gifts use separate state. No original game, save or transaction was run. [Source project][project].

## [31741] Trade rows and shop selection

The US table at RAM `0x801E2F7C` contains 55 `ManilloTrade` records, each eight bytes:

| Offset | Bytes | Meaning |
| --- | ---: | --- |
| `+0x00` | 1 | Received item index |
| `+0x01` | 1 | Received item category |
| `+0x02` | 3 | Fish indices, ending at `FF` if fewer than three |
| `+0x05` | 3 | Fish quantities required for one received item |

Fish indices become ordinary inventory item IDs by adding `ITEM_JELLYFISH`, decimal 56. They are not direct references to the best-catch save array. [Record declaration][item], [affordability consumer][blocked].

The separate stock table at RAM `0x801E3134` has 17 rows of ten trade indices. The menu selects a row with `g_GameEntryFacing`, then counts entries until the first `FF` or ten entries. The populated row indices are 1, 3, 8, 10, 12, 14 and 16. An empty row is not another trade recipe. These dimensions describe the checked tables, not proven expansion limits or a complete location-name mapping. [Tables][tables], [selection and count][shop].

## [31742] Fish costs and quantity limits

`Fishing_ShopTradeBlocked` checks up to three requirements. Each test compares inventory-only fish ownership with `fish_quantity * requested_quantity`; the first `FF` ends the requirements successfully. It does not spend best-catch records or use fishing points as currency. [Requirement check][blocked], [inventory count][count].

After one-unit fish affordability passes, the received-item check adds inventory copies and equipped copies. `Item_Count`'s equipped mode includes joined characters and, for accessories, the equipped rod and lure quantity. At 99 total copies, that check shows the too-greedy notice. Quantity selection starts at one, accepts changes of one or ten, then reduces the result until both fish costs and the 99-copy ownership limit fit. [Selection and quantity][choose], [count helper][count].

## [31743] Confirmation performs separate writes

On confirmation, the handler clears the cursor's chosen flag, calls `Item_Add` for the received quantity, and then removes each fish payment. It does not test the insertion result before taking payment. The removal helper multiplies each recipe quantity by the selected quantity and passes a byte-sized count to `Item_Remove`. [Confirmation][confirm], [payment helper][take].

This is source control flow, not a demonstrated way to lose fish in ordinary play. The preceding affordability and ownership checks constrain normal quantities. No full-inventory failure, altered recipe or edited-count transaction was reproduced. The exchange code does not write the saved best-catch lengths; those records have a separate [catch path](mechanics.md#31731).

## [31744] Rank gifts at the fisherman

`Area_GrantFishermanRankReward`, at RAM `0x801F2E48` in the area-114 overlay, switches on the stored fishing rank. Once this reward event has been reached, the checked branches are:

| Rank | US score threshold | Reward and repeat check |
| --- | ---: | --- |
| 0-9 | Below 7,000 | No item reward |
| 10 | 7,000 | Three Ding Frogs; event flag `0x96` prevents another grant |
| 11 | 9,000 | One Master's Rod; flag `0x97` prevents another grant. This branch also grants the frogs if `0x96` is clear |
| 12 | 9,500 | Fountain Pen, provided that vital item is absent; may also grant the earlier items as described below |

These thresholds come from the [US rank table](index.md#31702); they do not by themselves establish when the NPC offers the event. Item IDs are accessory 45 for Ding Frog, accessory 51 for Master's Rod and vital item 15 for Fountain Pen. [Reward function][reward], [item identifiers][item].

## [31745] Earlier rewards and insertion results

At rank 11, an existing rod flag returns before checking frogs. At rank 12, an existing Fountain Pen takes the no-reward branch immediately. Otherwise the function adds the pen, then checks the rod flag. It checks the frog flag only inside the missing-rod branch. Thus a normal first claim at rank 12 can receive all three rewards, but arbitrary edited flag combinations do not receive a general repair of every missing gift. [Exact branches][reward].

The ordinary item additions and the vital-item addition have unchecked return values. Frog and rod flags are set after their respective calls. The pen's repeat check instead asks whether the vital item is held. Full-inventory outcomes and repeat interactions need retail observation; the source alone does not establish that every attempted grant succeeds. [Reward writes][reward], [vital-item insertion][vital].

The Fountain Pen's skill-transfer effect is documented separately under [Skill Notes](../combat/learning.md#31286). Receiving it and using it are different paths.

## [31746] Stored rank and the postgame gate

`Fishing_DrawRank` calculates the total score and writes the selected rank to `g_FishingRank`. The save declaration places that byte at `SaveData + 0xC14`; its US RAM alias is `0x801454EC`. The reward receiver reads this stored byte without recalculating the score. Directly changing catch records therefore should not be described as a proven immediate reward unlock. [Rank writer][rank], [save field][save], [RAM alias][symbols], [receiver][reward].

Area 114's second setup chain tests event flag `0x92` and possession of vital item `0x0F`. The shared setup dispatcher identifies test `0x0C` as `Game_TestEventFlag` and test `0x0D` as `Game_HasVitalItem`; `F1` selects the failed-test branch. This connects NPC setup to an event flag and the pen check, but the flag's complete ending/load producer and the final callback dispatch remain unresolved here. [Area setup bytes][reward], [test table][tests], [branch interpreter][setup], [test implementations][scenario-tests].

ElectroSpecter's [Fishing FAQ][faq], final version dated April 19, 2007, describes the fisherman west of Steel Beach and a cleared-game requirement. It credits Gohanfan01 and DavidK5 for rod/lure details, DavidK5 for the pen reward and ZC Liu for its vital-item behavior. SuperCheats preserves the document; ElectroSpecter wrote it. The FAQ groups the rod and lure reward at 9,000 points, while the checked receiver has a separate rank-10 frog branch. Its lower-rank thresholds also differ from the US table. These are source differences, not demonstrated regional changes.

## [31747] Remaining checks

Trace the producer of flag `0x92`, the NPC callback and every rank-refresh caller; observe full inventory and skipped-rank claims in the identified original version; then compare PAL and PSP behavior. The available source and preserved player account do not complete those checks.

Related: [fishing index](index.md), [catching mechanics](mechanics.md), [ordinary shops](../items/shops.md), [finding register](../research/index.md#32502), [master index](../master-index.md).

[project]: https://github.com/raulcorreia7/bof3-decomp
[item]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h
[tables]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/data.c#L933-L1014
[shop]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/05/area030_05.c
[blocked]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/05/area030_05.c#L497-L528
[choose]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/05/area030_05.c#L112-L238
[confirm]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/05/area030_05.c#L241-L268
[take]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/05/area030_05.c#L689-L708
[count]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_count.c
[reward]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area114/13/area114_13.c
[vital]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_vital.c
[rank]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L7224-L7251
[save]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h#L159
[symbols]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/symbols/exe+slus_004_22.toml
[tests]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/task/actor_owner_run.c#L2605-L2623
[setup]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_setup_script.c
[scenario-tests]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/progress/game_scenario_tests.c
[faq]: https://www.supercheats.com/playstation/walkthroughs/breathoffire3-walkthrough03.txt
