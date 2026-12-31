# Research log

Research is in progress for all six main games and the other official titles. III remains the priority.

Consecutive full passes without a useful addition: **0 of 5**.

A pass counts as finding nothing new only after checking all six guides and the other official titles, trying fresh search angles and following reasonable alternatives to inaccessible sources. An access block is an unresolved lead. Any useful sourced addition or correction resets the count. Five consecutive full passes with no useful addition are required before ending the continuation.

## Pass 1 - 2026-12-30 UTC

Useful additions found for every game. Started from commit `1fed48d`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [SNES maps, engine tasks and combat; USA GBA map readers](games/bof1/docs/research/pass-2026-12-30.md). Nine additional finding records. | Complete collision/event meanings, GBA callback identities and every-area behavior |
| II | [Portraits, message commands, combat and European GBA layouts](games/bof2/docs/research/pass-2026-12-30.md). Ten additional finding records. | Regional mappings, complete event semantics and original-game comparisons |
| III | [Map movement/camera](games/bof3/docs/maps/runtime.md), [script operands](games/bof3/docs/scripting/opcodes.md), [village jobs/names](games/bof3/docs/fairy-village/jobs-and-names.md), [release evidence](games/bof3/docs/releases/evidence.md). Twenty-three additional finding records. | Callback meanings, moving-prop collision, regional behavior, original name encodings and remaining dates |
| IV | [Maps/editor](games/bof4/docs/maps/index.md), [save origins](games/bof4/docs/save-data/origins.md), [field scripts](games/bof4/docs/scripting/index.md) and [enemy decisions](games/bof4/docs/combat/decisions.md). Ten additional finding records. | Older save-origin discrepancy, complete formulas and retail revision comparisons |
| V: Dragon Quarter | [D-Ratio/SOL](games/bof5/docs/combat/ranking-and-sol.md), colony flags, conditional exits, navigation and model drawing. Nine additional finding records. | Exact scoring, colony formulas, SOL serialization and full model-file layouts |

Search angles included collision/camera, script cursors and operands, map editing, save origins, battle fields, GBA portraits and layouts, D-Ratio/SOL, colony entrances, nickname writers and regional release history. Sources included original project documentation, pinned implementations, technical wikis, original guide authors, contemporary Japanese/Chinese reporting and catalogue provenance. Researchers and hosts remain credited in each guide.

Targeted source reads replaced an unsuccessful full-tree request. Inaccessible guide, catalogue and discussion pages remain recorded as leads. A source-reading result is not a retail runtime test. The candidate records preserve exact URLs and access results; this pass did not exhaust every archive or forum.

The map editor index now names III's BOF3 Tools / Studio and IV's native-port field editor. No editing-capable tool was confirmed for I, II or V among the sources checked. Their viewers and extractors remain listed in the appropriate guides.

[I](games/bof1/docs/research/index.md) | [II](games/bof2/docs/research/index.md) | [III](games/bof3/docs/research/index.md) | [IV](games/bof4/docs/research/index.md) | [V](games/bof5/docs/research/index.md)

## Pass 2 - 2026-12-30, 08:43 UTC

Useful additions found for every game. Started from commit `ea62eef`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [EXP table widths, damage overflow, drops and encounters](games/bof1/docs/combat/growth-and-drops.md), plus credited older mechanics references | Complete event operands, regional comparisons and original-game tests |
| II | [Encounter index origins](games/bof2/docs/maps/encounters.md) and [shaman coefficients/consumers](games/bof2/docs/combat/shaman-union.md) | Exact encounter weights, negative union cases, control-byte data and GBA comparisons |
| III | [Message-bank preservation](games/bof3/docs/file-formats/text.md), [compression streams](games/bof3/docs/file-formats/compression.md), [rewards/growth](games/bof3/docs/combat/rewards.md) and [master callers](games/bof3/docs/masters/index.md#31606) | Localized encodings, complete choice layouts, compression callers and retail comparisons |
| IV | [Text banks](games/bof4/docs/file-formats/text.md), [inactive inventories](games/bof4/docs/save-data/inventory.md) and [poison/regeneration](games/bof4/docs/combat/status.md) | Inventory-switch consumers, regional encodings and every status path |
| V: Dragon Quarter | [Message operands](games/bof5/docs/file-formats/text.md), [card/ECC origins](games/bof5/docs/save-data/containers.md) and [enemy record relationships](games/bof5/docs/scripting/actors.md) | Exact compression variant, game-specific save integrity and full record fields |

The II encounter bases describe different index origins: zone 1 at `0x55660 + 8*z` reaches the catalogue's first row at `0x55668`. III's Mygas payment callback and shared enrollment path have no nonzero-wallet test once the offer is reached. Growth callers also establish Agility then Intelligence for the disputed final master bytes. These resolve source questions without claiming a new regional layout or a gameplay test.

Searches covered growth/EXP consumers, spell and damage research, encounter bases, shaman symbols, text pointer origins, codec labels, compression, inventory/status, PS2 card containers and actor records. Original source families included rages4calm, Omquark, Raúl Correia, Red Herring, Brisma, plaught-armor, The Bozos and their credited predecessors, plus original guide and tool authors. The new references retain their exact pins and individual credits.

Data Crystal remained inaccessible. Some GameFAQs pages were readable initially but failed on retries. Narrow source reads recovered assembly labels that a repository search missed; a guessed tool-module path was corrected rather than treated as a missing project. These attempts remain in the game-specific candidate ledgers. No additional map editor was confirmed among this pass's sources.

## Pass 3 - 2026-12-30, 09:39 UTC

Useful additions found for every game. Started from commit `0675baa`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Packed inventory, equipment masks, shops and acquisition records](games/bof1/docs/items/index.md) | Complete item effects, regional/GBA layouts and all delivery consumers |
| II | [Inventory cleanup, item categories, weight, resale and party-money addition](games/bof2/docs/items/index.md), plus credited community mechanics notes | Normal stack limits, bank/storage behavior, invalid equipment paths and regional comparisons |
| III | [Gene selection, Fusion and maintenance](games/bof3/docs/dragons/selection.md); [encounter placement and escape](games/bof3/docs/combat/encounters-and-escape.md) | Transformation exits, shifted escape reads in retail memory, final encounter frequencies and regional comparisons |
| IV | [Enemy-skill learning](games/bof4/docs/combat/learning.md) and [combo state/substitution](games/bof4/docs/combat/combos.md) | Full-slot learning disagreement, complete callers and original-game comparisons |
| V: Dragon Quarter | [AP values, movement preview and battle phases](games/bof5/docs/combat/ap-and-turns.md) | Distance-to-AP formula, carryover limits, collision effects and complete turn transitions |

The item chapters distinguish I's exclusion masks from II's permission masks. II's original party-money addition clamps at 9,999,999; the lower save-editor interface limit remains separately documented. III's source establishes upward rounding for maintenance, hybrid row/form IDs and per-column affinity operations. Escape's single low-HP bonus and inclusive random comparison differ from earlier notes; the matching enemy index also differs from the corrected native branch. IV's shared skill ownership and eight equipped slots remain separate, with the full-slot source disagreement left open.

Fresh searches covered inventory addresses, item-table categories, equipment eligibility, shop/resale consumers, hidden items, gene precedence, Fusion, round-end maintenance, encounter placement, escape, skill learning, elemental combos and AP preview. Source families included rages4calm's original instruction consumers and port readers, Pelador/Painsong table schemas, Raúl Correia's source and wiki, Red Herring's notes, plaught-armor's research, The Bozos' runtime notes, original community posts and preserved player accounts. Source names and upstream research credits are retained beside the relevant facts.

The I menu source references a report absent at its pinned path; the implementation was read directly. Pelador's table-list coordinates overlap II/Painsong and were not adopted as I addresses. Original GameFAQs guide routes remained inaccessible. The III Secrets FAQ lead also returned HTTP 403 through a separate retrieval route; Red Herring's credit link was followed without adopting inaccessible formulas or merging author aliases. A pinned wiki snapshot covers area gene objects rather than the new combat-affinity claims. These limits are recorded in the candidate ledgers, rather than counted as exhausted research.

No further map editor was confirmed among these sources. The five-game table continues to distinguish III and IV editing support from viewers, extractors and unresolved leads. No original game files, saves or gameplay tests were used.

Validation passed: 27 content tests and 80 browser cases, with no skipped or flaky cases. The build contains 149 HTML pages, 120 resources, 314 findings and 1,271 search entries. Schemas, numbered sections, 997 source links and 13,433 local/output references passed. The incremental external check requested 27 destinations and reused 650 previous results: 662 available, 14 access-blocked, one timeout and none missing. The new forum, preserved review and Speedrun.com blocks differ from successful content retrieval during research; they are not proof of dead pages.

## Pass 4 - 2026-12-30, 10:39 UTC

Useful additions found for every game. Started from commit `169cc01`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Script flag operand, separate flag stores and native entry contracts](games/bof1/docs/scripting/index.md); rechecked the existing En/Fr/De GBA disassembly record | Complete event language, persistent flag mapping and regional/GBA equivalents |
| II | [Native scene dispatch and flag helpers](games/bof2/docs/scripting/native-events.md), [spell metadata/use gates](games/bof2/docs/combat/spell-records.md), and credited KWhazit/KingMike references | Complete script commands, actual spell costs, description conventions and regional comparisons |
| III | [Learning, Skill Notes and master insertion](games/bof3/docs/combat/learning.md); [form restoration, Weretiger and Influence](games/bof3/docs/dragons/restoration.md) | Retail learner/exit traces, full stock, exceptional status cases and regional/PSP behavior |
| IV | [Field geometry, tile variants, model records and packet ordering](games/bof4/docs/graphics/index.md), plus a preserved original model/texture discussion | Animation/skeleton data, complete asset formats and full-slot learning caller flow |
| V: Dragon Quarter | [GS image transfers, sampling, CLUT state and alpha](games/bof5/docs/file-formats/gs-textures.md), with hardware-reference provenance | Archive compression, full asset containers, drop routines and original transfer traces |

