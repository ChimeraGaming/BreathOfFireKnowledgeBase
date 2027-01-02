# [31821] Mechanics from Source

These notes describe the US PlayStation implementation reconstructed by Raul Correia and contributors at commit `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. They are source observations, not measurements from an original-game run. The formulas preserve the source's battle counters, comparisons and integer widths. The [state layout](state.md) explains the saved fields used below.

## [31822] When the village advances

`Fairy_InitVillage` performs its entry update when the current area differs from the previous area. It counts active job records, rolls fortune labels, and clears the transient report counts. If the population is zero, it adds three initial fairies, sets the field used as food to 10, sets job progress to 1 and culture to 0, and stamps timers 1 through 5 with the current battle count. Otherwise it runs food, culture/job research, population upkeep, exploration, copy jobs, merchant/music progression, and clear/build totals. Actor setup runs afterward even when the entry-update condition is false. [Source: initialization and update order](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L21-L62).

The population passed to food and upkeep is captured before those systems run. It is not automatically recounted after a birth or exploration loss. This update order affects the calculations on that visit; the inspected code uses battle counters rather than elapsed wall-clock time.

There is also a separate post-battle path. It advances construction and moves selected research/room anchors when no workers are present. The entry formulas below therefore depend on the state produced by those earlier updates; evaluating only the visit routine would miss part of the system. See [construction](#31832) and [paused progress](#31833).

## [31823] Food production and consumption

The saved byte named `fairy_count` is used as food stock by `Fairy_UpdateFoodStock`; the management screen formats the same byte with `g_FairyFoodCountFormat`. Actual population comes from active job records. The contrary population comment in `save_data.h` must not override those code paths. [Source: food update](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L163-L204), [management screen](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c).

For an ordinary valid state, let `B` be the current battle counter, `T3` its food anchor, `N` the captured active population, and `H` the sum of `stat[0] + 3` for active hunting assignments. The source implements:

```text
elapsed = unsigned32(B - T3) / 5
steps = low16(elapsed)
if steps != 0:
    food = clamp(food + (signed16(H) - 2 * low8(N)) * steps, 0, 99)
    T3 = B
