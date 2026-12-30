# [31814] Village Entry and Story State

These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. The world-map prompt, item-menu warp and childhood story use separate handlers. No game, save or original message bank was loaded.

## [31815] Flower-ring prompt and Tiara menu route

`Game_WorldMapRequest` first requires `AREA_LOAD_FLAG_WORLD_MAP`. Pressing the configured `WORLD_INPUT_ENTER` button on cell code `0xAE` selects scene event `0x37` (55). It does not count the Tiara in that branch. `WorldMap_RunFairyEntry` then counts ordinary-category item `ITEM_FAERIE_TIARA` and selects prompt message `0x21` when present or `0x20` otherwise. [World-map request][request], [prompt handler][prompt], [item identifier][item].

The shared world-area answer helper sets scene step 2 for choice index zero and clears the message request. Its name, `UI_MessageClearOnCancel`, does not establish the wording of that choice. Scene step 1 otherwise clears the event after the message ends; step 2 requests village entry. Area 151 registers this answer helper at step-table entry 0. The precise message-bank choice record remains unverified. [Answer helper][answer], [area table][area151], [scene steps][prompt].

Both this entry handler and `Menu_Item_UseFaerieTiara` scan event flags **255 down to 246**. The destination begins at area 185 and decreases with the scanned flag. Therefore:

| Saved flag state | Selected area |
| --- | ---: |
| Highest set flag is `f`, for `246 <= f <= 255` | `f - 70` |
| No flag in that range is set | 175 |

For example, flag 246 selects area 176 and flag 255 selects area 185. This uses the highest set flag, rather than the number of set flags. The [construction reference](mechanics.md#31832) documents their progression writers. The culture-related flag 245 is outside this scan. [Prompt selection][prompt], [menu selection][tiara].

Both routes store the current fixed-point X/Y and area in `return_point`. The prompt directly requests cell `(67,22)` facing down-right. The menu helper instead writes a byte destination to `g_MenuWarpAreaId`; `Game_MenuReturn` consumes that value, requests the same position/facing, then clears it. Its camp-request branch has priority over this warp branch. These writes do not set `return_point.pending` or save the party's current facing. [Prompt][prompt], [menu writer][tiara], [return consumer][return], [return-record distinctions](../maps/transitions.md#30946).

The menu's [item predicate](../items/index.md#31309) requires cell code `0xAE` for the Tiara. That numeric cell test is separate from a complete list of flower-ring map locations.

## [31816] Why ordinary Tiara use preserves its quantity

The Tiara is ordinary item ID **87**. Its item row has `ITEM_STORY_ITEM`, `ITEM_UNSELLABLE` and `ITEM_TARGET_BOTH`; its command byte is `0x20`, selecting `Menu_Item_UseFaerieTiara`. This story-item path calls the handler without opening the ordinary character target picker. [Item row][row], [command/handler table][commands], [item-screen caller][choose].

The handler adds one Tiara through `Item_Add`, prepares the warp and returns zero. On that successful return, `Menu_ItemsChooseItem` decrements the selected quantity through `TIMER_EXPIRED(*pair)`; the macro is `--quantity == 0`. In the normal owned-stack case where insertion succeeds, the addition and deduction cancel. The menu route's local addition is therefore not evidence of an extra permanent Tiara. [Handler][tiara], [shared quantity arrays][add], [caller][choose], [macro][macros].

The handler does not test `Item_Add`'s return value. At an existing quantity of 99, that helper caps at 99 and returns false before the caller's deduction. This source branch does not establish safe or identical behavior for every edited inventory, stale slot or regional release.

## [31817] Childhood scene flags differ from management access

Henry LaPierre's preserved North American guide describes receiving the Tiara after the lighthouse sequence, entering a flower ring and agreeing to wait at the beach. Gilles Guerrini is credited for its formatted adaptation, hosted by Geocities.ws. Almar's separate [Chapter 2][almar] gives the same player route. These guides do not establish binary flags. [LaPierre, chapters 25-26][lapierre].

The checked source distinguishes these records:

| Flag | Source writer and interpretation |
| --- | --- |
| Rhapala scenario row, bit `0x2C` | `Scene_RunBeaconLight` gives one Tiara when substep 22 observes script variable 0 equal to `0x49` |
| Angel Tower scenario row, bit 0 | `Scene_RunDolphinIntro` sets it when its ending script condition is reached |
| Angel Tower scenario row, bit 1 | `Scene_RunDolphinBattle` sets it immediately after requesting `BATTLE_ENC_DOLPHIN` |
| Angel Tower scenario row, bit 2 | `Scene_FairyVillageDolphinRun` sets it after the later sleep/stream sequence |

[Tiara grant][grant], [intro writer][intro], [fight request][battle], [later scene][later], [scenario IDs][scenarios]. Bit 1 is already set when the fight starts; its write alone is not proof of victory.

In area 175, the childhood beach trigger requires bit 0 set, bit 1 clear, integer X `24..45` and Y `32..36`. It selects scenario step 2. Re-entering the hut with bit 1 set and bit 2 clear selects scenario step 3 instead. The nightfall answer selects substep 3 for choice zero or substep 2 otherwise; these are scripted continuations, not a real-time wait measured by village battle anchors. [Trigger rectangle][trigger], [entry branches][enter], [answer callback][night].

Village management has the separate adult-scenario gate described in [31834](mechanics.md#31834): `SCENARIO_ADULT_DAUNA` is 8. The [initializer gate][init] does not equate that threshold with any of the childhood bits above. The complete message-bank wiring, all story prerequisites, localized choice wording and PSP/regional behavior remain open.

Related: [village state](state.md#31847), [gift counts](gifts.md), [nickname answer paths](jobs-and-names.md#31868), [research register](../research/index.md#32502), [master index](../master-index.md).

[request]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_action_requests.c#L233-L260
[prompt]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/worldmap/world_map_run_fairy_entry.c#L13-L58
[answer]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/shared/UI_MessageClearOnCancel.inc.c#L5-L10
[area151]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area151/13/area151_13.c#L296-L308
[item]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h#L391-L400
[tiara]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_item_use.c#L291-L324
[return]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_update.c#L320-L345
[row]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1055
[commands]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/new_game_characters.c#L825-L867
[choose]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_start_items.c#L250-L280
[add]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_add.c#L6-L55
[macros]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/gameui.h#L185-L195
[grant]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena06/00/battle_28.c#L369-L382
[intro]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena07/00/scene_frame.c#L1225-L1261
[battle]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena07/00/scene_frame.c#L1457-L1463
[later]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena07/00/fairy_village_dolphin.c#L24-L64
[scenarios]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/scenario/flags.h#L18-L22
[trigger]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena07/00/scenario_triggers.c#L541-L548
[enter]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/scenario/scena07/00/scene_frame.c#L1192-L1208
[night]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/shared/Fairy_Answers.inc.c#L1-L9
[init]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/shared/Area_FairyVillageDisarmReturn.inc.c#L1-L11
[lapierre]: https://www.geocities.ws/gillou.geo/Bof3Walk.html
[almar]: https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiii/fullplaythrough/chapter2/