III's learning table now has checked standard/Peco divisors, separate trait/difficulty fields and the direct-target retry branch. Battle learning, normal master lessons and return-to-Notes handle insertion results differently. Form restoration follows separate human HP, AP and status values; large-form merging is distinct from Fusion. The IV/V graphics notes separate stored records, runtime state and host safeguards instead of treating them as one texture or model format.

Fresh searches covered script cursors, flag helpers and carry results, spell description/target fields, Examine odds, Skill Ink, transformation exits, Influence, field geometry, GS transfers, texture dimensions, palettes and map-editor leads. Sources included pinned code and symbols from rages4calm, Raúl Correia, Red Herring, plaught-armor and The Bozos; KWhazit's original pages; preserved KingMike and ZenHAX research; Cameron Hamm's dated RPGFan review; SLTE/RRPG; original discussion posts; PS2Tek and Lion's PS2SDK header. Researchers, publishers, mirror hosts and fork maintainers remain credited in their own roles.

Alternative routes recovered wiki history and the preserved lionheartuk/puggsoy discussion. The original KingMike and ZenHAX sites, linked Wayback route, some GameFAQs/Neoseeker discussions, Data Crystal raw route and a source-referenced `design-rando.md` remained inaccessible or absent. KWhazit's English spell offset differs by `0x200`; its image-header convention remains unresolved rather than silently normalized. Normmatt's existing disassembly target was rechecked without inventing a relationship to the separate USA project or adding a duplicate resource.

Map/level-editor searches covered all five games, including Japanese terms. I's old Vizzed result is a request for programmers, II's level-editor lead concerns stat growth, and V's generic ISO-editor listing supplies no map-editing evidence. III and IV's existing editing projects were reidentified. The five-game map editor table remains unchanged; these results do not establish that no other editor exists. No game files, attached game samples or gameplay tests were used.

Validation passed for 27 content tests and 80 browser cases, with none skipped or flaky. The build contains 156 HTML pages, 126 resources, 352 findings and 1,368 search entries. Schemas, numbered sections, 1,065 source links and 14,353 local/output references passed. The incremental external check requested 39 destinations and reused 676 results: 698 available, 15 access-blocked, one timeout and one missing original endpoint. The checker exited with failure for ZenHAX's repeated HTTP 404; its readable canonical ResHax preservation is the cited source. The original URL remains as dated provenance, with its status recorded.

## Pass 5 - 2026-12-30, 11:47 UTC

Useful additions found for every game. Started from commit `9787baf`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Sprite ownership, visibility, dynamic tile patches and separate GBA portraits](games/bof1/docs/assets/index.md), plus a credited Terminus translation reference | Complete animation callers, graphics loading/compression and regional relocation |
| II | [Sprite descriptors, piece fields, visibility, queues and animation timers](games/bof2/docs/assets/sprites.md), plus a scoped viewer discussion | Alternate emitters, full animation call chains, tile loading and regional relocation |
| III | [Shop prices/transactions](games/bof3/docs/items/shops.md) and [status/hit checks](games/bof3/docs/combat/status-application.md), with original discussion credits | Full stock generation, unusual inventory states, all effect dispatch and regional/PSP comparisons |
| IV | [Field actors and sprite banks](games/bof4/docs/graphics/sprites.md), [NPC messages and merchant dispatch](games/bof4/docs/scripting/talk.md) | Animation commands, full script semantics and remaining learning callers |
| V: Dragon Quarter | [Inventory records, item kinds/states and name lookup](games/bof5/docs/save-data/inventory.md) | Original acquisition/drop paths, identification flags, raw serialization and colony formulas |

III's shop source fixes Coupons at a nonstacking 20% purchase discount, with the Genmel Flier replacing it with 30% at two shop IDs. Unit-price rounding, antique base-price multiplication and inventory ownership are separate calculations. Its status reference follows original Intelligence-based research through rate tables, blocker checks, queued actions and Paralyzer's mask-based resistance bypass. second_advent and ChrisTurk receive separate resource and README credits for their original posts.

Searches covered sprite/animation formats, OAM ownership, culling, tile patches, portrait readers, shop price/discount consumers, status/accuracy, field actors, message dispatch, inventory naming/state and colony mechanics. Sources included rages4calm's instruction readers and port observations, Raúl Correia's pinned code, Red Herring's notes, original second_advent/ChrisTurk discussions, RRPG, plaught-armor's field research, The Bozos' inventory/text readers, original translation pages and VG Resource posts. Hardware windows, stored data, original instructions and host observation features remain distinct.

TCRF, SNESdev, some original FAQ/discussion routes and both newly found Ben Siron guide mirrors remained inaccessible after alternatives. Colony FAQ retrieval also failed; Neozoid's play log and a readable ResetEra discussion did not establish a reliable job formula. A guessed III price-helper path returned 404; repository search located the shared definition. Jazz Stewart's readable Cheat Code Central page gives a 10% Coupons tip that conflicts with the checked 80% price selector and RRPG; it was recorded without being adopted or labeled a regional change.

Map/tile-editor searches tried numeric game-title variants and alternative catalogues. Results reidentified existing tools, a general II editor and the previously recorded I proposal; no further editing-capable map tool was confirmed. Viewer, sprite replacement and observation support did not change the five-game table. No original game files, sprite/palette assets, saves or runtime tests were used.

Validation passed for 27 content tests and 80 browser cases, with none skipped or flaky. The build contains 163 HTML pages, 130 resources, 391 findings and 1,460 search entries. Schemas, numbered sections, 1,139 source links and 15,217 local/output references passed. The external check requested 24 destinations and reused 713 results: 716 available, 19 access-blocked, one timeout and the previously recorded original ZenHAX 404. That known original-source URL still makes the checker exit with failure; its cited preservation remains available. New automated access blocks on the readable research discussions were recorded separately from missing pages.

## Pass 6 - 2026-12-30, 12:51 UTC

Useful additions found for every game. Started from commit `089fd46`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Snes9x state blocks, live/persistent records, HP/AP label disagreement and dragon-mask research](games/bof1/docs/save-data/states.md), plus credited existing state editors | Exact regional identity, all record-matching cases, persistent copies and broader state compatibility |
| II | [Original save transfers, slot selection, validation, write order, erase and position snapshots](games/bof2/docs/save-data/native-saves.md) | Complete synchronization, two gate bytes, coordinate callers and regional/GBA comparisons |
| III | [Manillo exchanges and fishing rewards](games/bof3/docs/fishing/trades-and-rewards.md), [reprisals and Counter](games/bof3/docs/combat/reprisals.md), and original fishing/forum references | Complete postgame and rank-refresh callers, unusual inventory states, missed/multihit replies and remaining scripted overrides |
| IV | [Steal arithmetic, reward stages, drops and growth](games/bof4/docs/combat/rewards.md) | Full acquisition/Charm consumers, conflicting historical roll sizes, complete allocation and regional behavior |
| V: Dragon Quarter | [Module headers, generated sections, symbol selection and shared-slot registration](games/bof5/docs/file-formats/modules.md) | Original constructor/header interpretation, relocation, initialization and complete executable extents |

Searches covered state versus battery containers, save consumers, integrity sums, roster matching, fishing exchanges and gifts, reprisal queues and rate bounds, steal/drop consumers, EXP payout, MWo3 size origins, retained symbols and map/level editors. Source families included Fuindin and Snes9x, rages4calm, Lucasifium, Raúl Correia, Red Herring, RRPG, plaught-armor, The Bozos and the credited Onimusha/VP2S predecessors. Historical Zophar announcements, original forum posts and the attributed preservation of ElectroSpecter's FAQ supplied separate community evidence. Creators, contributing researchers, announcement writers and hosts retain their own credits.

I's state readers disagree about HP/AP order; the live panel consumer corroborates the live interpretation without proving every persistent or GBA field. III's fisherman has separate frog, rod and pen branches, with nested earlier-reward checks. The complete producer/callback for event flag `0x92` remains unresolved after alternative scenario-source reads. Its generic enemy reprisal uses a fixed threshold of 70 rather than the rebuilt enemy stat. IV's annotated steal boundaries differ from the note's printed inequalities and an older shared formula; both provenance and the unresolved disagreement remain visible. V's generic constructor branch is constrained by the preparation scanner's trimmed span, so its existence is not advertised as demonstrated Dragon Quarter constructor support.

The_Fake_God's original site, Beast1029's guide body, several III reprisal/skill discussions and the original fishing FAQ route remained inaccessible after alternatives. IV's linked original formula topic, its next page and the Neoseeker guide also remained inaccessible. The readable SuperCheats fishing preservation identifies ElectroSpecter and named contributors; its lower-rank thresholds and grouped reward description are kept distinct from US source observations. Search snippets were not substituted for unread original formulas. Access results and unresolved leads remain in each game's candidate records.

Fresh English, numeric-title and Japanese map/level-editor searches covered all five games. I's request lead and II's monster/stat utilities did not establish map editing. III and IV retain their documented editors; no further editing-capable tool was confirmed. Viewers, extractors, proposed projects and generic catalogue mentions do not change the five-game editor table. No original game files, saves, extracted assets, protected music, upstream builds or game runtime were used.

Validation passed for 27 content tests and 80 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with none skipped or flaky. The build contains 169 HTML pages, 136 resources, 432 findings and 1,556 search entries. Schemas, numbered sections, 1,212 source links and 16,079 local/output references passed. The external check requested 38 destinations and reused 735 results: 748 available, 23 access-blocked, one timeout and the known original ZenHAX 404. That dated original endpoint still causes the external checker to exit with failure; its cited preservation remains available. Automated blocks on the newly read forum and FAQ preservation pages are recorded separately from missing pages.

## Pass 7 - 2026-12-30, 13:55 UTC

