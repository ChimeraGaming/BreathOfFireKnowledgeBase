# [31880] Merchant Stock and Room Settings

Fairy merchants reveal a prefix of a fixed catalogue. Their saved room level controls how many entries are available; it does not generate a new random inventory. These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. No original game or save was run. [Source project][project].

<!-- illustration:bof3-gameplay-01086 -->
![A faerie who runs a shop greets Momo and Ryu in one of the village rooms and says that she has nothing but the best.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEghZu8TwBHYQFkuzhpRbEbACu4lQAOOnHDvjp1LCrRqK4rBdUMXj2VmKy_ulHBZAuaYIULfiVuVODA5uPMlHM6eplX5E3X5rWRR6CZ3w-gGWLd2DdOXMpd_6QKCXEMLkq--XRoCEuSsVNBUHsRHE8ZmK5WYJ8J-dvRdxRab9W0cNoltNKMWPtoH4iE6/s1440/ULES00193_01086.jpg)

*A faerie who runs a shop greets Momo and Ryu in one of the village rooms and says that she has nothing but the best.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-faerie.html).
<!-- /illustration:bof3-gameplay-01086 -->

<!-- illustration:bof3-pu2014-village-room -->
![A faerie in the village room tells Momo, Ryu and Garr to sort their belongings and come back, because they are carrying too much.](https://stat.ameba.jp/user_images/20141116/07/pu2014/dd/02/j/o0480027213130498204.jpg)

*A faerie in the village room tells Momo, Ryu and Garr to sort their belongings and come back, because they are carrying too much.*

Japanese PSP version. Capcom (game imagery); pu2014 (BOF3\_プレイ日記18\_レベル上げとレアアイテム). [Source](https://ameblo.jp/pu2014/entry-11952839257.html).
<!-- /illustration:bof3-pu2014-village-room -->

## [31881] Six catalogues from two settings

Merchant is room type 5. Its subtype selects Weapons, Items or Handyman, while style selects Speed or Ability. The management menu's text rows and option tables establish this ordering; these are separate saved bytes. [Menu labels and rows][labels], [option renderer][options], [room fields](state.md#31844).

The first merchant worker receives shop stock ID `17 + 2*subtype + style`. This selects six existing rows in `g_GameShopStock`:

| Subtype | Style | Stock ID | Eleventh entry |
| --- | --- | ---: | --- |
| 0: Weapons | 0: Speed | 17 | Ice Halberd |
| 0: Weapons | 1: Ability | 18 | Ouroboros |
| 1: Items | 0: Speed | 19 | Balance Ring |
| 1: Items | 1: Ability | 20 | Diamond Ring |
| 2: Handyman | 0: Speed | 21 | Soul Gem |
| 2: Handyman | 1: Ability | 22 | Hidden Dagger |

Each source row contains eleven category/index pairs in a fixed order. The Weapons rows also contain armor; the label is not an item-category filter. Speed and Ability choose different catalogues as well as affecting development time. [Stock selector][selector], [six rows][stock].

## [31882] Room level becomes the visible count

`Fairy_StockShopFromJob`, at overlay RAM `0x801F12C8`, resolves the actor's saved job row, converts assignment `1..8` to room index `0..7`, and copies that room's level into the selected stock row's `item_count`. It does not rewrite the eleven item references. The shared scene-object table includes this callback at index 10; the dispatcher passes the actor record. [Stock-count callback][count], [shared table][callbacks], [dispatcher][dispatch].

The ordinary shop selects `g_GameShopStock[args[1]]` and uses its leading count for list traversal. A count of four therefore exposes the first four entries, rather than four randomly chosen entries. The catalogue rows are shared runtime data; the saved room record separately holds subtype, style, level and timer. These source relationships do not complete every interaction-script or duplicate-shop opening trace. [Shop selection][shop], [stock-panel and cursor consumers][shop-list], [saved room layout](state.md#31844).

## [31883] Culture limits the prefix

The [merchant progression routine](mechanics.md#31826) initializes a zero level to one. In normal states it stops development at `culture + 4`, with culture capped at seven elsewhere. Thus culture zero allows four entries and culture seven permits all eleven. The first stock-count callback and every later interaction still need their normal caller state; a room byte alone is not proof that a shop screen has refreshed. [Progression][progress], [culture progression](mechanics.md#31825).

Selected unlock positions in the US rows illustrate why both settings matter:

| Item | Catalogue and one-based position | Minimum culture allowed by the cap |
| --- | --- | ---: |
| Angling Rod | Handyman / Ability: 5 | 1 |
| Angling Rod | Handyman / Speed: 7 | 3 |
| Ouroboros | Weapons / Ability: 11 | 7 |

Those are catalogue positions and necessary culture limits, not a claim that gaining the culture level instantly develops the shop. Workers, elapsed battles and the progression update must also apply. [Catalogue rows][stock], [development consumer][progress].

## [31884] Speed and Ability use different waits

For a staffed, initialized merchant, the checked interval is `max(5, 12 + 6*style - merchant_stat_sum)`. The sum uses roster byte 7 for all active workers assigned to that room. Speed uses style zero; Ability adds six before the minimum is applied. [Exact routine][progress], [menu style ordering][labels].

For example, a stat sum of five gives waits of seven and thirteen battles. A sum of thirteen makes both intervals five. These are arithmetic examples from the source, not timings measured in play. Whole intervals advance the level, while the [existing progression notes](mechanics.md#31826) retain the timer reset, culture cap and byte-sized intermediate behavior.

## [31885] First worker and supporting workers

`Fairy_StartJobs` scans active saved job rows in order. A per-room counter starts at zero. `Fairy_SetLabelRoomType5` gives the first worker the shop interaction and selected stock ID; later workers receive ordinary message labels. The spawn helper increments the room counter after choosing the worker's role. The first worker in this scan is not selected by the highest merchant stat. [Job scan and spawning][jobs], [merchant role selector][selector].

Supporting workers still contribute to the room's stat sum in the progression routine. The fairy who opens the shop and the set of fairies developing its level are therefore different concerns. [Development scan][progress].

## [31886] Changing settings resets development

The room-confirmation handler compares type, subtype and style with the saved settings. If any differ, it clears the room level, stamps its timer and resets related worker state. Confirming identical settings does not take that reset branch. Changing from Speed to Ability therefore does not preserve a developed prefix just because both are Merchant rooms. [Confirmation branch][confirm].

On leaving management, `Fairy_EndCommu01` refreshes work totals and calls merchant progression. That routine initializes a zero-level merchant to one. This is a separate path from waiting for another village-entry update. [Management exit][exit], [initialization branch][progress].

## [31887] Other references and remaining checks

RRPG's Japanese [job reference][rrpg-work] independently describes six merchant choices, one initial item and culture limits of four through eleven. Its [shop catalogue][rrpg-stock] lists the six orders separately. The inspected US source supplies the IDs, field uses and timing calculations above; agreement does not establish identical regional executables.

Almar's [village guide][almar] supplies a separate player description of the three merchant kinds and Speed/Ability choice. Its broad Weapons description is less precise than the checked mixed weapon/armor rows. Neither player reference replaces the source record categories.

Still open: the complete actor interaction sequence around the stock callback, every duplicate-catalogue room opening, original timing and edited-state behavior, and PAL/PSP equivalents. Ordinary purchase prices and equipment handling remain in [shop transactions](../items/shops.md).

[Village](index.md) | [Progression](mechanics.md#31826) | [Room save fields](state.md#31844) | [Job actors](jobs-and-names.md#31861) | [Finding register](../research/index.md#32502) | [Master index](../master-index.md)

[project]: https://github.com/raulcorreia7/bof3-decomp
[labels]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L1438-L1467
[options]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L1167-L1198
[selector]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L29-L48
[count]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L156-L162
[callbacks]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L739-L766
[dispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/scene/scene_object.c
[stock]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1537-L1587
[shop]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L22-L125
[shop-list]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L222-L284
[progress]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L305-L385
[jobs]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L88-L280
[confirm]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L503-L550
[exit]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L338-L346
[rrpg-work]: https://rrpg.jp/breath_of_fire_3/work.html
[rrpg-stock]: https://rrpg.jp/breath_of_fire_3/shop.html
[almar]: https://almarsguides.com/retro/walkthroughs/PS1/Games/BreathofFireIII/FaerieVillage/