```

The division is integer division. Resetting the anchor to `B` discards a partial five-battle remainder whenever an update happens. The low-16-bit gate also matters for artificially large elapsed values. Do not replace it with an unlimited count of five-battle ticks.

Example derived from the formula, not a game capture: six active fairies and two hunters with first-stat values 3 and 5 give `H = 14`, consumption 12, and a net gain of 2 per processed interval. With 11 elapsed battles, two intervals are applied and the anchor becomes the current battle count.

## [31824] Population and losses

`Fairy_RunVillageUpkeep` uses food after the food update and the earlier captured population `N`. [Source: upkeep](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L96-L160).

| Condition | Source behavior |
| --- | --- |
| `food > 4*N` and `N < 20` | Join count is the lesser of `((food - 4*N) >> 2) + 1` and integer `(B - T1)/10`, with the loop stopping at population 20. A nonzero calculated count resets `T1` to `B`. |
| `food == 0` and `N >= 2` | Integer `(B - T2)/20` losses are attempted, stopping before the last fairy would be removed. A nonzero count resets `T2` to `B`. |
| Food is insufficient for joining but nonzero | The join anchor is brought forward to at most ten battles behind `B`; the loss anchor is brought forward to at most twenty behind. |
| Food is sufficient for joining | The loss anchor is likewise kept no more than twenty battles behind. |
| Food is zero | The join anchor is kept no more than ten battles behind. |

The joining helper picks a six-bit random start, folds starts 60 through 63 back to 0 through 3, and scans cyclically for an inactive row. It activates that row, assigns idle work, clears its record state, stamps the battle anchor, and copies its five-byte default name into saved names. This selects an existing roster row; it does not generate four new random statistics. [Source: joining](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L632-L680).

The starvation-loss helper uses a similar cyclic scan but skips hunters on its first pass. If it completes a full pass without selecting a nonhunter, hunters become eligible. This is a source-defined preference, not a uniform draw from all active fairies. [Source: loss selection](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L683-L712).

The 20-fairy upkeep cap, 60 possible roster/job records, and three assignments per room describe different limits. They are not interchangeable.

## [31825] Culture and job research

Scholar rooms have type 4. Nonzero subtype contributes to culture; zero subtype contributes to job research. Both routines sum roster byte 8 for active fairies assigned to the relevant rooms. With at least one contributor, culture uses `max(1, cultureThreshold[culture] - statSum)` battles. Job research uses `max(1, 20 - statSum)` and also requires the current culture to meet the cap-table entry for job progress. Culture stops at 7 and job progress at 10. Each routine advances at most once per entry update, adding the wait to its anchor rather than resetting that anchor to the current battle count. [Source: scholar progression](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L207-L302).

The culture threshold table is `15, 18, 21, 24, 27, 30, 40`. Job progress exposes successive room-type choices in the management menu. The cap table requires culture 0 for the first three progress indices, then 1 through 7 for indices 3 through 9. [Source: progression tables](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L659-L676), [room-type menu](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L1093-L1115).

## [31826] Merchant and music-room progression

Merchant rooms are type 5. A level of zero initializes to 1 and stamps the room timer. For an already initialized room with workers, the interval is `max(5, 6*style + 12 - sum(rosterByte7))`. Whole intervals since its timer increase the level, subject to culture plus 4, and the timer resets to `B`. The source stores the intermediate level as a byte before its final comparison. [Source: merchant routine](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L305-L385).

The [merchant stock reference](merchants.md) connects this level to the displayed item count and maps Speed/Ability plus Weapons/Items/Handyman to stock rows 17 through 22.

Music rooms are type 11. A level of zero initializes to 5. With workers, later progress uses integer `(B - roomTimer)/(6 - workerCount)`, then clamps to the culture-dependent cap. Ordinary room assignment permits at most three workers. The culture-indexed caps are `8, 13, 17, 21, 25, 29, 33, 39`. This describes selection/progression metadata only; no music is supplied or reproduced here. [Source: room progression](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L549-L629), [cap table](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L659-L676).

## [31827] Exploration states and random draws

Explorer rooms are type 9. Their subtype makes the trip take 6, 12, or 18 battles from the worker's anchor. Before the deadline, record state is 1. Once it is reached, a record below state 2 is resolved. The first roll tests loss using `tripFactor = 2*subtype + 1` and `chance = tripFactor * (10 - rosterByte5)`, stored as a byte. A threatened last fairy is retained and given the empty-result state instead. [Source: trip resolution](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L388-L445).

RRPG's Japanese [job guide](https://rrpg.jp/breath_of_fire_3/work.html) instead lists 10, 20 and 30 battles. The checked US comparison uses `(subtype + 1) * 6`. This is a documented source disagreement; no Japanese executable or retail timing was checked to establish a regional cause.

Both trip rolls take a masked seven-bit value and subtract 100 only when it is above 100. Values 1 through 27 therefore have two preimages; this is not a uniform 0 through 99 roll. If the surviving worker's next folded roll is below the subtype threshold `65, 55, 15`, state becomes 3; otherwise it becomes 2. The reward handler explicitly treats state 3 as finding nothing and state 2 as an item attempt. Do not describe the threshold values as direct success percentages despite the header's naming. [Source: reward handling](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L421-L487).

The item branch uses a different transformation: values above 100 are clamped to 100, then a subtype-specific weighted group is selected and a four-bit draw chooses one of sixteen entries in that group. Inventory failure leaves the pending state and anchor intact; an accepted item clears the state and stamps the anchor. Finding nothing also clears the state and stamps the anchor. A runtime trace is still needed to validate the original RNG sequence and item-add side effects.

The [reward-selection reference](exploration.md) gives the exact group boundaries, distinguishes the unused third weight from compared values and traces why an inventory-full result does not reserve a chosen item.

## [31828] Copy-shop resolution

Copy rooms are type 13. A high nibble of 1 in `copy_slot_state` identifies a pending request; the low nibble is the item category, `record_state` is its item index, and `progress_anchor` is its start. Price selects the first inclusive maximum-price class. The source's eight classes wait 10, 12, 14, 16, 18, 20, 22, or 24 battles. [Source: copy routine](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L448-L546), [class table](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L659-L676).

For a sellable input, its class multiplier `M` and roster byte 8 determine `value = clamp(M + integer(M*stat/20), 0, 100)`. A seven-bit roll is folded by subtracting 28 when it is at least 101. A strict `value > roll` comparison selects result nibble 2. After failure, another folded roll is compared with `30 - 2*stat`: values at or above that threshold select nibble 3; smaller values select nibble 4 and item index `0x37` in category 0. Unsellable inputs directly receive nibble 3.

The result table grants two items for nibble 2 and one for nibbles 3 and 4. The result handler clears its stored item/state only after `Item_Add` succeeds. The request UI and original item flags remain part of the behavior; this formula alone is not a full copy-shop implementation. [Source: granting outcomes](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L537-L586), [outcome counts](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L786-L792).

## [31829] Gift collection

The [gift-worker reference](gifts.md) adds the full item windows, counted-battle writer and scene/inventory continuations.

The gift handler scans the 20 threshold rows against battles since the selected worker's anchor, then chooses the last unlocked row. No elapsed battle means no unlocked row. Only successful item insertion resets that worker's anchor. Inventory failure follows the full-inventory message path instead. This differs from independently adding a reward on every elapsed threshold. [Source: gift handler](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L357-L389), [threshold records](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L284-L305).

## [31830] Assignment, room changes, and construction

The management screen refuses a room assignment when that room already has three active workers or its slot exceeds the current area's room allowance. Committing a move resets the worker's record/copy states and battle anchor. Changing a room's type, subtype, or style resets related worker states and the room's level/timer. Moving a worker away and back can therefore change its timing; assignments are not just cosmetic labels. [Source: assignment](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L1250-L1285), [room confirmation](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L503-L550).

`Fairy_SumClearBuildPower` sums roster byte 6 for active clear and build assignments into separate byte totals. Leaving the management scene refreshes these totals and merchant progression. [Source: work totals](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L11-L40), [management exit](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L339-L346).

## [31831] Source review and comparison cases

Keep source interpretation separate from retail validation. Useful comparison cases include exact threshold boundaries, repeated visits without battles, intervals with remainders, assignment resets, minimum population, population 19 to 20, no hunters, all hunters, full inventory and counter wrap. Exploration and copying also depend on the original sequence of random draws.

The `FAIRY_DRAW` macro also adds a native-port fallback for stalled rejection draws. That branch is selected through `PORT_EXPR`; it must not silently become a claim about original PlayStation RNG behavior. [Source: port-aware draw helper](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/fairy.h#L8-L10).

One full run on a PSP is written down step by step by the player [ッォｎ](https://ameblo.jp/tulonnote/entry-12593167115.html). Starting with three fairies, clearing, building and culture were complete after 125 battles, and all jobs after 134. Some culture levels came sooner than the player's own sums said.

See the [state layout and unresolved fields](state.md), [finding register](../research/index.md#32502) and [coverage notes](index.md#31820). No original-game runtime or save was used to verify these source observations.

## [31832] Clearing land and construction

`Game_UpdatePostBattleProgress` scans event flags 246 through 255 for the first unfinished construction stage. The block requires the adult scenario range and nonzero village job progress. Clear assignments advance stages 246, 249, and 252; build assignments advance the other stages. At least one active worker in the required assignment is necessary before the shared construction counter increments. [Source: post-battle progression](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_scenario_dispatch.c).

For the selected stage, its required count is `max(5, signed8(baseThreshold) - workPower)`. Work power is the previously summed clear or build total. Reaching the threshold sets that stage's event flag and resets the counter to zero. When the necessary workers are absent, this path leaves the counter intact; it does not award unattended construction progress.

| Stage flag | Assignment | Base threshold |
| --- | --- | ---: |
| 246 | Clear | 20 |
| 247 | Build | 20 |
| 248 | Build | 20 |
| 249 | Clear | 40 |
| 250 | Build | 20 |
| 251 | Build | 20 |
| 252 | Clear | 60 |
| 253 | Build | 20 |
| 254 | Build | 20 |
| 255 | Build | 20 |

[Source: threshold bytes](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/s_FairyConstructionThresholds.c). The routine copies and uses ten thresholds; the adjacent two bytes in the twelve-byte declaration are not additional stages in this scan.

The inspected caller is `Game_ReturnFromBattle`, which invokes the routine when field restoration is ready. Exact coverage of victories, escapes, scripted encounters, and battle-count changes still needs the broader outcome path and runtime cases. Do not silently replace this callback count with elapsed seconds or an assumed list of qualifying fights. [Source: return caller](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_camera_look.c#L21-L64).

## [31833] Progress without workers

The same post-battle routine checks active assignments, not merely whether a building exists. With no workers in culture-research scholar rooms, it increments the culture anchor while culture is below 7. With no job-research scholars, it increments the job-research anchor while job progress is below 10. Initialized merchant and music rooms without assigned workers have their room timers incremented as well. This moves their anchors with the battle sequence instead of accumulating the same backlog as a staffed room. [Source: empty-room helpers and callers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_scenario_dispatch.c).

The code also sets event bit 245 when culture reaches at least 4. Its downstream gameplay meaning is not assigned here without tracing the consumers. These anchor adjustments happen separately from the later village-visit formulas.

## [31834] Return-region arming

The shared village area initializer calls `Fairy_InitVillage` only in the adult scenario range and clears the return-armed byte. The exit-cell code arms that byte after leaving the integer-coordinate region `x = 65..68`, `y = 20..23`. Entering that region while armed clears the byte and requests the saved return area/position. This prevents an immediate return when the party first arrives in the entry region. [Source: initialization gate](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/shared/Area_FairyVillageDisarmReturn.inc.c), [cell behavior](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/shared/Area_FairyVillageCells.inc.c).

The same cell handler opens the management-event mode at integer cell `(63, 14)` while facing up in the adult scenario range, and a message mode earlier in the story. This is an inspected interaction condition, not a complete walkthrough of every prerequisite.

## [31835] Village report queues

The report groups deaths in pages of seven, joins in pages of twenty, and other updates in pages of eight. A high bit on a death-list index selects the expedition-failure explanation; an unmarked index selects food shortage. These flags explain the source's `index | 0x80` write on exploration loss. [Source: report handlers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu05/07/fairy_scene.c).

<!-- illustration:bof3-botaoka-village-board -->
![The board of the faerie village, page 1 of 2, with the heading 人口変動 (changes in the population). Two faeries have died, ラグ and エリオク, both because there was not enough food.](https://assets.st-note.com/img/1771827551-gXiFcLGBtNaSlCfVkZpn3Q9Y.png?width=1200)

*The board of the faerie village, page 1 of 2, with the heading 人口変動 (changes in the population). Two faeries have died, ラグ and エリオク, both because there was not enough food.*

Japanese PlayStation version. Capcom (game imagery); ぼたおか (PS1版【ブレスオブファイアIII】振り返るプレイ日記2). [Source](https://note.com/quirky_mimosa779/n/n3fede5319a16).
<!-- /illustration:bof3-botaoka-village-board -->

<!-- illustration:bof3-fv-losses -->
![Page 1 of the wooden board, with the changes in the population. Two faeries have died, Spice and Aptel. Both did not come back from an expedition.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7Z7P3MOh4nF76QkjTky6jssSxWq_KsPAeIZ3revnW9KvzD2aKF3j2m2TQ1MtKnleh4wIzvNTzglc_gh8r8Ynf8--NkqmeON03K2j0lPzwJ8DjypQyJrOqLHmDXCfaLh8SBbueVaFv8FGfUVvTFozNHpW0iOCFrsqNJffT2DR6YB_5KVylkXeCtpVL/s1440/ULES00193_01084.jpg)

*Page 1 of the wooden board, with the changes in the population. Two faeries have died, Spice and Aptel. Both did not come back from an expedition.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-faerie.html).
<!-- /illustration:bof3-fv-losses -->

Report rendering, input handling and graphics are separate source relationships from the state calculations documented here.

## [31836] Room capacity follows the village area

The management menu reads `g_FairyAreaRoomLimits[area_id - 175]`. Its first eleven bytes give the usable room count for areas 175 through 185. Combining that table with the [entry selector](entry-and-story.md#31815) gives the following sequence. The flag column assumes ordinary construction progression; a count of set flags is not the entry formula. [Room-limit table][room-limits], [area identifiers][village-areas], [entry scan][village-entry].

| Village area | Highest construction flag | Completed step | Usable rooms |
| ---: | ---: | --- | ---: |
| 175 | None | Initial state | 1 |
| 176 | 246 | Clear | 1 |
| 177 | 247 | Build | 2 |
| 178 | 248 | Build | 3 |
| 179 | 249 | Clear | 3 |
| 180 | 250 | Build | 4 |
| 181 | 251 | Build | 5 |
| 182 | 252 | Clear | 5 |
| 183 | 253 | Build | 6 |
| 184 | 254 | Build | 7 |
| 185 | 255 | Build | 8 |

Each clearing stage leaves the room count unchanged. The following build stages add rooms in groups of two, two and three. The initial room plus seven additions gives eight usable rooms. These counts come from the selected area, rather than a direct culture-level calculation. [Construction-stage consumer][construction-stages], [room-limit table][room-limits].

`Fairy_DrawOverview` darkens zero-based cells at or beyond this limit. `Fairy_Commu01PickCell` refuses room selection above it, and `Fairy_MoveJob` applies the same limit to its one-based assignment target. The move helper separately refuses a room with exactly three assigned active workers. Rendering a room, opening its settings and moving a fairy therefore share the area limit. These inspected checks do not establish how malformed edited states behave. [Room rendering][room-drawing], [selection gate][room-selection], [assignment gate][room-assignment].

The declaration has a twelfth byte, zero, but the checked entry scan selects only areas 175 through 185. The next numeric area, 186, is named `AREA_ID_LOOP_ELEVATOR`; that trailing byte is not evidence of an eleventh construction stage or an additional village room. [Table][room-limits], [area identifiers][village-areas].

RRPG's Japanese [community guide][rrpg-community] also describes eight rooms and at most three workers per room. That player reference supports the broad limits; it does not verify the US table against a Japanese or PSP executable.

## [31837] Clear and build labels use area state

`Fairy_StartJobs` selects the clear workers' fixed message ID `0xCD` from area 182 onward. Before that, it chooses among IDs `0xB6..0xBB`. Build workers use fixed ID `0xCE` in areas 175, 178, 181 and 185; other village stages use IDs `0xBC..0xC1`. Those four fixed-label stages match the initial state, the two completed intermediate building groups and the final eight-room state. [Worker label selection][construction-labels], [area identifiers][village-areas].

This is a dialogue selector, not a work-counter update or an assignment ban. The separate [post-battle routine](#31832) decides whether clear or build workers advance the current unfinished stage. The original message text was not inspected, so the IDs above are not presented as translated promises about completed work. These source observations remain scoped to the pinned USA PlayStation reconstruction; regional and PSP behavior is unresolved.

## [31838] Construction notices use a saved area marker

Despite its name, `Fairy_AddRooms` does not create or initialize saved room records. It compares the current village area with `g_FairyVisitedAreaId`, the `u16` field at save-payload offset `0xCE8`. When the current area is higher, it scans each intervening stage and queues construction-report types from `g_FairyVillage.room_types`. It then stores the current area as the latest processed area. [Report producer][report-producer], [saved field][report-marker], [stage-type table][report-types].

The ten construction stages use report codes `4,5,5,4,5,5,4,5,5,5`. A local two-bit mask permits at most one type-4 notice and one type-5 notice during that call. These are report codes, separate from the Scholar/Merchant room-type values that happen to use the same numbers. The [stage and capacity tables](#31836) associate type 4 with clearing and type 5 with building. [Stage-type data][report-types], [notice merging][report-producer].

For example, moving from recorded area 175 to current area 178 crosses three stages but queues only two construction notices: types 4 and 5. This is a source-derived example, not a game capture. The report is a summary of changed categories, not one line for every room or completed stage. The message table maps those two types to IDs `0xDD` and `0xDE`, both without fairy-name substitution. No original message-bank text was read. [Producer][report-producer], [message table][report-message-table], [reader][report-messages].

The marker advances during village initialization, before the board is opened. The zero-population initialization branch instead stamps the current area directly. Visiting an equal or lower area does not lower the marker in `Fairy_AddRooms`; arbitrary edited area/marker combinations remain outside the checked ordinary sequence. [Initialization][report-init], [comparison and marker write][report-producer].

## [31839] Reading the board does not clear its queues

`Fairy_LoadCommu05` opens the report overlay when any death, join or update count is nonzero; otherwise it selects the ordinary message event. `Fairy_CountReportPages` computes page counts and resets only the displayed-page index. Browsing changes that index, and dismissing the report advances the scene step. The checked report reader, reload and exit wrappers do not clear the three notice counts or change the construction marker. [Opening and exit][report-flow], [page reader and dismissal][report-reader], [scene-step macro][report-step], [scene-state clear][report-clear].

The queue reset belongs to the area-change branch of `Fairy_InitVillage`: death, join and update counts are set to zero before that entry's new changes are collected. Reading a board is therefore not the condition that marks construction stages as processed, and unread reports are not a persistent per-stage history. [Queue reset and update order][report-init].

Alex Pelton's v1.2 guide, preserved by Mogelpower, recommends checking the board for progress; RRPG also describes the entrance sign as the development report. Those player references do not specify queue lifetime or guarantee one line per completed stage. Raúl Correia and contributors provide the pinned USA source traced above. Retail behavior, other localizations and PSP still need separate comparison. [Pelton preservation][pelton-report], [RRPG community guide][rrpg-community].

[report-producer]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L65-L92
[report-marker]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h#L179-L189
[report-types]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L659-L664
[report-messages]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu05/07/fairy_scene.c#L175-L205
[report-message-table]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu05/07/fairy_scene.c#L264-L273
[report-init]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c#L21-L61
[report-flow]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L598-L618
[report-reader]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu05/07/fairy_scene.c#L12-L89
[report-step]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/shared/etc.h#L237-L243
[report-clear]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/shared/Scene_ClearEventState.inc.c#L3-L8
[pelton-report]: https://www.mogelpower.de/cheats/loesung.php?id=5125
[room-limits]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L863-L864
[village-areas]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/map.h#L190-L201
[village-entry]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/worldmap/world_map_run_fairy_entry.c#L32-L50
[construction-stages]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_scenario_dispatch.c#L105-L148
[room-drawing]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L800-L823
[room-selection]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L74-L85
[room-assignment]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu01/07/fairy_scene.c#L1250-L1285
[construction-labels]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c#L121-L150
[rrpg-community]: https://rrpg.jp/breath_of_fire_3/community.html
