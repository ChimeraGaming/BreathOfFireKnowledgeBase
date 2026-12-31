# [22500] Research and Discoveries

[Official release history](../releases/history.md) keeps publisher chronology, regional editions and rereleases separate from source-project targets.

A bounded technical survey of Breath of Fire II. Existing findings belong to their original researchers. This register distinguishes source observations, upstream test reports and missing evidence.

## [22501] What was reviewed

| Source family | Scope |
| --- | --- |
| Disassembly and byte-accounting research | Pinned rages4calm source documentation, ROM map, structure legend, scene tables and validation |
| Original modding code | abyssonym's Painsong tables/routine and asilverthorn's patcher/validator |
| Exploratory research | Omquark's personal notes and actual Lua memory operations |
| Save-format implementation | Lucasifium's SNES/GBA tables, grammar/parser, Cargo license and research credits |
| Original author sites | Tony Hedstrom's editor pages; Ryusui's translations page, blog and readme |
| Platform/release references | Nintendo Japan catalogue, Jonathan Metts' contemporary GBA preview and Martin Korth's GBATEK |
| Native project | Pinned host/build source, license, declared input, coverage report and release metadata |
| Inventory and commerce | Original bag, equipment filter, weight, price and money routines; distinct packed fields, unit-price rounding and an addition cap |
| Event and spell consumers | Native scene matcher, flag helper families, packed spell descriptions, target setup and use gates |
| Sprite and animation consumers | Descriptor bank selection, four-byte pieces, 12-bit visibility, bounded object queues and two distinct timer entries |
| Original save consumers | One-bit slot selection, SRAM/WRAM transfer, signature and sum order, selected erase entry and distinct position snapshots |
| Magic-effect consumers | Per-target rolls, strict Wisdom breakpoints, enemy-class coefficients, equipment/trait priority and truncated dragon AP arithmetic |
| Physical consumers and additional community work | Live power/tier calculations, modifier widths, a preserved formula disagreement, zanto1's editor source, text-comparison/VWF projects and historical background-viewer guidance |
| Recovery consumers | Negative HP results, guarded subtraction sites, party/enemy healing branches, group loops, revival resets, integer absorption and AP-restoration result differences |
| Encounter-step consumers | Eligibility, incremented-count rate profiles, bit-row probability helper, first-member accessory priority, conditional state, level comparison and staged battle request |
| Battle action-use consumers | Execution-time spell replacements, word AP costs, item reservation/decrement, probability-controlled retention and cleanup | Menu decisions, effect selectors and final application remain separate stages |

Review date: **2026-12-30 UTC**. No retail input or game runtime was used. No new game tools were created. A source link is evidence of what that source states; unresolved interpretation remains visible.

## [22502] Finding register

<!-- findings -->

## [22503] Open questions

| Gap | What would resolve it |
| --- | --- |
| Regional/revision identity | Original release records and independently checked image manifests; exact serial/revision association |
| Full GBA structure coverage | Extend the [identified European field and USA portrait readers](../assets/index.md) to other systems and revisions |
| Save correctness | Authorized, version-identified fixtures and existing researcher tests for slots, sums, quick save and flags |
| Scene semantics | Loader/caller evidence for uncertain fields, collision, events and shared layout relationships |
| Encounter probabilities | [Original lookup indexing](../maps/encounters.md) explains `0xC55660` versus `0xC55668`; [step profiles](../maps/encounter-steps.md) and [formation thresholds](../maps/formation-selection.md) are now traced, while conditional-state scheduling, complete Random distributions and regional comparisons remain open |
| Shaman row semantics | [Original union consumers](../combat/shaman-union.md) establish index origins and selected arithmetic; all control-byte rows, negative cases and version comparisons remain open |
| Full native-port fidelity | Broader upstream playthrough and interpreter/native comparisons with exclusions stated |
| Patch combinations | Authors' compatibility documentation and versioned evidence for the exact order and input |
| Complete battle effects | [Selected magic consumers](../combat/magic-damage.md) establish intermediates and [action use](../combat/action-use.md) adds ordinary AP deductions; complete dispatch, state-bit producers and final HP application still need their own traces |
| Commercial release coverage | More primary regional dates, serials and revision histories |