Useful additions found for every game. Started from commit `e780299`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Spell records, learned lists, command routing and original versus rebalance rules](games/bof1/docs/combat/magic.md) | Complete original effect dispatch, AP deductions, status selectors and regional/GBA comparisons |
| II | [Per-target magic, Wisdom/equipment coefficients, enemy trait priority and integer dragon AP scaling](games/bof2/docs/combat/magic-damage.md) | Full dispatch, state-bit producers, final HP application, dragon group callers and regional equivalents |
| III | [Pilfer/Steal and victory drops](games/bof3/docs/items/steal-and-drops.md), [Fairy merchant catalogues and stock prefixes](games/bof3/docs/fairy-village/merchants.md), and an explicit expedition-timing disagreement | Complete interaction timing, original encounter events, full inventories, duplicate merchant rooms and retail/version comparisons |
| IV | [Master IDs, meeting/progress fields, counter readers and incomplete reward lists](games/bof4/docs/masters/index.md) | Original enrollment/giver callbacks, prerequisite branches, milestone widths and full-slot result handling |
| V: Dragon Quarter | [Versioned native-port checkpoint headers, sections, readiness and restore scope](games/bof5/docs/save-data/checkpoints.md) | Cross-build compatibility, full component recovery and original save/SOL serialization |

III's fixed merchant catalogues are selected by subtype and style; the room level becomes a count over their existing order. Supporting workers affect development even when only the first worker receives the shop role. The US exploration deadline remains 6/12/18 battles, while RRPG lists 10/20/30; no regional cause is established. Pilfer and Steal share the stealing roll but use different damage effects. Defeat collection, displayed rewards and later unchecked inventory insertion remain separate stages, including the sixteen-slot/fifteen-count boundary.

I's optional balance changes remain separate from original spell thresholds, command routes and defending behavior. II's first Wisdom breakpoint is 15, its equipment reductions use stored integer coefficients, and its dragon branch truncates AP before the squared ratio. IV's tracker reads are scoped to the host feature, including its wider Ryu-level read and one-based progress index. V's checkpoint format belongs to the inspected BozoEngine dependency; it is not relabeled as a retail save or SOL format. No upstream game tool or runtime was executed.

Searches covered magic/status consumers, natural commands, per-target rolls, dragon AP, steal/drop state, Charm writes, merchant development, master counters, checkpoint compatibility and map/level editors. Sources included rages4calm's pinned original instructions and port comments, Raúl Correia's source, Red Herring's notes, plaught-armor's tracker, The Bozos' port and BozoEngine `0.7.93` at `82209c15`. KWhazit, 攻略大作戦, Novalia Spirit, RRPG, Almar's Guides, selected original GameFAQs discussions and Beto-b4 supplied separately scoped references. Tony H's credited IV milestone location is retained under that exact name; the player list's unknown individual authors are not invented.

Fresh retries of Novalia Spirit's guide, Ben Siron's original and changed mirror routes, III's village/Secrets/Enemy Database references, an IV guide candidate and StrategyWiki encountered access barriers. The way78 about page had garbled decoding, while its homepage supplied readable maintainer credit. Following RRPG's actual navigation recovered the village/job pages after an unusable guessed path. A numbered SuperCheats attempt identified a different author/title and was excluded from merchant evidence. Accessible original source and alternative references supplied the published facts; snippets and proposals were not substituted for unseen implementations.

DHverso's inspected translation tree contains documentation and images, so its resource now leaves implementation-source availability unknown. The tree review did not retrieve those assets or establish an unseen parser implementation.

Room/tile, compact-title, numeric/Roman and Japanese map-editor searches covered all five games. spiiin's historical catalogue supplied a separate zanto monster-editor lead for II, but its original utility listing was inaccessible and no map support was established. III's previously recorded custom-area experiment was reidentified, rather than promoted to an editor. IV's existing field editor and V's generic ISO-editor listing retain their separate scopes. No additional editing-capable map tool was confirmed among the checked results. The index now prints the documented USA release for III and the USA native-port target for IV. No original game files, snapshots, saves, extracted images or protected music were downloaded or generated.

Final validation passed for 27 content tests and 80 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with none skipped or flaky. The build contains 175 HTML pages, 142 resources, 469 findings and 1,648 search entries. Schemas, numbered sections, 1,294 source links and 16,962 local/output references passed. The external check requested 30 destinations and reused 771 results: 775 available, 24 access-blocked, one timeout and the known original ZenHAX 404. That original endpoint still makes the external checker exit with failure; its cited preservation remains available. The newly read second_advent thread returned an automated HTTP 403, recorded separately from missing pages.

## Pass 8 - 2026-12-30, 14:54 UTC

