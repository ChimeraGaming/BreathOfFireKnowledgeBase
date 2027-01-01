# [31803] Gift Workers and Battle Counts

Gift rewards use each worker's saved battle anchor. These notes extend the [short gift summary](mechanics.md#31829) with its full threshold table and surrounding callers. Source scope: Raúl Correia and contributors' USA PlayStation `SLUS-00422` reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. No original game or save was run.

<!-- illustration:bof3-village-reward -->
![A fairy stands beside the party while a message reads You got a Life Shard.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5HW6587l8fBbfq1xxTcxn2lEBc6wPt37NdTYn_8-Q1YWA_IiXq5OStc0x3TRbEYNNARG0Sb35VehBQuoX-Jsb3LQFiR8IrEBG05hfACbB5G4f0lCh3cO_7KUFpJxJ5dn29mIKzpFD34ZjNZS3gvdI7tgQea6CTsdJn4q_ftti_lKF6SBN4uVc9B1a/s1440/ULES00193_01085.jpg)

*The message confirms that a Life Shard was received. It does not show the saved counter or reward-selection calculation.*

Guide image labeled ULES00193; executable revision unverified. Capcom (game image); SLTE (guide); ArrPeeGeeZ / Blogger (host). Capturer not separately named. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-faerie.html).
<!-- /illustration:bof3-village-reward -->

