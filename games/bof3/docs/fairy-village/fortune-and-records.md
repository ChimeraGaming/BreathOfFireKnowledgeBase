# [31870] Fortune and Record Messages

Fortune selection uses a worker's saved battle anchor and a shared message table. The inn's record messages read separate counters. These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. No original game, dialogue bank or save was loaded.

## [31871] A worker's elapsed battles select the row

`Fairy_SetLabelRoomType8` calculates unsigned `battle_count - progress_anchor` for the selected saved job. It chooses a row using these boundaries: [label reader][labels].

| Elapsed battles | Row | Inclusive cap | Eligible message IDs |
| --- | ---: | ---: | --- |
| `0..19` | 0 | 15 | `0x9B..0xAA`, excluding `0x9F/0xA0` |
| `20..39` | 1 | 20 | `0x9B..0xAF`, excluding `0x9F/0xA0` |
| 40 or more | 2 | 25 | `0x9B..0xB4`, excluding `0x9F/0xA0` |

These are message-bank indexes, not quoted dialogue or a mapping to particular hints. The cap constants are `15,20,25`, stored in the village overlay header. They are separate from exploration trip lengths and culture thresholds. [Header and declarations][header], [header initializer][overlay], [candidate construction][roll].

Moving a worker to another assignment resets its battle anchor. The selected bracket therefore does not establish the fairy's age or total lifetime battles. Unsigned wrap and edited anchors need separate care. [Assignment writer][move], [saved job layout](state.md#31843).

## [31872] Each row gets three distinct choices

`Fairy_RollType8Labels` clears the shared three-by-three `u16` table, then fills each row. It starts with a five-bit draw and repeatedly subtracts four-bit draws until the value is within that row's cap. Adding `0x9B` forms the candidate message ID. Candidates `0x9F/0xA0` and duplicates already present in the same row are rejected. [Complete builder][roll], [table declaration][messages].

The three pools contain 14, 19 and 24 eligible IDs respectively. This reduction/rejection process is not a direct uniform draw over those IDs. The source permits a zero decrement, and the matching path has no host stall counter. `FAIRY_DRAW` adds a fallback only in the nonmatching build; that behavior must remain separate from original PlayStation observations. [Draw macro][draw].

## [31873] Worker order selects a column

`Fairy_StartJobs` clears eight room counters and scans active saved jobs in row order. `Fairy_SpawnWorker` indexes the room counter before incrementing it, so the first, second and third workers select columns 0, 1 and 2. The fortune reader combines that column with the elapsed-battle row and copies the selected ID to the actor. [Worker scan and room spawning][jobs], [label reader][labels].

The message table is shared across fortune rooms. Workers with the same row and ordinal can therefore receive the same ID in different rooms. Three choices are distinct **within one row**; workers in different elapsed brackets need not receive distinct IDs. Neither the builder nor this label reader reads roster Intelligence or the colored skill bars. This is a statement about these functions, not every possible dialogue callback.

The Thundercleese/Incossee guide attributes better fortunes to Intelligence and describes three workers giving distinct fortunes. The inspected readers use the anchor, shared table and worker order described above. No regional cause or retail comparison is established. [Preserved guide, Fortune section][faq]. RRPG separately reports a broader selection after more battles. [Japanese job reference][rrpg].

## [31874] Rebuilding the table and refreshing an actor differ