Useful additions found for every game. Started from commit `13be920`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Physical attack consumers, weapon targeting, type bonuses, AP effects and field healing](games/bof1/docs/combat/attack-effects.md) | Complete hit/critical decisions, effect consumers, final HP application and regional/GBA equivalents |
| II | [Physical-damage stages and source disagreements](games/bof2/docs/combat/physical-damage.md), a shared magic-flag correction and [monster-editor/viewer references](games/bof2/docs/tools/index.md#22206) | Complete lookup values, field producers, final HP writes and regional/GBA comparisons |
| III | [Action order and EX state](games/bof3/docs/combat/turn-order.md), [area changes and camp returns](games/bof3/docs/maps/transitions.md), with original bug and route credits | Level-99 loads, enemy EX activation, return-record writers, scene overrides and regional/PSP comparisons |
| IV | [Field steps/collision](games/bof4/docs/maps/movement.md), [encounter budgets](games/bof4/docs/maps/encounters.md) and an [existing Android map/actor reader](games/bof4/docs/maps/tracking.md) | Full attribute meanings, original budget rolls, complete scene coverage and other revisions |
| V: Dragon Quarter | [Direct warp records, native call contracts and host navigation](games/bof5/docs/maps/index.md), plus an [existing Android field/battle reader](games/bof5/docs/maps/tracking.md) | Original collision responses, conditional arrivals, full native actor consumers and emulator/revision coverage |

III's command-entry order differs from action execution order. The priority reader uses the whole ability-type byte, item commands have their own bonus, and equal scores do not make the complete sort stable. The third-position EX flag report is credited to N.o.G through Red Herring's original notes. The matching level-99 table boundary and caller branches for enemy EX need further evidence before assigning retail behavior.

III's exit reader stages a destination while callers issue the request. Same-area requests skip the archive-load branch but still run entry setup. World-map points and camp destinations use separate readers; Start and menu entry write the saved return record differently. Return consumers use fixed facing, and scene event flag 119 is decimal (`0x77`). No full transition graph or complete editor coverage is claimed.

I's upstream original-code findings remain distinct from its optional balance changes. II's sixteen-bit BIT test uses byte `+$6C` bit 7, correcting the earlier `+$6B` byte label without changing the magic arithmetic. IV's native replacements and rate mods retain their own scope. V's generated destination filters, rounding and navigation rules describe host choices, while Pixel Navigator's prepared packs and scene signatures remain separate from retail containers.

II's pinned enemy coefficient table contains 64, 96, 128, 64 and applies its term before damage-tier selection. The differing eighth-step factors and order reported by Arceor_Koga/Fionordequester remain credited and unresolved. Following the disassembly's provenance recovered zanto1's original monster-editor source, including unapplied header detection and names omitted by the save path. Wanderbar, vSNES discussion and Dindo's translation references retain their separate author, host and download limitations.

Searches covered attack/accuracy consumers, enemy decisions, field healing, weapon AP effects, physical lookup tiers, C# editors, translation support, action priority, equal-score ties, EX bugs, level boundaries, area/camp routing, field passability, encounter budgets, native warp contracts and Android readers. Sources included rages4calm, zanto1, the credited Arceor_Koga/Fionordequester research, Raúl Correia and contributors, Red Herring/N.o.G, RRPG, みるきぃ, や, plaught-armor, The Bozos and ChimeraGaming. Original researchers, contributing reporters, preservation authors and hosts remain distinguished.

Original I formula/Q&A and monster-stat routes, alternative Data Crystal endpoints, Elemental Resurgence follow-ups, Wanderbar package/source links, the vSNES homepage and Dindo's second page remained inaccessible. III's linked Nicovideo article, Random stuff retry and a Neoseeker FAQ route also remained unavailable. Original code, source-linked repositories, Kyrios's directory, the preserved Mystica/creaothceann discussion and readable route notes supplied alternatives. No formula or implementation was adopted from an unread page or snippet.

IV/V searches also followed original Code Hut listings and visible Reddit comments to source. Pixel Navigator's recursive tree request failed twice with a transport error; bounded directory reads recovered the needed Java source. The actual Code Hut listing replaced an unavailable guessed path. The IV rate mod's multiplication comment differs from its wrapper's recalculated subtraction; both are retained with a derived example, without a runtime claim.

Fresh map/editor searches covered all five games using numeric/Roman titles, GBA/map/room/tilemap terms and Japanese editor/tool terms. III and IV's existing editors were reidentified. II's monster utility, vSNES backgrounds, translation tilemaps and the IV/V Android trackers did not establish game-map editing. No additional editing-capable project was confirmed, so the five-game editor table remains unchanged. No original game files, saves, asset packs, linked artwork, protected music or upstream runtime were used.

Final validation passed for 27 content tests and 80 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with none skipped or flaky. The build contains 184 HTML pages, 150 resources, 516 findings and 1,767 search entries. Schemas, numbered sections, 1,418 source links and 18,109 local/output references passed. The external check requested 36 destinations and reused 799 results: 808 available, 25 access-blocked, one timeout and the known original ZenHAX 404. The original utility-1180 listing returned HTTP 403; zanto1's source supplied its independently inspected implementation. The known ZenHAX endpoint still makes the external checker exit with failure, while its cited ResHax preservation remains available. The D-Ratio FAQ timeout remains an unresolved access result.

## Pass 9 - 2026-12-30, 16:00 UTC

Useful additions found for every game. Started from commit `dc1e50d`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [USA GBA state gates, position-query chain, object callbacks/countdown and RAM stores](games/bof1/docs/engine/gba-state.md), including differing helper definitions | Query semantics, coordinate units, complete scheduling, serialization and regional equivalents |
| II | [Healing/revival, absorption, cure masks and selected HP application sites](games/bof2/docs/combat/recovery.md) | Spell-to-entry mapping, final death transitions, success checks, flag producers and field/GBA equivalents |
| III | [Healing, revival, HP writes and Guts](games/bof3/docs/combat/healing-and-hp.md); [casino selector, multiplier rows, scoring and rewards](games/bof3/docs/fairy-village/casino.md) | Complete targeting, willpower reset callers, casino entry/reset conditions, original RNG behavior and regional/PSP comparisons |
| IV | [Save command/autosave behavior](games/bof4/docs/save-data/operations.md), [raw-card allocation and separate integrity layers](games/bof4/docs/save-data/cards.md), with platform and editor references | Native save/load traces, full failure behavior and current PC interoperability |
| V: Dragon Quarter | [Save-picture capture, original save consumers and host rendering bridge](games/bof5/docs/save-data/pictures.md) | Original checksum body/span, picture file offset, timing, colony/SOL consumers and regional comparisons |

I's USA GBA source labels an IWRAM address as EWRAM. Its separately named helper and a bundled neighboring definition also use different indexes; the page preserves that discrepancy and the project's matching-versus-attempt distinction. The earlier thirteen-record matching-pool claim was corrected. II's selected revival entry accepts 192 byte values before other gates, while KWhazit reports Renew at 70%. The unresolved spell-to-entry mapping prevents treating those as a proven regional change. Its absorption coefficient is 76/256 before the cap, and displayed AP results can exceed the actual increase.

III's ordinary healing reads the recipient's Holy factor, while fixed items and revival use separate effects. Quarter revival rounds upward in the checked III path; II's selected entry shifts maximum HP before negation. Guts compares lethal damage's margin with current willpower, then a later survival phase restores one HP and halves that current value. Original Clankgun72/second_advent discussion credit and Red Herring's earlier notes are retained.

III's casino games share the saved selector at payload `0x01A`. High & Low has two batch multiplier rows and a continuation threshold rather than a winning-pot cap. Cash-out adds the gross pot to the earned-Zenny record before wallet clamping. Numbers allows repeated guess digits, uses separate prize banks and leaves the award step after failed inventory insertion. Conditional prize weights are arithmetic under stated uniform/independent-draw assumptions, not measured odds.

The header, casino section and credits of Thundercleese/Incossee's guide were recovered through a readable preservation. Jim Irwin receives correction credit; Likander is identified as uploader and Scribd as host. The original FAQ endpoint remains unavailable. Its payout list corresponds to one source row, and its maximum-visible-card claim differs from the inspected deal path. The full guide was not copied or independently verified. An alternative walkthrough's host contributor and original-author relationship remained unresolved, so no new creator attribution was invented.

IV's save option substitutes a map kind only at two menu callers. Autosave's saved-map bookkeeping is updated before a failed write, affecting retry behavior. Raw save length, allocated card block size and frame XOR are separate layers. Martin Korth and PSX-SPX contributors retain platform-documentation credit; John's web editor remains an attributed partial claim with server processing and unspecified PC revision. V's picture comments identify original save/checksum consumers, while the host image resampling, empty-output fallback and synchronization retain their own scope.

Searches covered GBA state/position/object consumers, original HP application, healing/revival, status masks, AP effects, healing resistance, Guts, casino payouts/prizes, save scheduling, card allocation, capture timing and save-picture consumers. Sources included pinned Adeelshah001, rages4calm, Raúl Correia, Red Herring, plaught-armor and The Bozos work; gbadoc and PSX-SPX; KWhazit, RRPG and original community posts; and attributed guide/editor pages. Original research, later comments, preservation and host features retain separate credits and scope.

Ben Siron's Handbook retry and five III healing FAQ/discussion routes remained inaccessible. The II healer discussion was readable before a later request failed. Original Ant Colony and alternative FAQ routes also remained unavailable. Incorrect PSX-SPX/About paths were resolved through actual links; guessed source/license paths were kept separate from canonical resources. III's original village FAQ, VegasDave mirror and linked historical modding-tool discussion failed through direct or canonical-host alternatives. The readable guide preservation supplied the selected facts without importing unseen formulas or claiming complete coverage.

Fresh map/editor searches covered all five games with ABFE/GBA, terrain, level, room, numeric/Roman and Japanese tool terms. Go-Iowa's I proposal, a II YY-CHR graphics tutorial and Kyrios's historical III catalogue supplied alternative leads. The catalogue's XtraT credit does not identify the tool creator or establish map editing; its actual linked discussion remained inaccessible. Existing III/IV editors were rechecked, while V's ISO-editor listing retained its narrower scope. No additional editing-capable map project was confirmed, so the five-game table remains unchanged. No original game files, saves, extracted pictures, protected music or upstream runtime were used.

Final validation passed for 27 content tests and 80 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with none skipped or flaky. The build contains 191 HTML pages, 154 resources, 561 findings and 1,872 search entries. Schemas, numbered sections, 1,510 source links and 19,082 local/output references passed. The external check requested 35 destinations and reused 833 results: 838 available, 28 access-blocked, one timeout and the known original ZenHAX 404. The newly read Guts and II healer discussions, plus the original village FAQ, returned automated HTTP 403 responses. Those blocks remain separate from missing pages. The known ZenHAX endpoint still causes the external checker to exit with failure; its cited ResHax preservation remains available. The D-Ratio FAQ again exceeded the request timeout.

## Pass 10 - 2026-12-30, 17:00 UTC

Useful additions found for every main game. Started from commit `617685a`; the consecutive no-new count remains zero. Coverage now includes VI and the other official Breath of Fire games.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Movement/followers](games/bof1/docs/maps/movement.md) and [release history](games/bof1/docs/versions/history.md) | Collision/event consumers, special forms, escape behavior and regional/GBA equivalents |
| II | [Counted encounters and accessory priority](games/bof2/docs/maps/encounter-steps.md), plus [release history](games/bof2/docs/releases/history.md) | Conditional-state scheduling, original random distributions and regional/GBA equivalents |
| III | [Resting, field healing and willpower](games/bof3/docs/characters/field-recovery.md); [Fortune/record messages](games/bof3/docs/fairy-village/fortune-and-records.md); [release history](games/bof3/docs/releases/history.md) | Every rest/relabel caller, counter producers, localized message meanings and regional/PSP comparisons |
| IV | [Recovery](games/bof4/docs/combat/recovery.md), [village crops/inn reports](games/bof4/docs/fairy-village/index.md) and [release history](games/bof4/docs/releases/history.md) | Crop timing/group quirks, recovery callbacks and revision comparisons |
| V: Dragon Quarter | [Motion fields and blending](games/bof5/docs/graphics/motion.md), plus [release history](games/bof5/docs/releases/history.md) | Original animation decoding, transition callers, model references and regional layouts |
| VI | [Service history](games/bof6/docs/versions/index.md), [platforms/accounts](games/bof6/docs/technical/index.md), combat, fishing, village systems and dated character references | Client versions, data formats, full update chronology, formulas and provider-transfer rules |
| Other official games | [Four standalone Japanese mobile games](docs/other-games.md), with carrier editions kept distinct | Initial fishing i-mode date, other carrier dates, revisions and technical formats |

I's original movement annotations remain separate from the native running option. II's first matching accessory takes priority; its counted-step trigger can bypass later adjustments. The 64-row helper supports conditional arithmetic under stated assumptions, without a measured random distribution. Taihen's original Portuguese VWF announcement was recovered, while the linked package version remains unchecked.

III's camp, inn and scripted-rest helpers write different status and willpower fields. Derived/base changes do not necessarily refill the current Guts value. Fortune labels use worker battle counts, room ordinals, fixed caps, exclusions and per-row uniqueness. The inspected builder/reader do not directly read Intelligence; the preserved player guide reports an Intelligence effect. That difference remains scoped to these routines. Inn record readers format existing counters without establishing every producer or refresh caller.

IV crop notes identify consumers, ingredient slots, thresholds and branch-order limits, with player inn-counter reports kept separate. Dragon Quarter's retained poses and cache guards belong to its native port; they do not establish an on-disc animation format.

VI's PC/Android service opened on 24 February 2016; iOS followed on 12 July. Gameplay ended on 27 September 2017 at 13:59 on the Japanese service schedule. DMM's February account instructions and the later COG route remain distinct. The closure Q&A separates lost gameplay/saves from the refund screen. Development targets and changing character descriptions remain dated reports. Readable archive capture metadata does not establish a complete replay or offline service.

The mobile list confirms Breath of Daifugō, Dragon Fisherman and two IV action RPGs. Fishing's December 2004 Vodafone record precedes its October 2005 au BREW release. Later carrier editions stay with their title; numbered-game ports stay with their parent guide. Japanese names are retained, and reference translations are labeled.

Searches covered movement, counted encounters, recovery, fortune labels, record counters, crop consumers, motion transitions, service/accounts, official mobile games, regional artwork and release history. Sources included pinned rages4calm, Adeelshah001, Raúl Correia, Red Herring, plaught-armor and The Bozos work; original community research and guides; Capcom/DMM announcements; Nintendo/PlayStation references; contemporary reporting; and preserved Capcom catalogues. Creators, interview participants, writers and hosts retain separate credits.

Original escape, handbook, Japanese monster, VWF-topic and selected III guide/discussion routes remained inaccessible. Alternatives supplied selected facts without filling unseen gaps. Fresh English/Japanese map-editor searches reidentified III's Studio and IV's native-port editor. No additional editor was confirmed for I, II, V or VI. No game client, ROM, save, original asset bank, protected music or upstream game runtime was used.

The README keeps its short text indexes. The website adds six game cards, regional artwork, resource shortcuts, a subject directory and a sitemap. Verified regional covers and VI's Mel Kishida promotional illustration display as small remote images with original-source links and credits. Japanese artwork loads by default and replaces missing or failed English artwork. No publisher reuse license or ownership is claimed. No cover was generated, no VI box was invented and no artwork file was copied into the repository. Artwork publication dates remain distinct from game release dates.

Final validation passed for 31 content tests and 95 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with none skipped or flaky. The browser checks loaded all six Japanese images and exercised regional selection and image-failure fallback. The build contains 220 HTML pages, 186 resources, 619 findings and 2,118 search entries. Schemas, numbered sections, 1,724 source links and 21,744 local/output references passed. The external check requested 77 destinations and reused 866 results: 908 available, 33 access-blocked, one timeout and the known original ZenHAX 404. Two previously inspected archive captures returned HTTP 429; Capcom's unavailable guideline pages and a guide preservation returned HTTP 403. These access results remain distinct from missing pages. The original ZenHAX endpoint still makes the external checker exit with failure, while its cited ResHax preservation remains available.

