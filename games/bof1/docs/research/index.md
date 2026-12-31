# [12500] Research and Discoveries

[Official release history](../versions/history.md) keeps publisher chronology, regional editions and rereleases separate from source-project targets.

Initial Breath of Fire I technical survey, checked 30 December 2026. Findings credit existing researchers and preserve the platform/version boundaries of their work.

[Coverage](#12501) | [Findings](#12502) | [Gaps](#12503)

## [12501] Survey coverage

| Source family | Inspected material | Result |
| --- | --- | --- |
| Disassembly/decompilation | Three GBA repositories, target descriptions, Makefiles, linker/startup/SRAM source | Separate European and USA targets; no independent matching run |
| Native recompilation | SNES and GBA repositories, build documents, execution/translation contracts | Different requirements, execution models and licenses |
| Editors/randomizers | Tony Hedstrom's original site; Pelador and vinheim3 source | Version-specific editor descriptions and an item-record consumer |
| Save formats | Lucasifium's two game tables and parser | Distinct SNES/GBA structures and additive checksums |
| Patches/translations | Accessible listings, mirrors and port documentation | Rewrite/rebalance/translation distinctions; no applied patches |
| Player/platform references | RRPG, Almar's Guides and gbadoc | External walkthrough and memory references; no copied guides |
| Inventory and acquisition consumers | Pinned menu comparison, bag handling and location readers | Separate item categories, equipment masks, shop bytes, chest and hidden-item flags |
| Event-facing consumers | Flag-operand guard, flag observation groups and native entry contracts | One established operand location; no global bytecode table inferred |
| Sprite and graphics readers | Object emission, visibility windows, dynamic tile-patch slots and USA GBA portraits | Live work fields and selected byte layouts; original and optional port behavior kept separate |
| State and party readers | Fuindin's editor, original Snes9x format source and port save observers | Separate live/persistent copies, reader limits, roster matching and an unresolved HP/AP label conflict |
| Magic and battle commands | Spell-row/list readers, original operand annotations, command hooks and Japanese player guidance | Metadata and learning exceptions, original status constants, defend gating and explicit optional-balance boundaries |
| Physical inputs and weapon effects | Guarded hit/result entries and upstream original-code notes | Live ATK/DEF/target fields, boomerang iteration, AP-recovery paths, type bonuses and position-based field healing |
| USA GBA state consumers | Named decompilation targets, their direct helpers and repository file placement | Gated IWRAM state, adjusted position query, callback initialization/countdown, live RAM setter and an unresolved duplicate-helper discrepancy |
| USA SNES movement | Original step/follower commentary, guarded call/debug instructions and optional host predicates | Tile targets, distinct instruction widths, previous-step follower destinations and separate hold-B/follower redirections |
| Status and action-use contracts | Original status, shield and AP instruction guards, plus field-menu/item annotations | Distinct fields and widths, list-position routes, special-command gates and separate native replacements |

No original image, executable, proprietary asset, save, patch package or protected audio was retrieved. Source review does not establish gameplay correctness.

## [12502] Evidence records

<!-- findings -->

## [12503] Gaps and access barriers

Data Crystal's game/ROM/RAM pages and the SNESdev LoROM page could not be read through the research tool. Those attempts are retained in the candidate ledger, with unknown HTTP status where none was returned. They are not treated as confirmed public resources.

A dedicated SNES disassembly, complete ROM/RAM maps, release catalogues, full collision/animation semantics, event operands and quest flags still need direct source evidence. Selected map, task and combat readers are documented in the [map and engine notes](pass-2026-12-30.md). The [growth and drop reference](../combat/growth-and-drops.md) adds experience-load sites, integer overflow, drop comparisons and existing spell research. Several translations are known only through another project's integration notes. Definitive Edition's original instructions were not inspected. These are open questions, not claims that the work does not exist.

The [item reference](../items/index.md) distinguishes live bag words, ROM records, shop stock and acquisition records. It also records a missing upstream report and a version-scope problem in a repository table list. These do not establish a complete save inventory or item-effect map.

The [event reference](../scripting/index.md) adds a bank-$90 flag operand, separate flag families and party/message entry contracts. Complete command dispatch and cursor rules remain open. A second report cited by built-in flag labels is also absent at its pinned path.

The [graphics reference](../assets/index.md) adds sprite ownership contracts, an ordinary 13-bit visibility window, four dynamic tile-patch slots, bridge destinations and interleaved USA GBA portrait rows. Complete animation timing and graphics-bank loading remain open. The original Terminus translation page was read, but its package label differs from the dated TRAF catalogue; no compression codec was inferred from that credit.

The [state-reader reference](../save-data/states.md) credits Fuindin's party/mask research and distinguishes Snes9x state blocks from battery slots. Lucasifium and Fuindin reverse the HP/AP pair labels; the live panel reader supports Fuindin's live order, while full persistent/GBA validation remains open. Historical state-editor listings were recovered, but The_Fake_God's original site and the body of Beast1029's guide could not be read. Fresh level/map-editor searches supplied a request lead, not an additional confirmed map editor.

The [magic reference](../combat/magic.md) separates spell rows, counted learning lists, special-command routes and original/rebalance operands. Complete effect dispatch, threshold selectors, AP deductions and regional comparisons remain open. Novalia Spirit's guide retry failed, while a Japanese SFC combat guide and its maintainer identification were readable. Another spell catalogue lacks checked creator/provenance information. Fresh English/Japanese room, tile and map-editor searches reached a historical tool catalogue; its Breath of Fire entries did not establish an additional I map editor.

The [attack-effect reference](../combat/attack-effects.md) distinguishes guarded live fields from upstream annotations about original weapon behavior. Final HP application, complete hit/counter tests and AP-recovery edge cases remain open. Original physical-formula/Q&A routes, Novalia Spirit's monster-stat discussion and alternative Data Crystal host routes were inaccessible. An Elemental Resurgence mirror returned metadata but not a reliable readme retry. Fresh English/Japanese map-editor searches reached Kyrios's preserved directory, whose named Breath of Fire entry concerns III; no additional I map editor was established.

The [GBA state reference](../engine/gba-state.md) adds named consumers beyond the dispatch candidates. A helper bundled beside a src target has its own named file under best, and two copies of another helper use different indices. Those differences prevent treating every bundled definition as a matching program. The query reader, coordinate units, scheduler timing and persistent serializer remain open. Fresh ABFE/map-editing and Japanese map/tool searches reidentified Go-Iowa's requested editor and a general reversing catalogue; no additional I map editor was confirmed among those results.

The [SNES movement reference](../maps/movement.md) distinguishes original step/follower contracts from the native hold-B option. Full collision responses, special forms, event operands and escape consumers remain open. Fresh collision/tilemap/map-editor and Japanese editor searches reached the reversing catalogue's actual Breath of Fire section; its save editor and GBA disassembly entries did not establish an additional map editor. An original Act/escape guide retry remained inaccessible.

The [status and casting reference](../combat/status-and-casting.md) adds sleep/silence stores, the Star shield byte gate and original word AP subtraction. Field menu indices, Ryu's display-only original list and Gobi's underwater gate remain distinct from optional changes. Full original item-handler bodies and AP affordability/reversion callers are still open. Novalia Spirit's original item guide, an alternative guide route and the escape-guide retry remained inaccessible. A newly read beta state-editor page explicitly lacks real-state verification and remains a candidate rather than a confirmed resource. ABFX/collision/event-editor searches reidentified Go-Iowa's requested tools, not an implemented map editor.

The [effect-gate reference](../combat/effect-gates.md) adds original undead-type and robe comparisons, the result-flag clear and flat ATK-up inputs. It preserves the unresolved earlier AP affordability check. Fresh item/GBA map and English/Japanese editor alternatives supplied bounded player references and the known editor proposal, not another confirmed map editor.

The source pins and their dates are documentary checkpoints. No local port build, patch application, emulator run or physical-hardware test was performed.

The [Warp reference](../combat/warp.md) adds the original map-zero cast gate, visited-town flags and separate name/map consumers. Prima's coordinated changes remain optional replacements; original AP affordability stays open. Tropicon's original mapping discussion supplies historical capture context. Fresh I map-editor checks did not confirm another editor.

The [Karn fusion reference](../combat/fusions.md) adds separate form/name, battle/field and script-mask consumers, the guarded Shin woods comparison and field member dispatcher. AP affordability, complete stat assembly and restoration remain open. tankMage's selected original walkthrough passages provide separate player context; two GameFAQs guide routes were inaccessible. Fresh English/Japanese editor checks reidentified stat editors and mapping requests, without confirming another I map editor.

The [equipment-derived stat reference](../items/derived-stats.md) adds credited original-routine models, accessory bonus checks, weight order and status overrides, while retaining a Japanese guide's different zombie description. Its +$5B calculation truncates terms separately. Complete original instruction/caller coverage and AP affordability remain open. Fresh map-editor alternatives reached a player map directory with GBA naming and value editors; no additional I map editor was confirmed.

The [text-scheduling reference](../engine/text-scheduling.md) adds guarded wait/state writes, selected controls and the source-described victory-pointer handshake. Complete original handler bodies and AP affordability remain open. A separate Japanese GBA menu page preserves its platform scope. Fresh editor alternatives included an inaccessible catalogue and a readable original USA capture discussion; capturing maps did not establish editing support.

The [EXP-distribution reference](../combat/reward-distribution.md) adds original total/recipient guards, a bit-controlled loop exit, the author's level-up account and distinct native EXP options. Complete original counting/division and AP affordability remain open. A Japanese SFC reference separately reports reserve/fusion shares. Fresh English/Japanese editor checks recovered an original GBA remix request, not an additional demonstrated map editor; an English EXP guide route remained inaccessible.

The [item-grant reference](../items/item-grants.md) adds original add/count carry routes and separate native delivery behavior. Two native consumers disagree about the expanded bag's last entry. Original allocation, capacity, shop affordability and regional/GBA equivalents remain open. Ray Hardgrit's play report and スバル's 表裏一体 fishing guide supply narrower player context. Fresh map-editor searches checked a separate format-tool catalogue and repository results, without confirming another I map-layout editor.

[Technical specifications](../technical/index.md) | [Credits](../credits/index.md) | [Master index](../master-index.md)
