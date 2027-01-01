# [31120] Resting and Field Recovery

Camp recovery, paid inn recovery, scripted rests and field spells have separate consumers. These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. They extend the [battle healing/Guts reference](../combat/healing-and-hp.md), without a retail run or regional/PSP comparison.

[Recovery helpers](#31121) | [Rest callers](#31122) | [Willpower](#31123) | [Field point helpers](#31124) | [Field spells](#31125) | [AP deduction](#31126) | [World-map report](#31127) | [Sources and gaps](#31128)

## [31121] Three recovery paths

<!-- illustration:bof3-rpgfan-camp -->
![Nina, Rei, Ryu and Momo rest around the campfire beside the tent.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-025.jpg)

*Nina, Rei, Ryu and Momo rest around the campfire beside the tent.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-camp -->

<!-- illustration:bof3-kiroe-camp -->
![ニーナ (Nina), リュウ (Ryu), レイ (Rei) and モモ (Momo) sit around the campfire. The line says that ティーポ (Teepo) used to want to go there too.](https://cdn-ak.f.st-hatena.com/images/fotolife/k/kiroe/20171029/20171029184256.jpg)

*ニーナ (Nina), リュウ (Ryu), レイ (Rei) and モモ (Momo) sit around the campfire. The line says that ティーポ (Teepo) used to want to go there too.*

Japanese version; photo of the screen. Capcom (game imagery); きろえつれづれ (ブレスオブファイア3プレイ日記). [Source](https://kiroe.hatenablog.com/entry/2017/10/29/190042).
<!-- /illustration:bof3-kiroe-camp -->

<!-- illustration:bof3-kiroe-171112-6-japanese -->
![In the tent, リュウ (Ryu) looks at the sleeping ペコロス (Peco) and finds that he cannot settle down without seeing that face. ガーランド (Garr) stands beside them.](https://cdn-ak.f.st-hatena.com/images/fotolife/k/kiroe/20171112/20171112213144.jpg)

*In the tent, リュウ (Ryu) looks at the sleeping ペコロス (Peco) and finds that he cannot settle down without seeing that face. ガーランド (Garr) stands beside them.*

Japanese PSP version; photo of the screen. Capcom (game imagery); きろえつれづれ (ブレスオブファイア3プレイ日記). [Source](https://kiroe.hatenablog.com/entry/2017/11/12/214824).
<!-- /illustration:bof3-kiroe-171112-6-japanese -->

<!-- illustration:bof3-capcom25-camp -->
![Peco, Nina, Rei, Ryu, Momo and Garr rest around the campfire. The picture moves.](https://cdn.capcom-unity.com/capcom-unity.com/user/nukacola/breath_of_fire/7f2f917ea845abdee575b21884c90958.gif)

*Peco, Nina, Rei, Ryu, Momo and Garr rest around the campfire. The picture moves.*

Capcom USA article image; platform and revision not stated. Capcom (game imagery); Patrick Kulikowski, Capcom USA (article and host). Capturer not named. [Source](https://news.capcomusa.com/2018/04/03/breath-of-fire-looking-back-at-25-years).
<!-- /illustration:bof3-capcom25-camp -->

| Inspected helper | Camp `Shop_RestoreParty(0)` | Inn `Shop_RestoreParty(1)` | `Char_RebuildPartyStats` |
| --- | --- | --- | --- |
| Persistent records visited | Eight slots, no joined test | Eight slots, no joined test | Eight slots, only records with party flag bit 0 |
| Fatigue | Preserved | Cleared | Cleared |
| Current HP/AP | Filled to rebuilt maxima | Filled to rebuilt maxima | Filled to rebuilt maxima |
| Current willpower | Preserved | Copied from derived stats before this rebuild | Copied from derived stats after rebuild |
| Status writes | Clear low-HP bit | Clear Confusion, Poison and low-HP bits | Set status word to zero |
| Inoculations | Cleared | Cleared | No explicit clear in this helper |

The mode is tested through its low byte. Both shop modes rebuild derived stats and fill HP/AP. Thus camping fills the existing fatigue-reduced maximum; it does not remove that reduction. The joined-record helper also refreshes the active character copies through the field-order mapping. These exact writes should not be replaced by a universal claim that every rest cures every status or resets every counter. [Shop helper][restore], [joined-record helper][joined], [stat rebuild][rebuild].

The shop helper can also reset Fahl's battle streak in either mode: master bit 4 must be met but not apprenticed, and the streak must still be below 30. It does not clear a streak already at 30 in this branch. This is one consumer of the [Fahl requirement](../masters/index.md#31604), not all of its event prerequisites. [Streak gate][restore], [master ID][masters].

## [31122] Which caller chooses a recovery mode

`Shop_CampRestWaitFade` calls `Shop_RestoreParty(0)` after its window effect becomes idle. `Menu_InnRestAskSave` calls mode 1 before the morning save question. Saving is a subsequent operation; that question is not the HP-restoration call. [Camp caller][camp], [inn caller][inn].

The paid inn choice checks the wallet against `10 * g_ShopStockParam`, then deducts that amount directly when choice 0 is confirmed. `Scene_RunInn`, a separate scene state machine, instead calls `Char_RebuildPartyStats` in both of its sleep sequences. Its local routine contains no price deduction. That does not prove every caller reaches it without an earlier payment or story check. [Paid choice][price], [scene paths][scene].

The camp-rest entry also checks scene event flag **119 decimal (`0x77`)**. If already set, it branches to a message state before the fade/recovery sequence. Otherwise its set operation has a Desert of Death scenario/flag exception. The flag's [camp-return uses](../maps/transitions.md#30946) are separate; this is not proof that every scripted camp has the same restriction. [Entry gate][campGate].

## [31123] Current, derived and base willpower

`Character.willpower` is a byte separate from `stats.willpower` and `base.willpower`. Moxa item 31 dispatches to `Item_AddWillpower`, which adds one to **base and derived** willpower through the ordinary 99-cap helper. It does not write current willpower. Lion's Belt adds 10 to derived willpower for each equipped accessory processed. [Character fields][layout], [Moxa ID][itemIds], [Moxa handler][moxa], [item dispatch][itemUse], [command table][itemTable], [accessory consumer][accessory], [cap helper][willcap].

`Char_RebuildStats` copies base stats and reapplies equipment, master, fatigue and inoculation effects, but does not assign current willpower. Consequently a stat rebuild alone does not refill the current byte after [Guts halves it](../combat/healing-and-hp.md#31258). Camping also leaves that byte alone. The inspected inn and scene helpers perform explicit assignments; note their different ordering in the table. [Rebuild][rebuild], [rest assignments][restore], [scene recovery][joined].

second_advent's reply to Clankgun72 distinguishes Moxa's base change from current willpower, and describes retaining a rested Lion's Belt boost after removal. These selected writers explain that reported separation: derived changes and current refills are not the same operation. Complete equipment-menu and individual bed/reset flows were not reproduced. The previously readable discussion was inaccessible on the latest retry. [Original discussion, post 3][guts].

## [31124] Field HP/AP restoration has a zero-amount convention

`Char_HPRestore` chooses persistent character data when the mode's low byte is zero, or an active member's character copy otherwise. It returns false immediately when current HP equals maximum HP. Otherwise it adds through the unsigned 16-bit field and clamps using the wrapped halfword; an amount whose low sixteen bits are zero requests full HP. For ordinary calls, this is how the menu requests a full recovery. [HP helper][hp].

It clears `STATUS_LOW_HP` when resulting HP is at least `floor(maximum_HP/4)`. It does not clear fatigue or KO. This low-HP flag is separate from fatigue's reduction of maximum HP. `Char_APRestore` has the analogous amount-zero/full convention. These routines do not supply a general bounds guarantee for arbitrary edited indices or overflowing amounts. [HP/AP helpers][hp], [AP and current-willpower helper][ap], [fatigue](index.md#31105).

## [31125] Selected spells differ outside battle

Let `I` be the caster's **persistent derived Intelligence**. The inspected field handlers use the following requests:

| Field spell | Requested HP |
| --- | --- |
| Heal | `floor((I+100)/5)` |
| Rejuvenate | `floor((I+100)*40/100)` |
| Restore | Full HP through amount 0 |
| Vitalize | The Rejuvenate expression for each selected member |
| Vigor | `floor((I+100)*120/100)` for each selected member |
| Cure | Full HP plus clearing Confusion and Poison |

The field calculator does not apply the recipient's Holy byte or damage variance in these handlers. Restore and Cure therefore differ from their [battle formula consumers](../combat/healing-and-hp.md#31253). The field Cure mask is also narrower than the battle ailment mask. [Field handlers][spell], [field Cure][fieldCure], [handler table][table].

For example, the table's full-HP Restore request is not the battle Power-120 result at the same Intelligence. This is a source distinction, not proof of every menu or regional presentation.

## [31126] Field spell AP is deducted after the result

`Menu_Ability_Use` first chooses the caster record and checks its AP against `Char_AbilityGetCost(...,0)`. It dispatches the selected handler, then deducts AP only for returned codes 1 or 5. The ordinary HP handlers return 4 for no change and 1 for a changed target; party handlers combine target results. A failed/no-effect attempt is therefore distinct from a successful restore in this path. [Dispatcher][dispatch], [HP handlers][spell].

Both inspected player-menu callers pass record mode 0. Single-target selection maps caster and target directly from field party order through `g_CharSlot`. The group branch instead leaves target iteration to the party handler. These observations do not certify every script caller or edited ability ID. [Single-target caller][uiSingle], [group caller][uiGroup].

## [31127] Red Herring's world-map healing report

Red Herring reports that a non-Ryu leader can miss an all-party field heal on the world map, with Ryu potentially represented twice. The pinned source exposes the relevant mismatch: the group handlers choose targets from `g_Game.members[index].character_index`, while the single-target menu maps field-order IDs directly. The checked single-actor spawn branch seeds slot 0 with Ryu's character and index. [Original report][bug], [group handlers][spell], [single-target mapping][uiSingle], [spawn][spawn].

That corroborates a difference between the namespaces, without a fresh reproduction or complete trace of every intervening copy/reorder path. It does not establish that every world-map party order fails, or that a native port retains the report. The original report and researcher retain credit.

## [31128] Credits and remaining gaps

RRPG's [camp/basic rules][rrpg], Henry LaPierre's preserved [Camp section][lapierre], and José Ricardo Fortes da Silva/Ash_Riot's [camp instructions][ash] separately distinguish camping from inn recovery of reduced maximum HP. LaPierre's edition credits Gilles Guerrini for its Word-format adaptation; Revolution Arena posts Ash_Riot's text under Markus Norat's page byline. Their player guidance does not establish binary offsets or all scripted-rest behavior.

The source and original researchers are credited beside the claims. The joined-record copy uses `ReadU8`; its matching macro directly indexes the table, while nonmatching bounds helpers have separate behavior. Do not infer retail safety from a native fallback. [Copy][joined], [matching definitions][bounds].

Still open: every bed/script caller, complete camp exceptions, field-effect targeting/history, original reproduction of the world-map report, arbitrary edited values and other regional/PSP builds. No original game files or upstream runtime were used.

[Characters](index.md) | [Battle healing](../combat/healing-and-hp.md) | [Camp returns](../maps/transitions.md) | [Master index](../master-index.md)

[restore]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_save_slots.c#L18-L48
[camp]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_inn_rest.c#L194-L203
[campGate]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_inn_rest.c#L86-L119
[inn]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_inn_save.c#L279-L299
[price]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_inn_save.c#L105-L163
[scene]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/scene/scene_run_inn.c
[joined]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_rebuild_stats.c#L7-L45
[rebuild]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_apply_master.c#L77-L146
[accessory]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_apply_accessories.c#L5-L38
[moxa]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_item_use.c#L174-L190
[itemUse]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_item_use.c#L332-L337
[itemTable]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/new_game_characters.c#L826-L866
[willcap]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_modifiers.c#L130-L145
[hp]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_modifiers.c#L35-L59
[ap]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_modifiers.c#L62-L107
[spell]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_camp_screen.c#L190-L288
[fieldCure]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_camp_screen.c#L322-L336
[dispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_camp_screen.c#L341-L379
[table]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/new_game_characters.c#L815-L824
[uiGroup]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_start_skills.c#L276-L288
[uiSingle]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_start_skills.c#L382-L395
[spawn]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/battle/game_battle_start.c#L563-L603
[layout]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h#L267-L282
[masters]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h#L166-L184
[bounds]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/bounds.h#L16-L35
[bug]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Technical/Bugs/World%20Map%20Heal.md
[guts]: https://gamefaqs.gamespot.com/boards/196817-breath-of-fire-iii/73551708
[rrpg]: https://rrpg.jp/breath_of_fire_3/basic.html
[lapierre]: https://www.geocities.ws/gillou.geo/Bof3Walk.html
[ash]: https://revolutionarena.com/english/breath-of-fire-iii-complete-walkthrough-step-by-step-guide/
[itemIds]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h#L334-L342