## Pass 11 - 2026-12-30, 18:02 UTC

Useful additions found for all six main games and the official mobile references. Started from commit `7538de7`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Status/death stores, AP subtraction and field casting routes](games/bof1/docs/combat/status-and-casting.md) | Earlier affordability checks, complete effect consumers and regional/GBA equivalents |
| II | [Spell execution, AP words and item reservation/refund paths](games/bof2/docs/combat/action-use.md) | Full caller/outcome mapping, original random distributions and arbitrary malformed inputs |
| III | [Gift worker rewards and counted battles](games/bof3/docs/fairy-village/gifts.md) | Interaction dispatch, counter history, reported threshold disagreements and regional/PSP comparisons |
| IV | [Junk smith and armor consumers](games/bof4/docs/items/index.md), [birth profiles and crop reports](games/bof4/docs/fairy-village/profiles-and-reports.md) | Crop timing/group quirks, armor-trigger order, probability encoding and revision comparisons |
| V: Dragon Quarter | [Enemy route work and Timer 0](games/bof5/docs/maps/route-timing.md) | Complete route algorithm, collision conversion and real-console/regional timing |
| VI | [EXE delivery, Android image selection and advertised compatibility](games/bof6/docs/technical/client-and-requirements.md) | Client identifiers, original requirements, asset-selection rules and complete update history |
| Other official games | [Kioku no Daiju and selected i-mode controls/village rules](docs/other-games.md) | Post-launch catalogue/build evidence, carrier details and original data formats |

I's guarded original stores remain separate from optional native changes. A word-sized subtraction is not a proven saturation rule or a complete affordability check. II's spell path has a maximum-AP sentinel and uses the resulting spell row after replacement. Item reservation, retention and cleanup are separate count writes, with different validity predicates.

III's battle counter advances in the field's battle-request branch before a result exists. The full gift table includes exact 7/77 windows and ring thresholds of 201/500. Each worker keeps its own anchor, and a failed one-item insertion preserves that anchor. Original player reports that give different counted totals remain unresolved rather than being silently corrected or assigned a regional cause.

IV's birth-note table supplies base profiles and overlay-specific locations without a complete selection equation. Alltra's crop experiments disagree with the later summary's spoil cutoff; their versions and assumptions stay separate. Junk recipes have ordered rules and distinct armor consumers. V's original Timer 0 budget reads remain separate from the host checkpoint calibration and its engine-mode option.

VI's developer interview corroborates the EXE choice and reports an earlier Android image-selection problem. It does not establish a playable browser build, engine or archive format. The February event's Android 4.2 threshold differs from the catalogue's launch-dated 4.1 figure; no client identifiers resolve that difference. September test feedback describes intended changes rather than a complete patch manifest. 原孝則, 御簾納直彦, 坂本ビス太, Capcom and the publishing hosts retain their respective source roles.

Contemporary 2011 reporting identifies Kioku no Daiju as Capcom's third IV mobile action RPG and schedules it for May 2 on i-mode. That scheduled date is not promoted to a verified client timestamp. Neighboring Flash/three-carrier releases do not establish its platform support. The 2008 i-mode review separately documents AP, controls, fairy attributes and colony layout; the launch summary and review disagree on Fairy Stone totals. No client or data extraction resolves that discrepancy here.

Searches covered status/cost consumers, field menus, item accounting, gift anchors, counted battles, crop outcomes, smith rules, route budgets, client delivery, dated device requirements and overlooked official mobile titles. Sources included pinned rages4calm, Raúl Correia, Red Herring, plaught-armor and The Bozos work; KWhazit and original community reports; PSI-Rockin's platform reference; Capcom statements and developer interviews; and credited Japanese release/review coverage. Original research, later summaries, interviewees, writers and hosts remain distinct.

