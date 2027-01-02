# [31800] Fairy Village

**To play:** [Running the Faerie Village](running.md) covers the first steps, all 60 faeries, the jobs and their prizes.

<!-- illustration:bof3-village-assignment -->
![The village board shows waiting fairies, work areas and a selected worker named Melon.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDpXYjSalla6ok7EzwbtE-aYLphvP5FYhKX_sDn6epNUV1dRF1iUqt7l9JbnLO1qHJZ7VS3YCStLvER8srnPk1PzBkPSNDYa4t9JbRYVxOlgir_ZvA_KbssCW9bSXjBkPB5GrFKUUxSkArZlD9dXp1DuhaaiwQRF2-0B3_FMDYHpnwRFUpYL7tPQXx/s1440/ULES00193_01077.jpg)

*The assignment board puts workers, rooms and clearing/building jobs on one screen. Selecting a worker also exposes its colored stat bars.*

Guide image labeled ULES00193; executable revision unverified. Capcom (game image); SLTE (guide); ArrPeeGeeZ / Blogger (host). Capturer not separately named. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-faerie.html).
<!-- /illustration:bof3-village-assignment -->

<!-- illustration:bof3-labyrinth-village-board -->
![The work board of the 妖精の村 (Fairy Village) when it opens, with culture (文化) at 0. The jobs on the right are 狩り (Hunt), 開拓 (Clear) and 建築 (Build). The text: "What will you do?"](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1360235516)

*The work board of the 妖精の村 (Fairy Village) when it opens, with culture (文化) at 0. The jobs on the right are 狩り (Hunt), 開拓 (Clear) and 建築 (Build). The text: "What will you do?"*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 11日目 「竜を狩るモノ」). [Source](https://labyrinthwalk.no-mania.com/Entry/774/).
<!-- /illustration:bof3-labyrinth-village-board -->

<!-- illustration:bof3-rpgfan-village-menu -->
![The Japanese village menu shows 文化 7 at the top, with 狩り, 開拓 and 建築 at the right.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-045.jpg)

*The Japanese village menu shows 文化 7 at the top, with 狩り, 開拓 and 建築 at the right.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-village-menu -->

<!-- illustration:bof3-english-village-menu -->
![The English faerie village menu shows Culture 0, with Hunt, Clear and Build on the right.](https://lparchive.org/Breath-of-Fire-III/Update%2014/61-SLUS_004.22_22012013_140145_0812.png)

*The English faerie village menu shows Culture 0, with Hunt, Clear and Build on the right.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2014/).
<!-- /illustration:bof3-english-village-menu -->

This chapter brings together existing Fairy Village research, source code, save layouts and player references. It explains how the system works in Breath of Fire III and credits the projects that documented it.







## [31801] Existing implementation

The decompilation exposes `include/game/fairy.h` and `src/overlays/commu/commu00/00/` files named `fairy_village.c`, `fairy_jobs.c`, and `fairy_events.c`. Review those sources alongside the upstream wiki. Exact pinned references and scope are in the [technical audit](../research/technical-audit.md).

The `bof3-save-editor` project parses Faerie Village state. Its loader code describes fairy records, rooms, food/culture, and battle counters. Its parent loader slices a save buffer before calling the village parser. Those nested offsets must not be presented as disc offsets or runtime memory addresses. See the [community audit](../research/community-audit.md) for the inspected paths and support caveats.

The `vast_violence` randomizer's table definitions name Fairy gift/exploration tables in `COMMU00.EMI` and a prize table in `COMMU02.EMI`. This is evidence of existing table research, not an independent verification of every field or algorithm. Licenses and exact input-release claims are retained in the [resource directory](../resources/index.md).

The [mechanics notes](mechanics.md) and [village state/save layout](state.md) trace food, population, research, construction, exploration and copy-shop code paths. Source interpretation and original-game tests are recorded separately.

The [job, nickname and copy-request notes](jobs-and-names.md) connect saved jobs to visible workers, distinguish name padding from message termination, and trace the menu checks before a copy job begins.

The [merchant reference](merchants.md) maps room settings to six fixed catalogues, explains the visible stock prefix and separates the first shopkeeper's role from supporting workers.

The [casino reference](casino.md) follows the saved payout selector, both multiplier rows, card reveals, Numbers scoring and prize delivery.

[Fortune and record messages](fortune-and-records.md) connect worker battle anchors and room order to shared hint choices, and separate the inn's saved counters from village report queues.

[Gift workers and battle counts](gifts.md) give the complete reward windows, the interaction dispatch, per-worker progress, collection failure steps and [rest/save distinctions](gifts.md#31812).

[Entry and story state](entry-and-story.md) follows the flower-ring prompt, Tiara item use, village-area selection and childhood scenario flags. [Nickname answer paths](jobs-and-names.md#31868) distinguish service cancellation, target selection and confirmation.

[Room availability](mechanics.md#31836) connects all eleven village areas to the eight usable rooms and separates clearing from room construction. [Worker message selectors](mechanics.md#31837) use area state separately from the construction counter.

[Construction reports](mechanics.md#31838) use a saved latest-area marker and combine repeated stage notices. [Board lifetime](mechanics.md#31839) separates reading the report from rebuilding its transient queues.

[Exploration rewards](exploration.md) follow the three item groups, inclusive roll boundaries, repeated table slots and pending state after an inventory-full result.

## [31802] Mechanics research queue

| Research group | Questions to trace |
| --- | --- |
| Unlock and progression | Entry conditions, flags, battle/time increments, counter wrap and persistence |
| Fairy lifecycle | Generation, names, attributes, population, reproduction, death, random inputs |
| Food and work | Production, consumption, hunting, assignment, proficiency, job formulas |
| Village construction | Land expansion, building costs, placement, completion, room state |
| Shops and exploration | Progression tables, rewards, failed outcomes, events, selection rules |
| Saving | State structures, nested offsets, packing, unknown fields, version differences |
| Presentation | Relationships among maps, actors, animation, menus and dialogue |

Each conclusion needs a function/table locator, a scoped version, an explanation of observed versus inferred behavior, and a reproducible comparison when practical. See the [finding register](../research/index.md#32502). The linked mechanics notes now describe source-defined calculations; their original-game behavior has not been independently reproduced.

## [31818] Technical research

Read the [mechanics](mechanics.md) and [saved state layout](state.md) for the details documented so far. The [community audit](../research/community-audit.md) identifies existing save-editor and randomizer research.

Source inspection is useful before running experiments, but function names alone do not prove semantics. For each candidate function: identify callers, state fields, constants, random inputs, and save serialization; then compare the predicted result against the same release in a controlled test. Preserve uncertain field names and units as uncertain.

The initial audits did not run the original game, load a user save, or rebuild the decompilation. The [limitations chapter](../limitations/index.md) records these missing tests.

## [31819] Existing implementations

Use the resource directory to compare the decompilation, technical wiki, save editor, randomizer, map tooling, and player guides. Code availability and reuse permission are different questions. Do not copy code from a repository without a verified applicable license.

## [31820] Coverage and open questions

Documented source paths cover village entry, food, joining and loss, research, construction, room progression, exploration, copying, gifts and saved state. Complete story prerequisites, localized terminology, nickname encoding, original RNG traces and cross-release behavior still need evidence. The existing projects provide useful starting points for those questions.

The stable section IDs above are retained as the chapter expands.