The original Data Crystal game page, some GameFAQs routes, ROMhacking.net editor page, Neoseeker guide and SNESdev pages were not readable through the available retrieval route. Their URLs and access observations remain in the internal candidate ledger. A retrieval failure does not establish that a resource is permanently dead. Useful leads named by inspected upstream provenance are credited as indirect sources, not published as independently verified guides.

The [item and commerce reference](../items/index.md) adds original instruction consumers and an accessible community credit trail. Exact patched-game comparisons remain open.

[Native event selection](../scripting/native-events.md) and [spell metadata](../combat/spell-records.md) add original consumer traces. KWhazit's source coordinates retain an unresolved English-image convention; KingMike's preserved notes retain their original credit and stated version limits.

The [sprite and animation reference](../assets/sprites.md) adds original descriptor, emitter, visibility and timer consumers. The signed animation branch uses the old cursor as its base, while a second entry handles negative controls differently. All callers, alternate emitters, tile-bank loading and regional relocation remain open. A separate archived VG Resource discussion supplies credited viewer reports. TCRF's direct and query routes and two Ben Siron guide-mirror routes remained inaccessible; no claims were taken from their search snippets.

The [original save reference](../save-data/native-saves.md) traces transfers, validation, signature/sum write order, selected erase behavior and two coordinate setters. Complete synchronization, gate meanings and regional/GBA equivalents remain open. Historical state-editor announcements were read, but the original author site was inaccessible. Fresh map-editor searches recovered selected themi2696 discussion posts about monster and stats/level-gain utilities; those posts do not establish map editing.

The [magic-effect reference](../combat/magic-damage.md) adds original arithmetic and keeps the native port's optional Wisdom replacement separate. KWhazit's command page retains its uncertain checks and Ben Siron credit. The original Handbook and another mirror route remained unreadable. Fresh English/Japanese map, room and tile-editor searches reached spiiin's historical catalogue, which credits a separate monster editor to zanto. The original utility listing was inaccessible; neither its name nor the catalogue establishes map editing. A preserved Defiance of Fate opening post was read as a proposal, without assuming the proposed changes were implemented.

The [physical-effect reference](../combat/physical-damage.md) adds derived-stat subtraction, tier consumers, state-bit widths and scenario branches. The original table's enemy coefficients and their application order differ from Arceor_Koga/Fionordequester's reported formula; no cause is assigned. Complete lookup weights, field loaders, bit producers and final HP application remain open.