Inaccessible forum pages, guide bodies and original notices remain leads. An indexed [community discussion](https://gamefaqs.gamespot.com/boards/196818-breath-of-fire-iv/80594289) led to the 2011 reports; direct body retries failed, and its 3D and preservation claims were not adopted. Additional original fishing-launch and mobile catalogue dates remain unresolved. Fresh English/Japanese map-editor checks across the main games did not establish another editing-capable project. III's Studio and IV's native-port editor remain the confirmed entries. No game packages, original data banks, saves, protected music or upstream game runtime were used.

Final validation passed for 31 content tests and 95 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with none skipped or flaky. The build contains 227 HTML pages, 194 resources and 653 findings. Schemas, numbered sections, 1,827 source links and 22,592 local/output references passed. The external check requested 18 destinations and reused 941 results: 922 available, 35 access-blocked, one timeout and the known original ZenHAX 404. The newly cited crop discussion returned HTTP 403 on both pages despite the earlier readable first-page body; its later page was not treated as fully inspected. The D-Ratio FAQ timeout remains unresolved. The original ZenHAX endpoint still causes the external checker to exit with failure, while its cited ResHax preservation remains available.

## Pass 12 - 2026-12-30, 19:10 UTC

Useful additions found for all six main games and the official mobile references. Started from commit `276098c`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Spell/equipment gates](games/bof1/docs/combat/effect-gates.md): undead/type checks, robe fields, result flags and flat ATK-up inputs | Original AP affordability, complete effect consumers and Japanese/GBA equivalents |
| II | [Action dispatch and unused-item returns](games/bof2/docs/combat/action-outcomes.md), plus recovered Handbook sections | Full outcome-flag producers, escape branches, malformed offsets and regional/GBA equivalents |
| III | [Gift callbacks, rest and saved counters](games/bof3/docs/fairy-village/gifts.md), [inn callbacks and Fortune refresh](games/bof3/docs/fairy-village/fortune-and-records.md) | Earlier conflicting player counts, complete story paths and regional/PSP comparisons |
| IV | [Armor dispatch, Wisdom stores and Midas arithmetic](games/bof4/docs/items/armor-consumers.md) | Crop timing, armor-trigger scheduling, complete payout callers and revision comparisons |
| V: Dragon Quarter | [Interaction triggers](games/bof5/docs/maps/interactions.md), [European importer checks](games/bof5/docs/file-formats/text.md#50745) and [laboratory reports](games/bof5/docs/fairy-colony/index.md#51804) | Native route algorithm, full collision/trigger rules, colony counters and regional comparisons |
| VI | [Distribution/account identifiers](games/bof6/docs/technical/distribution-and-accounts.md) and [selected service updates](games/bof6/docs/versions/updates.md) | Exact client revisions, original Windows requirements, archive formats and complete update history |
| Other official games | [Daifugō Java edition, fishing handsets and action-RPG controls](docs/other-games.md) | Initial carrier dates, post-launch Kioku evidence, Fairy Stone discrepancy and original formats |

III's setup indices, callbacks and scene modes are separate identifiers. The selected save/load path carries both the shared battle word and individual worker anchors; the inspected ordinary rest helpers do not reset them. A later deleted-account reply supports the 500-battle Spirit Ring boundary without explaining the earlier report's different counts.

IV's Midas instructions add 25 before dividing positive damage by 50. They do not add 25 Zenny after taking 2 percent. The accumulated reward word and field wallet remain separate. II's reservation-return paths use different validity tests and continuation gates; a table-row label is not necessarily the stored action byte.

V's teleporter triangles are distinct from door/exit segments. Its importer recognizes a donor filename, clears a low pointer bit and keeps the first canonical scene copy; these checks do not certify every European revision or repeated block. The preserved laboratory posts supply player observations, without a recovered timing formula.

VI's store identifiers identify listings rather than binaries. The earlier COG-test notice and later DMM/public-test progress rules remain separate from the August production-provider route. Selected March, April, May and October reports record implemented content without establishing complete client version history. Mobile carrier and handset claims remain attached to the particular title and edition.

Searches followed original instruction guards, dispatch/cleanup callers, village actor setup, save declarations, regional text readers, Japanese colony discussions, store links, account notices, dated updates and official mobile reporting. Source families included rages4calm, Raúl Correia and contributors, Red Herring, plaught-armor, The Bozos, original guide writers and posters, Capcom statements and contemporary Japanese reporting. Ben Siron, James Greene and preservation uploader lizardon retain separate roles in the recovered Handbook reference.

Some original Handbook, Caldor, Neoseeker, GameFAQs, crop-discussion and historic-guide routes remained inaccessible. Selected indexed Ant Colony FAQ sections were recovered, while direct replay still failed. Archive replay for a later mobile catalogue returned HTTP 429; the Kioku official-site jump returned HTTP 403. Historical VI store endpoints returned HTTP 404. These barriers do not establish source exhaustion or supply missing client data.

Fresh map-editor searches across the six main games did not confirm another editing-capable project. III's Studio and IV's native-port field editor remain the confirmed entries; V's ISO editor and randomizer retain their narrower descriptions. No game packages, original data banks, saves, protected music or upstream game runtime were used.

Final validation passed for 37 content tests and 110 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with no skipped or flaky cases. The build contains 233 HTML pages, 204 resources, 688 findings and 2,304 search entries. Schemas, numbered sections, 1,916 source links and 23,430 local/output references passed. The external check requested 39 destinations and reused 959 results: 960 available, 36 access-blocked, one timeout and the known original ZenHAX 404. The newly cited original Handbook route returned HTTP 403 while its inspected preservation remained available. The D-Ratio FAQ still timed out. The ZenHAX original continues to make the external checker exit with failure; its cited ResHax preservation remains available.

## Pass 13 - 2026-12-30, 19:59 UTC

Useful additions found for all six main games and the official mobile references. Started from commit `fbb0153`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Warp gates, visited flags and destination readers](games/bof1/docs/combat/warp.md) | Original AP affordability, failed-cast costs and regional/GBA equivalents |
| II | [Escape callers, averages, modifiers and outcome writes](games/bof2/docs/combat/escape.md) | Timer/status producers, complete formation coverage and Japanese/GBA comparisons |
| III | [Village entry and story state](games/bof3/docs/fairy-village/entry-and-story.md), [nickname answer continuations](games/bof3/docs/fairy-village/jobs-and-names.md#31868) | Message-bank wiring, complete unlock prerequisites and regional/PSP behavior |
| IV | [Healing profiles, signed rounding and dragon-state masks](games/bof4/docs/combat/healing.md), plus inherited editor support in another port | Missing healing branches, final HP writes, crop timing and armor-trigger scheduling |
| V: Dragon Quarter | [HP consumers and separately credited damage reports](games/bof5/docs/combat/hp-and-damage.md) | Original damage/death scheduling, complete counter callers and colony arithmetic |
| VI | [Solo skills, chain thresholds, classes and transformation reports](games/bof6/docs/combat/skills-and-transformation.md) | Client revisions, complete effect/timing tables and later balance comparisons |
| Other official games | [An attributed A5503SA BREW fishing review](docs/other-games.md) | Initial fishing date, Kioku post-launch records and client/carrier comparisons |

III's flower-ring prompt, menu warp and childhood events use separate handlers. The selected fight-request flag is set when the fight is requested, rather than proving victory. Nickname callbacks retain raw choice indexes; generated and entered names use different confirmation continuations. Original message-bank records were not loaded, so UI wording and complete unlock conditions remain open.

I's original Warp gate and optional Prima replacements remain separate. II's sixth-enemy calculation repeats the fifth Agility field; its threshold and reduction instructions disagree with two earlier published values. IV's signed pending-HP arithmetic is not a final HP store, and an exact FF comparison does not establish every negative-power case. V's host safeguards count party-action frames rather than a universal elapsed death timer. Its older critical-hit claims retain Elfboy's later correction and the compilation's limited assumptions.

VI's six solo skills and eight multiplayer characters describe different quantities. The twenty-second limit and parameter claim stay attached to February documents. The unsigned BREW fishing review identifies its handset; the wiki modification date and catalogue fields do not identify a client build. Mobile searches also covered Daifugō runtime editions, action-RPG controls and carrier releases, and Kioku post-launch notices. No further carrier date was promoted from an unchecked summary.

Searches covered field-spell guards, visited-state readers, escape dispatch, village story callbacks, nickname choices, healing/resistance instructions, host HP/death handling, historical damage reports, skill allocation, class weapons and mobile compatibility. Sources included pinned rages4calm, Raúl Correia and contributors, Red Herring, plaught-armor, Yorae and The Bozos work; Nintendo instructions; original Reddit/VG Resource discussions; LaPierre and Almar guide sections; Meeplelard's RPGDL compilation with separately credited Elfboy, OK and Monkey contributions; Capcom statements, 箭本進一 and kuma's reporting; and the unsigned BREW reviewer. Creators, interviewees, writers, later corrections and hosts retain separate credits.

Fresh numeric/Roman, English/Japanese, room, tile and editor searches covered all six main games. III's Studio editing paths were rechecked at unchanged Tools head 70d1009. Yorae's IV editor and patch files match the already documented plaught-armor implementation; this is inherited support in another port, not another editing implementation. I/II stats tools, map-pointer experiments and captures do not establish map editors. V's ISO editor/randomizer listing remains narrower than map editing. VI repository/title searches returned no candidate in the checked results, without establishing exhaustive coverage.

StrategyWiki returned 403, the Japanese nickname archive returned 404 on both protocol retries, and selected GameFAQs, CheatCodes and Neoseeker bodies remained inaccessible. The migrated-looking TsukaC formula/FAQ routes returned 404; older routes and crop timing remain unresolved. Old Famitsu and RPGamer mobile references were not recovered directly. A secondary November 2004 fishing-date lead remains unconfirmed. Access barriers were recorded separately from missing pages and source exhaustion. No game package, original data bank, save, protected music or upstream game runtime was used.

Final validation passed for 37 content tests and 115 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with no skipped or flaky cases. The build contains 239 HTML pages, 210 resources, 719 findings and 2,384 search entries. Schemas, numbered sections, 2,005 source links and 24,188 local/output references passed. The external check requested all 1,029 destinations: 991 available, 36 access-blocked, one timeout and the known original ZenHAX 404. That historical endpoint still makes the external checker exit with failure; its cited ResHax preservation remains available. The D-Ratio FAQ timeout remains unresolved. No source body was treated as verified solely because an automated URL check passed.

## Pass 14 - 2026-12-30, 21:40 UTC

Useful additions found for all six main games and the official mobile references. Started from commit `451ce53`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Karn fusion consumers and the woods check](games/bof1/docs/combat/fusions.md) | Complete stat assembly, AP costs, restoration, remaining event callers and regional/GBA equivalents |
| II | [Weighted encounter selection and enemy population](games/bof2/docs/maps/formation-selection.md) | Random-state correlations, all formation rows, scripted paths and regional/GBA comparisons |
| III | [Room capacity and clear/build labels](games/bof3/docs/fairy-village/mechanics.md#31836) | Original message text, full unlock paths and regional/PSP behavior |
| IV | [Accuracy, dodge and critical-hit predicates](games/bof4/docs/combat/hits-and-criticals.md) | Omitted status branches, player dodge, full damage stages and final HP application |
| V: Dragon Quarter | [Drawing targets, shadows and battle-entry copies](games/bof5/docs/graphics/drawing-targets.md) | Native packet sequences, mesh/material data, original-frame comparisons and other targets |
| VI | [Equipment, mission rewards and character setup](games/bof6/docs/combat/equipment-and-rewards.md) | Exact client revisions, equipment records, reward/roll tables and later balance changes |
| Other official games | [Daifugō's later catalogue date](docs/other-games.md) | Initial fishing date, Kioku post-launch evidence and carrier/client comparisons |

III's clearing stages change area without adding rooms. The seven build stages add rooms in groups of two, two and three, giving eight rooms including the initial one. Menu rendering, room selection and assignment use the same area-derived limit. Worker-label selection remains separate from construction counters, and unread message IDs are not translated into dialogue claims. RRPG supplies a separate player reference for the broad room/worker limits without establishing binary equivalence.

I's stored fusion slot, displayed name, battle consumers and field checks remain separate from optional order changes. The original selected woods comparison accepts Shin's original number. II's inclusive accumulation accepts seventeen masked values in the first slot and none in the eighth for the inspected table and caller. These counts require a uniform-input assumption before being called probabilities. The population trace also corrects the earlier five-ID/terminator shorthand: the inspected loader considers six candidate cells. IV's displayed critical arithmetic divides attack by four; conflicting source equations and comments remain identified rather than silently merged. The bounded branch writes pending damage, not final HP.

V's shadow block can hold drawn images, uploaded save pictures or selected battle-entry copies. Its framebuffer/texture pointer units and drawn/texture sizes are distinct. The parity and scene-depth notes keep original-path commentary separate from the port's guarded replacements. VI's equipment, multiplayer rewards and paid additional slots remain tied to dated reports. A later Daifugō catalogue date does not replace the contemporary 2003 launch report or identify an executable revision.

Searches covered room limits and assignment callers, clear/build labels, fusion form and script consumers, weighted formation selection, enemy population, accuracy/dodge/critical branches, framebuffer roles, costume and mission rewards, character setup, carrier chronology and map-editor leads. Source families included pinned Raúl Correia and contributors, rages4calm, Red Herring and The Bozos work; RRPG; tankMage, Omquark and original player discussions; Capcom statements, 箭本進一 and 笹本勇人's reporting; スターメイカー's separately scoped character article; and catalogue preservations by AppGet and contemporary reporting hosts. Individual researchers, writers, developers and hosts retain their own roles.

Fresh English/Japanese map, room, terrain, tile and editor searches covered the six main games. III's Tools editor documentation at `d088c8d` has the same blob as the earlier `70d1009` pin. Existing III/IV editing support remains documented; I/II graphics or overlay tools and V's ISO editor/randomizer listing do not establish map editing. No further editing-capable project was confirmed among the checked results.

Selected GameFAQs and Neoseeker bodies remained unavailable despite indexed sections and alternative references. Direct access failures did not supply missing formulas or count as source exhaustion. The initial fishing launch date, later Kioku notices and full colony timing remain open. No game package, original data bank, save, protected music or upstream game runtime was used.

Final validation passed for 41 content tests and 130 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with no skipped or flaky cases. The build contains 250 HTML pages, 212 resources, 744 findings and 2,453 search entries. Schemas, globally unique section numbers, 2,068 source links and 34,858 local/output references passed. The incremental external check requested 11 destinations and reused 1,027 observations: 1,000 available, 36 access-blocked, one timeout and the known original ZenHAX 404. All nine newly added destinations were available. The historical endpoint still makes the external checker exit with failure; its cited ResHax preservation remains available. The D-Ratio FAQ timeout remains unresolved. HTTP availability checks do not verify source content.

## Pass 15 - 2026-12-30, 22:43 UTC

Useful additions found for all six main games and the official mobile references. Started from commit `fd3e8b8`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Equipment and derived statistics](games/bof1/docs/items/derived-stats.md) | Complete native callers, original stat assembly and regional/GBA comparisons |
| II | [Battle-stat reloads, modifier bits and resets](games/bof2/docs/combat/stat-modifiers.md) | Every bit producer, expiration path, edited-word behavior and regional/GBA equivalents |
| III | [Construction notices and board queue lifetime](games/bof3/docs/fairy-village/mechanics.md#31838), plus an attributed guide preservation | Original message text, retail behavior and regional/PSP comparisons |
| IV | [Cheering, Wild and withdrawn Haste claims](games/bof4/docs/masters/wills.md) | Full Will trigger timing, Haste behavior and final damage/HP scheduling |
| V: Dragon Quarter | [D-Counter events and dragon actions](games/bof5/docs/combat/d-counter-events.md) | Complete native callers, movement accumulation, turn ownership and frame timing |
| VI | [Fellow growth, repair and exchanges](games/bof6/docs/village/growth-and-exchange.md), with the June Ver.1.2 notice | Costs, EXP/durability tables, release yields and later revisions |
| Other official games | [DoCoMo's earlier Honō promotion](docs/other-games.md) | Trial/full-build identity, initial fishing chronology, Kioku follow-up notices and carrier builds |

III's construction report uses a saved latest-area marker and merges repeated stages into at most one clearing and one building notice per call. Board browsing leaves the notice queues intact; the area-change initializer rebuilds them independently of reading. Alex Pelton's bylined v1.2 guide, preserved by Mogelpower, and Jim Irwin's additional-input credit remain separate from the later Thundercleese/Incossee listing. Their identity relationship was not inferred. The stale four-other-games wording in III's coverage page was also corrected.

I's attributed C-copy models keep base bytes, equipment records and derived fields separate from selected instruction guards and optional changes. II's reload consumers apply ordered modifier bits to refreshed party/enemy inputs; bit producers and reset callers are distinct from the arithmetic consumer. II's two defense stages turn 100 into 119 and then 142, while the selected offense-reduction coefficient differs from the Handbook's 7/8 report. Neither source account establishes every original caller or compatibility with edited state.

IV's Cheering profiles use separate healing data despite an unused zero general-power field. Wild's displayed branch adds an arithmetic-shifted quarter to pending damage. The source withdraws its earlier Haste explanation, so that formula remains unresolved rather than being repeated as a rule.

V's selected activation/turn commentary, D-Breath replay and display hook remain separate from complete original arithmetic. ilapaj and Jeff 'Cosmos' Vughs use different walking estimates; their reports do not establish a regional change or a shared definition of a step. The visible ilapaj article date differs from its URL date. The dragonquarter-triage account supplies separately scoped charge/attack descriptions, with atwiki credited as host.

VI's growth, level and limit-break terms describe different operations. Fellow points introduced in June are separate from the friend points used by costume summons. The Ver.1.2 notice distinguishes implemented content from a later scheduled opening. DoCoMo's 2007 mobile announcement includes a title-specific September 20 campaign footnote; it does not replace the November release report or identify the offered build as complete or a trial.

Searches covered notice producers and consumers, stat rebuilds and modifier/reset paths, Will profiles, counter events and action reports, growth/repair/exchange systems, original manuals, carrier promotions and map-editor leads. Source families included pinned Raúl Correia and contributors, rages4calm, KWhazit, 拓 (たく), Ben Siron/James Greene, Red Herring, plaught-armor and The Bozos work; RRPG and original player discussions; Pelton/Mogelpower, ilapaj, dragonquarter-triage and Vughs; ねこリセット and Chun's reporting with separately credited publisher statements; and DoCoMo's original announcement. Creators, writers, contributors and hosts retain separate roles.

Fresh English/Japanese map, room, tile, terrain and editor searches covered the six main games. Existing Studio editing source and IV saving code were rechecked. Stat tools, overlays, a world-map asset listing and V's ISO editor/randomizer catalogue do not establish another map editor. No new editing-capable project was confirmed among the checked results.

Selected GameFAQs/Neoseeker bodies, VI's original manual/news routes and the linked V editor/randomizer discussions remained unavailable. Two Capcom closure FAQ endpoints returned 403; indexed descriptions were not promoted. The original Windows requirements, initial fishing date, later Kioku notices, carrier-build comparisons and Fairy Stone count disagreement remain open. No game package, original data bank, save, protected music or upstream game runtime was used.

Final validation passed for 41 content tests and 130 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with no skipped or flaky cases. The build contains 255 HTML pages, 218 resources, 770 findings and 2,522 search entries. Schemas, globally unique section numbers, 2,134 source links and 35,715 local/output references passed. The incremental external check requested 13 destinations and reused 1,036 observations: 1,009 available, 38 access-blocked, one timeout and the known original ZenHAX 404. Nine new destinations were available; atwiki and Gamer returned 403 to the automated checker, separately from their inspected source text. The historical endpoint still makes the checker exit with failure; its cited ResHax preservation remains available. The D-Ratio FAQ timeout remains unresolved. Availability checks do not verify source content.

## Pass 16 - 2026-12-30

Useful additions found for all six main games and the official mobile references. Started from commit `3bfe3ae`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [Text printing and battle synchronization](games/bof1/docs/engine/text-scheduling.md) | Full text controls, pointer wrapping, original AP affordability and regional/GBA comparisons |
| II | [Status progression and recovery callbacks](games/bof2/docs/combat/status-progression.md) | Complete command-to-flag mapping, scheduling, repeated application and regional/GBA counterparts |
| III | [Exploration rewards and retry state](games/bof3/docs/fairy-village/exploration.md) | Original random sequences, complete message wiring, retail failures and regional/PSP behavior |
| IV | [Camp-menu records and transitions](games/bof4/docs/technical/camp-menu.md) | Original retail menu instructions, formation commits and regional/PC equivalents |
| V: Dragon Quarter | [Random state and battle entry](games/bof5/docs/technical/random-state.md), plus [colony progress reports](games/bof5/docs/fairy-colony/index.md#51805) | Original seed/call sites, speed rounding, colony thresholds, save/SOL mapping and regional traces |
| VI | [DMM manual-publication report](games/bof6/docs/technical/distribution-and-accounts.md#60625) | Original manual bodies, Windows requirements, client revisions and provider rules |
| Other official games | [Daifugō trial limits](docs/other-games.md) | Initial fishing chronology, Honō promotional-build identity, Yōsei carrier comparisons and Kioku follow-up |

III's reward selector clamps its first draw and uses two inclusive weight comparisons. The resulting raw input sets differ from trip-success rates, and the third stored weight is not compared by that selector. A later four-bit draw chooses a slot within the selected group. The inventory-full branch retains the worker's state without reserving its selected award; another invocation in that state draws again. This remains a source path, rather than a reproduced exploit. RRPG and Alex Pelton's preserved guide provide separate player references.

I's original text-handler annotations, expected-byte guards and optional printing modes retain separate scopes. The victory-text wait compares pointer bytes, and the host's runaway cap is not a message-size limit. II's party and enemy callbacks perform different recovery work. Its selected pending-status path counts subsequent callback visits, rather than establishing a universal two-turn duration or assigning every raw flag a player-facing name.

IV's menu notes distinguish window records, cursor bytes, selected-command halfwords and the hand port's screen writes. Clearing six bytes at five-byte intervals does not clear six complete records. A party-window toggle does not by itself prove permanent formation changes.

V's library state, game random word and comparison seeds are separate. The current digest includes selected HP/AP fields, beyond the script header's older change-count wording. Frame-counter alignment and reported replay matches are comparison controls, not natural probabilities or complete equivalence. The dragonquarter-triage account's kill-driven growth, reset, assignment and collection claims remain player reports without native colony counters.

VI's dated report supplies a documentation-publication anchor without supplying the missing manual or proving February iOS participation. Daifugō's one-match and unspecified launch-count restrictions belong to its trial; the article's adjacent handset specifications concern Dino Crisis.

Searches covered text scheduling and message waits, status producers/recovery/countdowns, exploration selection and inventory failure, menu input/state, random-state readers and battle entry, colony progression, manual archives, carrier builds and trial restrictions. Source families included pinned rages4calm, Raúl Correia and contributors, plaught-armor and The Bozos work; 攻略大作戦, Ben Siron/James Greene, Dhyerwolf, RRPG and Pelton's preserved FAQ; maru's 4Gamer report; and 石田賀津男's GAME Watch reporting. Writers, researchers, contributors and preservation hosts retain separate credits.

Fresh English/Japanese map, room, terrain, tile, level and editor searches covered all six main games. Existing III/IV editing documentation and source were rechecked. V's ISO editor/randomizer labels remain narrower than map editing, and VI's checked repository queries supplied no candidate. No additional editing-capable map project was confirmed among the checked results.

Selected GameFAQs/Neoseeker guide and discussion bodies remained unavailable. A II discussion's opening was read, but later requested replies failed; indexed replies were not adopted as body evidence. I's alternative editor catalogue was also inaccessible. VI's linked member root and targeted manual/specification archive queries did not return readable bodies; a direct manual-catalogue retry timed out. APPLION's indexed version/date information was not promoted after direct access returned 403. Inaccessible pages do not establish source exhaustion. No game package, original data bank, save, protected music or upstream game runtime was used.

Final validation passed for 41 content tests and 130 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with no skipped or flaky cases. The build contains 260 HTML pages, 221 resources, 790 findings and 2,575 search entries. Schemas, globally unique section numbers, 2,194 source links and 36,400 local/output references passed. The incremental external check requested 10 destinations and reused 1,047 observations: 1,016 available, 39 access-blocked, one timeout and the known original ZenHAX 404. Seven of eight new destinations were available; the colony-tips atwiki page returned 403 to the automated checker, separately from its inspected text. The historical endpoint still makes the checker exit with failure; its cited ResHax preservation remains available. The D-Ratio FAQ timeout remains unresolved. HTTP availability does not verify source claims.

## Pass 17 - 2026-12-31

Useful additions found for all six main games. All five official mobile titles were checked without a supported new addition. Started from commit `96ae246`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [EXP distribution and reward boundaries](games/bof1/docs/combat/reward-distribution.md) | Complete original division and level-up bodies, zero-recipient cases, overflow and regional/GBA comparisons |
| II | [Common enemy action selection](games/bof2/docs/combat/enemy-actions.md) | Special selectors, named-species mappings, execution-time AP checks and regional/GBA equivalents |
| III | [Live map changes and moving gates](games/bof3/docs/maps/live-changes.md) | Height-table initialization, remaining patch callers, prop/cache behavior and regional/PSP comparisons |
| IV | [Fishing rules and records](games/bof4/docs/fishing/index.md) | Native fishing records, physics and point calculations, identified PC revisions and cross-version comparisons |
| V: Dragon Quarter | [Shared loading state](games/bof5/docs/file-formats/loading-state.md) and [prototype catalogue metadata](games/bof5/docs/releases/history.md#50325) | Complete native loader state, archive decoding, independently reproduced cache behavior and prototype identity |
| VI | [Development statements and early design targets](games/bof6/docs/technical/development-credits.md) | Complete staff credits, original requirements/manuals, client revisions and final mode proportions |
| Other official games | [Existing release notes and sources](docs/other-games.md) rechecked | Earliest i-mode fishing date, Honō carrier dates, eight versus ten Fairy Stones and Kioku follow-up evidence |

III's renderer uses separate fixed-point camera and tile origins. Its patch body counts words rather than uniform records, and some conditions read live scene or script state. The Freighter gate changes cell codes and height bytes during movement; the Relay gate updates at different points. Callback visits are not elapsed seconds, and a four-corner byte write does not establish the field's visual meaning. Raúl Correia and contributors' pinned USA source remains distinct from Studio's stored edits and RRPG's player-facing puzzle account.

I's original-path reward commentary and instruction guards are separate from optional whole-amount and definitive-pool changes. Ordinary reserve members differ from the story-away exclusion. II's common selector accepts equality at its spell threshold and uses a 16-bit queue index. Its local choice does not settle later AP affordability, every special row or natural random probabilities. rages4calm's source, Ben Siron/James Greene's Handbook and Way78's original SFC account retain their own scopes.

IV's PAL guide credits Delldongo and Tennee, with RPG Soluce as host. Sigre's Personal heaveN supplies a separate Japanese fish, lure and location reference. Record points, ordinary catch income, Game Points and Manillo stamps are distinct. The chapter quotes selected values rather than reproducing complete tables, and an undated claim about reduced PC stamp costs remains unverified without a build identity.

V's port comments describe shared model/effect storage and a stale cache report. The two-byte invalidation is an added host hook, not an original retail store. Source notes about CD buffers and sector state remain incomplete loader evidence. The prototype entry records catalogue metadata only: Nex receives initial-research credit, Hidden Palace and Reaper man receive page credit, and the anonymous donor receives provenance credit. The label date, reported build timestamp, archive publication date and quoted redump status are separate. No prototype package was retrieved.

VI's February 2015 interview credits 大陸新秩序 as writer and 小野義徳 and 杉浦一徳 as interviewees, with 4Gamer as publisher. Its organizational statement does not establish every asset's creator or an engine. The same writer's August 2013 conference report describes prospective mode proportions and service dates, not measured final content or completed launches. An indexed portfolio lead remains candidate-only after direct access failed; it supplies no promoted contribution credit.

Searches covered reward guards and reserve exclusions, enemy decision tables and queue writes, map patches and gate callers, fishing records and exchanges, shared loading buffers and prototype catalogues, development testimony, original manuals, carrier chronology and controls. Pinned source families also included Red Herring and The Bozos, with boubou666 and Arzaroth credited. Original writers, researchers, developers, contributors and hosts retain separate roles.

Fresh English/Japanese map, room, tile, terrain and editor searches covered all six main games. III's Studio edit/re-encode path and IV's field editor were rechecked. I's graphics and save tools, II's tool requests, V's ISO editor/randomizer listing and VI's empty checked repository results do not establish another map editor. No additional editing-capable project was confirmed among the inspected results.

Selected GameFAQs and Neoseeker bodies, alternative Handbook/guide mirrors and V's guide catalogues remained unavailable. Behance and two Capcom annual-report routes returned 403. An accessible manual PDF endpoint did not supply a readable body; indexed claims were not promoted. All five mobile titles received fresh date, carrier and control queries, but their remaining chronology and count disputes stay open. Access failures do not establish source exhaustion. No game package, original data bank, save, protected music or upstream game runtime was used.

Final validation passed for 41 content tests and 130 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with no skipped or flaky cases. The build contains 266 HTML pages, 226 resources, 811 findings and 2,632 search entries. Schemas, globally unique section numbers, 2,265 source links and 37,207 local/output references passed. The incremental external check requested 21 destinations and reused 1,055 observations: 1,035 available, 39 access-blocked, one timeout and the known original ZenHAX 404. All nineteen new destinations were available. The historical endpoint still makes the checker exit with failure; its cited ResHax preservation remains available. The D-Ratio FAQ timeout remains unresolved. HTTP availability does not verify source claims.

## Guide illustrations - 2026-12-31

Added 24 source-hosted image references across nineteen guide pages, covering all six main games and five official mobile titles. This is an illustration update, not a new technical research pass; the consecutive no-new count remains zero.

Twenty-nine candidate images were loaded from their original hosts, their natural pixel dimensions measured and their visible content reviewed. The selected figures illustrate field/dialogue views, Fairy Village assignments and rewards, fishing controls and records, Manillo's stamp card, Dragon Quarter's battle HUD, VI's test-period village/fishing screens and the mobile games' actual interfaces. Six figures show community-project interfaces and are labeled as additions rather than original console menus.

Credits distinguish Capcom's game imagery from rages4calm and contributors' native interfaces, richenberg's Yorae screenshots and plaught-armor's upstream port. SLTE/ArrPeeGeeZ, Delldongo/Tennee/RPG Soluce, Gueed/4Gamer, PlayStation.Blog staff, 箭本進一, 北村孝和, 階堂 綾野, 滝沢修, 石田賀津男 and ITmedia retain their separate writing, publication and hosting roles. Screenshot capturers are not named where the source does not identify them. The source index and collapsible README credits include the new references.

Pixel review corrected two contextual leads: one III image shows a Life Shard reward rather than a battle-record readout, and another shows fishing records rather than Manillo trading. IV's retrospective key art was excluded from gameplay figures. Native-project maps are not labeled as map editors, and publication images with 999 statistics do not establish ordinary values or caps. VI's screenshots remain tied to the reported February test; mobile announcement images do not verify later launches.

The figures retain native proportions, fit narrow screens, load lazily and link to their full source-hosted image. Captions and source links remain available after an image fails. The same descriptions and credits are readable in the canonical Markdown and complete text guides. Original image rights remain outside this project's licenses; no third-party media files or game data were added.

Validation passed for 47 content tests and 140 browser cases across Chromium, Firefox and WebKit desktop/mobile layouts, with no skipped or flaky cases. Real-image checks loaded all 24 selected references in nineteen built pages, confirmed their native dimensions and captions, and checked proportions and page overflow at 320 pixels. The build retains 266 HTML pages, 226 resources and 811 findings, with 2,634 search entries. Schemas, globally unique section numbers, 2,267 source links and 37,404 local/output references passed. The incremental external check requested 32 destinations and reused 1,074 observations: 1,065 available, 39 access-blocked, one timeout and the known original ZenHAX 404. All thirty new destinations were available. The historical 404 still makes the checker exit with failure; its cited preservation remains available. The D-Ratio FAQ timeout remains unresolved. HTTP availability does not verify source claims or image rights.

Follow-up complete-guide checks found that a late image failure could move a bookmarked section offscreen. Images now reserve their recorded proportions before loading, including WebKit's broken-image state. Replacing a failed image also preserves the visible bookmarked section's position; an offscreen bookmark does not pull the reader back. A controlled regression covers legacy and current I/IV bookmarks after all figures fail, independently of browser lazy-loading thresholds. The 24 images and their captions are unchanged.

The revised build passed all 47 content tests and 145 browser cases, with no skipped or flaky cases. The build contains 2,635 search entries, with the same 266 HTML pages, 226 resources and 811 findings. Validation passed for 2,267 source links and 37,406 local/output references. No new external destinations were added by the bookmark fix.

## Game-content image expansion - 2026-12-31

Expanded the collection from 24 to 72 source-hosted references, starting from `a9c8b8a`. Sixty-six show game content or artwork; six show separately labeled community-project interfaces. All six main games and five official mobile titles have images. This is an illustration update, not a completed technical research pass; the consecutive no-new count remains zero.

The additions cover characters, enemies and bosses, equipment pickups, dragon forms, a master introduction, world travel, shops, fishing, TownShip, camping and Shisu preparation. Every image now records its topics and pictured subjects. Search results link directly to each figure, including the official mobile games. Named character, enemy, item, equipment, ability and location coverage is still in progress. A battle, menu or group image does not complete every subject it contains.

Source checks distinguish SLTE's ArrPeeGeeZ guides, tankMage's RetroMaggedon guides, Delldongo and Tennee's RPG Soluce work, Almar's Guides, RPGFan's gallery and Capcom material published by Gueed/4Gamer. 箭本進一, 滝沢修, 階堂 綾野 and 石田賀津男 retain their reporting credits for VI and the mobile games. Game-image ownership, guide authorship, reporting, publication and hosting are credited separately. Individual capturers or artists are not named where the source does not identify them.

Pixel review and source context corrected several candidate descriptions. III's chest contains Demonsbane; its transformed Ryu is identified only as a Warrior-family form. The HUD has HP bars and numeric AP readouts. Caer Xhan is pictured at its world-map entrance. II's cooking image shows ingredient selection and confirmation, not a GoldBar result. IV's Fou-Lu image shows the Tomb world-map marker, while its fishing image shows a selected Fish Spot rather than an unlock event. V's unnamed creatures remain descriptive. VI's test images and the mobile carrier/announcement images retain their dated scopes.

Clear Peco appearance, more individual party and enemy views, V's original colony/crafting screens, and additional fishing-mobile/carrier images remain open. A III dialogue candidate names Peco but partly hides his sprite; another cast-art candidate does not clearly show him. Neither was added to fill that gap. Checked Famitsu and archived Capcom routes remained unavailable. Unidentified enemies, forms and revisions remain unidentified.

Figures preserve native proportions, with a height limit for tall maps and artwork. Mobile figures can sit within a named subsection of their own game. Captions, credits and source links remain in the Markdown and complete text guides. No third-party image files or game packages were added; original image rights remain outside the project licenses.

Validation passed for all 54 content tests and 145 browser cases, without skipped or flaky cases. Real-image checks loaded all 72 references across 42 built pages, checked their dimensions and captions, and checked proportions and overflow at 320 pixels. Four search journeys found and opened a named boss, equipment item, class and mobile-game image. The build contains 266 HTML pages and 2,720 search entries, with 226 resources, 33 releases, 811 findings and 1,092 candidate checks. Validation passed for 2,271 source links and 37,995 local/output references.

The incremental external check requested 69 destinations and reused 1,104 observations: 1,132 available, 39 access-blocked, one timeout and the known original ZenHAX 404. All 67 new destinations were available. The historical endpoint still makes the checker exit with failure; its cited preservation remains available. The D-Ratio FAQ timeout remains unresolved. Availability checks do not establish image rights or verify every source claim.