`Fairy_InitVillage` rolls the table when current and previous area IDs differ, before its entry updates. It calls `Fairy_StartJobs` afterward, including when the area-change condition is false. The [entry mechanics](mechanics.md#31822) cover the other calculations in that branch. [Initializer][init].

`Game_MenuReturn` and `Game_ShopReturn` also reload `COMMU00` and roll the table when `AREA_LOAD_FLAG_FAIRY_VILLAGE` is set. The shop return then restores field mode and calls `Area_RunFrame`; it does not directly call the fortune-label setter or `Fairy_StartJobs`. Neither selected return function increments the battle counter. [Menu-return path][menu], [shop-return path][shop], [copy to actor][labels].

These calls rebuild the shared choices. An actor already holds a copied message ID; table rebuilding alone does not prove when that actor's displayed fortune changes. Complete relabel timing and original interaction behavior remain open.

## [31875] Record messages read saved values

The inn's first worker gets the service label; later workers get `0xC000 | ordinal`, yielding `0xC001` and `0xC002` in normal three-worker assignments. The named record callbacks format these values into text-variable slots spaced `0x20` bytes apart: [inn labels][inn], [record readers][records].

| Reader | Values supplied in order | Save-payload locations |
| --- | --- | --- |
| `Fairy_ShowPlayRecordMessage` | Clock hours, clock minutes, battle count, total earned Zenny | Clock at `0x6E8`; counters at `0x754/0x758` |
| `Fairy_ShowDrawerRecordMessage` | Chests opened, search spots found, fishing sessions | `0x75C/0x760/0x764` |

`g_PlayClock` aliases the saved clock. The five listed counters are `u32` fields. These offsets belong to `SaveData`, rather than an exported memory-card wrapper or an actor record. [Save declarations][save], [aliases][aliases].

These readers do not increment the counters or reset a job anchor. Their labels do not establish that every fight, item addition or interaction counts. [Battle-entry counting](gifts.md#31804), [chest/search writers](../scripting/flags.md#32028), [casino gross-payment accounting](casino.md#31898) and [fishing-session entry](../fishing/mechanics.md#31731) show why each producer needs its own interpretation. The selected dispatch is traced below; all counter producers remain open.

## [31876] Sources and remaining questions

Raúl Correia and contributors provide the source. The player guide is listed under Thundercleese, bylined Incossee and credits Jim Irwin for corrections; Likander uploaded its readable Scribd preservation. RRPG supplies the separately scoped Japanese reference. Only the selected guide sections were compared; no fortune text was reproduced.

Fritz Fraundorf's FAQ version 4.2, dated July 6, 1998 and preserved by MogelPower, also assigns Fortune the light-blue skill and describes three fortunes. Its selected Jobs section does not supply a formula. [Preserved FAQ, XI / Jobs][fraundorf].

Still needed: all label-refresh callers, exact dialogue-ID meanings by localization, original draw frequencies, complete counter producers and regional/PSP behavior. [Village report pages](mechanics.md#31835) use a separate transient queue and are not these saved play-record counters.

## [31877] The second and third inn workers select different callbacks

The normal later-worker selectors `0xC001` and `0xC002` select area setup-list entries 1 and 2. Across the checked village area modules 175-185, those chains suppress an ordinary dialogue start and install callback indexes **3** and **4** respectively. The shared scene-object table maps them through `func_801F1318` and `func_801F13B8` to the play-record and drawer-record readers above. This is why worker ordinal 1 selects the clock/battle/Zenny message and ordinal 2 selects chest/search/fishing counters. [Area 175 chains][chains], [area 176 list][chains176], [table][callbacks], [symbol names][symbols], [dispatch explanation](gifts.md#31811).

The service worker instead uses `vars[3] = 5`, message `0xCA`, and shop arguments `1,1`. When its interaction ends without an active message request, `Actor_EndInteraction` routes that mode to the shop screen. The record readers are therefore separate from the first worker's inn service; reading a record is not a rest or a counter reset. [Inn labels][inn], [interaction completion][end].

[Fairy Village](index.md) | [State layout](state.md) | [Jobs and names](jobs-and-names.md) | [Research register](../research/index.md#32502) | [Master index](../master-index.md)

[labels]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L70-L86
[header]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/commu00_00.h
[overlay]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/overlay_header.c
[roll]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L43-L86
[messages]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L869-L874
[move]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L1250-L1285
[draw]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/fairy.h#L8-L10
[jobs]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L89-L279
[init]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L21-L62
[menu]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_update.c#L284-L316
[shop]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_camera_look.c#L160-L182
[inn]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L51-L61
[records]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L165-L192
[save]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h#L135-L153
[aliases]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/match/bss_aliases.h
[faq]: https://www.scribd.com/document/793648536/BoF-III-Faerie-Vil-Guide
[rrpg]: https://rrpg.jp/breath_of_fire_3/work.html
[fraundorf]: https://www.mogelpower.de/cheats/loesung.php?id=5126
[chains]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area175/13/area175_13.c#L638-L666
[chains176]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area176/13/area176_13.c#L50-L67
[callbacks]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L739-L768
[symbols]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/symbols/emi+etc+commu00+00.toml#L49-L51
[end]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_wander.c#L395-L424