Following original provenance recovered [zanto1's editor source](../tools/index.md#22206), whose README links utility 1180. Fixed offsets, unsaved names, the old drop-rate label and overwrite behavior constrain its inspected scope. Wanderbar's download/source endpoint, vSNES's homepage and Dindo's later project page remained inaccessible after alternatives. Their readable original descriptions and credited historical discussion retain narrower directory records. Fresh map/tilemap searches did not turn a monster editor, a background capture viewer or a font/UI credit into a confirmed map editor.

The [recovery reference](../combat/recovery.md) narrows selected HP-application and status questions. The revival gate's accepted-byte count remains distinct from KWhazit's published Renew percentage; exact action dispatch and regional/field comparisons are still needed. Ben Siron's original Handbook retry remained inaccessible, while selected original FionordeQuester posts were readable before a later request failed. Fresh English terrain/level-editor and Japanese map-editor searches recovered a YY-CHR graphics tutorial, not an editing-capable II map tool. Its unspecified revision, offsets and creator identity remain candidate limitations.

The [encounter-step reference](../maps/encounter-steps.md) adds original rate progression and keeps native encounter/Smoke replacements separate. First-member accessory slot priority differs from the native all-party cancellation option. Fresh Run/Vigor searches supplied readable original Reddit and preserved forum reports, but the updated original GameFAQs discussion and Japanese monster-note routes remained inaccessible. The [original escape calculation](../combat/escape.md) is now traced separately; complete RNG distributions and regional/GBA equivalents remain open.

Fresh map/tilemap/editor searches also reached [Taihen's dated release announcement](../modding/index.md#22105) and TileBravo's actual README/package/license. A generic tile/hex editor does not establish II map-format support. The newly linked VWF topic's title was readable before body retries failed. No additional editing-capable II map tool was confirmed among the checked results.

The [action-use reference](../combat/action-use.md) adds the $FFFF maximum-AP store, sign-bit affordability test, replacement metadata and item reservation/refund/cleanup paths. The item row's power and weight labels therefore need consumer-specific interpretation. All reservation callers, complete selector meanings and field/GBA equivalents remain open. The original Handbook, both known preservation routes and the updated Run discussion remained inaccessible; KWhazit's original page and the credited VG Resource walkthrough supplied narrower alternatives. Fresh SCR TEST/event-editor and Japanese map-tool searches reached a readable uncredited debug-viewer mirror, while original TCRF and printable routes failed. Neither that mirror nor memory/debug viewing establishes a game-map editor.

The [action-outcome reference](../combat/action-outcomes.md) adds direct table-offset action IDs, three more reservation-return contexts and exact outcome-gate priority. A readable Handbook preservation recovered selected author/header and combat sections, with Ben Siron, maintainer James Greene, uploader lizardon and Scribd credited separately. The original endpoint and an alternative guide remain inaccessible. Fresh Japanese experiment notes and the historical editor listing do not establish regional equality or another map editor.

The [escape reference](../combat/escape.md) adds roll bypasses, distinct Agility/HP populations, a repeated sixth-enemy read, exact modifiers and one outcome producer. Two published Run boundaries differ from the selected USA instructions; no regional cause is assumed. Nintendo's Japanese command page supplies separate official player context. Updated GameFAQs and Japanese monster-note bodies remained inaccessible. Fresh I/II editor checks found mapping scripts and stat editors, not another confirmed game-map editor.

The [formation-selection reference](../maps/formation-selection.md) adds inclusive slot weights, the scene-row branch, six candidate cells and packed accepted-enemy records. It corrects the catalogue's five-ID/terminator shorthand without claiming measured Random probabilities. An original Arceor_Koga post supplies separate party-formation context. Fresh English/Japanese map-editor checks reidentified Omquark's scripts and Tony Hedstrom's value editors, without establishing another editing-capable II map tool.

The [battle-stat reference](../combat/stat-modifiers.md) adds reloaded field origins, ordered modifier bits, selected producers and countdown callers. Distinct defense-increase flags give two separately truncated stages; the selected offense-reduction coefficient differs from the Handbook's 7/8 report. 拓's original Japanese notes supply another credited comparison, without proving regional equality. Complete spell/item assignments and scheduling remain open. Fresh map/room/tile-editor searches and original listing checks confirmed no additional II map editor.

The [status-progression reference](../combat/status-progression.md) adds one dispatcher, asymmetric recovery calls and a pending-state countdown/conversion. Dhyerwolf's original status terminology remains distinct from the Handbook and unassigned raw flags. Complete scheduling and command bindings remain open. Fresh editor searches reached a historical monster/stat-editor discussion whose body retry failed; no new map editor was established from its indexed title.

The [common enemy-action reference](../combat/enemy-actions.md) adds direct pointer-table byte offsets, an inclusive nonzero spell threshold, four-cell spell selection and target/command writers. The preserved Handbook supplies a separately credited report of unaffordable spell attempts; the original chooser and execution gate remain distinct. Special rows, full enemy bindings and regional counterparts remain open. An alternative Handbook mirror was inaccessible. Fresh English/Japanese map-editor checks reached save-field editing, without establishing another map-layout editor.

The [enemy target-selection reference](../combat/target-selection.md) adds a strict pre-roll override, selected bit producers and different party/enemy fallback scans. Complete detection arithmetic, command bindings and regional counterparts remain open. KWhazit and RRPG provide separately credited command context; the original つかC FAQ body was inaccessible. Fresh map-editor searches reached a Japanese yy-chr graphics tutorial, which does not demonstrate game-map editing.

[Additional graphics, text and combat references](pass-2026-12-30.md) | [Technical reference](../technical/index.md) | [Credits](../credits/index.md) | [Return to master index](../master-index.md)