<!-- illustration:bof3-pu2014-village-gift -->
![The message says that スピリットリング was received, in the same room of the Faerie Village.](https://stat.ameba.jp/user_images/20140913/19/pu2014/d2/4a/j/o0480027213065420016.jpg)

*The message says that スピリットリング was received, in the same room of the Faerie Village.*

Japanese PSP version. Capcom (game imagery); pu2014 (BOF3\_プレイ日記13\_青年期ラスダンへ). [Source](https://ameblo.jp/pu2014/entry-11924420426.html).
<!-- /illustration:bof3-pu2014-village-gift -->

[Counting](#31804) | [Reward windows](#31805) | [Worker anchors](#31806) | [Inventory failure](#31807) | [Data and checks](#31808) | [Community comparison](#31809) | [Gaps](#31810)

## [31804] The counter advances on battle entry

`Game_UpdateField` increments the saved `u32 battle_count` when it handles `GAME_REQUEST_BATTLE`, after selecting the entrance mode and before the battle result exists. It is not a victory-award counter. Successful [escape](../combat/encounters-and-escape.md#31271) takes the reload/write-back route; the inspected result module does not subtract this increment. [Entry writer][entry], [result module][result].

This supports Vg65's [earlier player explanation][vg65] that escaped battles count. It does not make every world-map exclamation mark a counted battle: the increment belongs to the actual request branch. Complete scripted exceptions and replacement of state when an older save is loaded need separate treatment.

The [inn's battle-record reader](fortune-and-records.md#31875) displays the same saved word used by gift anchors. [Fahl's resting streak](../characters/field-recovery.md#31121) is a different counter.

## [31805] The full reward windows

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

## [31806] Progress belongs to a worker

The entry helper copies byte 5 of its UI record into the scene selection. `Fairy_GrantGift` uses that selected saved job's `progress_anchor`, rather than a shared room timer. Successful collection stamps only that job's anchor with the current battle count. Other workers can therefore remain on different reward windows. [Entry helper][start], [grant][grant], [job layout](state.md#31843).

Assignment changes stamp the moved job's anchor, while room-setting changes can reset matching jobs as described under [room settings](merchants.md#31886). Returning to the village is not itself the gift-reset write. Use the [job/actor mapping](jobs-and-names.md#31861) when distinguishing a saved worker from its visible actor.

## [31807] Inventory failure has its own message step

The three handlers are Grant, End and Items Full. Grant starts the received-message path before calling `Item_Add`. A false return advances to step 2 without resetting the anchor; once the message request becomes idle, Items Full starts the full-inventory message and backs the step to End. End waits for idle before clearing the scene and resuming the actor. [Grant and continuations][flow], [handler table][steps].

The item helper returns false for an existing stack already at 99 or when it cannot find a free slot for a new item. Here the requested quantity is one. A failed insertion preserves the anchor, but a later interaction can select another reward if additional battles have passed. [Inventory helper][add], [threshold selection][grant].

## [31808] Data layout and calculation limits

`FairyGift` is four bytes: a `u16` minimum at offset 0, item index at 2 and category at 3. Its declared count is 20 and stride is `0x04`. These are source table records, not save offsets or a located disc span. [Structure][layout], [count/stride][constants].

The grant function reads elapsed battles, the selected row and inventory results. It makes no direct roster-stat or RNG call. Its unsigned battle subtraction is not a validated range check for edited anchors. The selected grant path contains no port-specific alternate reward formula. The separate native vital-item guard in `Item_Add` is for category 4; the unmodified gift rows use only categories 0 and 3. This does not certify arbitrary edited categories or indices. [Grant][grant], [item helper][add], [IDs][ids].

## [31809] Earlier reports agree in part and differ in part

RRPG's [Japanese gift section][rrpg] lists the same narrow 7/77 windows and the 201/500 ring thresholds, and describes separate progress for each worker. Its localized names remain separate from the US source identifiers above.

Vg65's [comment][vg65] describes counting starts, including escapes, and the Coupons exception to Swallow Eye. Those points fit the selected source paths. Its broader staffing advice was not independently checked.

u/guiguipvn's [original count report][report] instead gives Shaman's Ring after 144 counted battles and Spirit Ring after 396. That differs from the pinned table's 201 and 500 minima. The post does not establish a platform, revision or identical starting anchors. No cause for the discrepancy, or correction to that player's experiment, is established here.

A [later reply][later] by an account now shown as deleted reports still receiving Shaman's Ring beyond 396, then obtaining Spirit Ring at 500 or more. This supports the pinned Spirit Ring boundary, but supplies no identified revision, saved anchors or controlled count log. It is a separate report, not an amendment by u/guiguipvn.

## [31810] Credits and remaining gaps

Raúl Correia and contributors supply the code and declarations. RRPG, Vg65, u/guiguipvn and the later deleted-account reply supply separately credited player accounts; Reddit hosts the discussions. The source paths below connect the gift interaction, ordinary rest helpers and saved counters. Arbitrary edited state, complete story callers and regional/PSP comparisons remain open.

Other displayed records already have separate producer notes: [earned Zenny](casino.md#31898), [chests/search](../scripting/flags.md#32028) and [fishing sessions](../fishing/mechanics.md#31731). Their units should not be inferred from the inn's message labels.

## [31811] The gift prompt selects setup chain 3, then callback 5

`Fairy_SetLabelRoomType7` gives every gift worker message selector `0xC003`. The high bit directs `Actor_StartMessage` to the area's setup-list entry `selector & 0x0FFF`, which is entry 3. This is a setup-chain index, not the gift scene mode or the callback index. [Worker label][giftLabel], [message entry][actorMessage].

The checked village area modules **175 through 185** give that entry two type-`0xD` records: `D0 00 FF FF` sets the temporary message to `0xFFFF`; `D0 08 80 05` sets callback index 5. The former keeps this setup-only prompt from opening an ordinary dialogue message. `Actor_StartMessage` restores the actor's original `0xC003` selector before returning. [Area 175 chains][chains175], [area 176 offset-based list][chains176], [areas 177-184 representative][chains177], [area 185 chains][chains185], [record consumer][callbackRecord].

Once a message request is no longer active, `Actor_EndInteraction` dispatches a pending callback. The restored selector's `0x4000` bit chooses `Scene_DispatchObject`; table entry 5 is `func_801F1444`, identified by the overlay symbols as `Fairy_StartGiftScene`. That helper retains the actor, selects scene mode **21**, and uses byte 5 of the actor record as the selected saved-job index. The scene table then selects `Fairy_RunGiftScene`, whose first step is the grant routine. [Interaction completion][actorEnd], [scenario dispatch][dispatch], [object dispatch][objectDispatch], [callback and scene tables][sceneTables], [name/address mapping][symbols], [entry helper][start], [grant steps][steps].

These are three separate selectors: setup **3**, callback **5**, scene **21**. No battle increment, reward roll or gift-anchor reset occurs in these selected dispatch helpers. Ordinary grant success still performs the per-worker reset described in [31806](#31806).

## [31812] Resting does not reset this gift count in the checked helpers

`Shop_RestoreParty(0)` handles camping and mode 1 handles inn recovery. Neither writes `battle_count` or any village job anchor. Its conditional streak reset concerns `master_battle_streak`, the separate Fahl counter. `Scene_RunInn` calls `Char_RebuildPartyStats` in its two sleep sequences; that routine handles joined characters, not village anchors. [Shop recovery][rest], [scene state machine][sceneRest], [character helper][partyRest], [rest callers and differences](../characters/field-recovery.md#31121).

Thus a rest in these paths does not mean starting gift preparation again. Assignment changes, relevant room-setting changes and successful collection are distinct anchor writes. This does not settle every story-driven rest, village re-entry side effect or externally changed save.

## [31813] Saving and loading carry both sides of the subtraction

The saved `u32 battle_count` is at payload offset `0x754`. The 60 eight-byte job rows begin at `0xCF0`; each row's `u32 progress_anchor` is at row offset `+4`. Both belong to the same `0x10B0`-byte `SaveData`. `SAVE_BuildSlotImage` copies that entire block into the save image; `SAVE_RunLoadVerify` copies the same block back into `g_SaveBlockBytes`, an alias of the start of `g_SaveData`. [Save declarations][saveFields], [job layout](state.md#31843), [save writer][saveWriter], [load reader][loadReader], [alias][saveAlias], [copy length][saveLength].

For an accepted save, this path restores the saved battle count **and** saved worker anchors. Unsaved post-save battles are therefore absent from this stored gift history. This is a source-defined serialization relationship, not a tested memory-card export or a guarantee about later area-entry calculations. Frame, payload and editor origins remain separate in the [save reference](../save-data/index.md).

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
[later]: https://www.reddit.com/r/breathoffire/comments/mky18p/comment/ljly44v/
[giftLabel]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L64-L68
[actorMessage]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_wander.c#L351-L392
[actorEnd]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_wander.c#L395-L424
[chains175]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area175/13/area175_13.c#L638-L666
[chains176]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area176/13/area176_13.c#L50-L67
[chains177]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area177/13/area177_13.c#L63-L87
[chains185]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area185/13/area185_13.c#L106-L130
[callbackRecord]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_scroll_route.c#L11-L38
[dispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_scenario_update.c#L11-L21
[objectDispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/scene/scene_object.c#L4-L7
[sceneTables]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L713-L768
[symbols]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/symbols/emi+etc+commu00+00.toml#L49-L58
[rest]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_save_slots.c#L18-L48
[sceneRest]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/scene/scene_run_inn.c
[partyRest]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_rebuild_stats.c#L7-L45
[saveFields]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h#L148-L190
[saveWriter]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_save_slots.c#L50-L113
[loadReader]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_load_game.c#L265-L315
[saveAlias]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/match/bss_aliases.h
[saveLength]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save.h#L22-L26
