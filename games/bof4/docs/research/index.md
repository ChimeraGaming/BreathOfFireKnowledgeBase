# [42500] Research and Discoveries

[Official release history](../releases/history.md) keeps publisher chronology, regional editions and rereleases separate from source-project targets.

This survey consolidates original community work. Findings describe the evidence inspected for this guide; they do not claim its authors' discoveries as new research by this project.

Contents: [method](#42501), [findings](#42502), [access log](#42503), [open work](#42504).

## [42501] Scope and method

Checked December 30, 2026, against public documents, project metadata and pinned source files. No original game files, port build or gameplay test was used.

| Source | Inspected pin or scope |
| --- | --- |
| rages4calm/BreathOfFire4PSXRecomp | d1cf021ba2660f5773b63bdbea9aaaf586b41a80; v0.2.5 release metadata |
| plaught-armor/bof4-recomp | 8906ac0181269f2f9845b8f4d2cd9e44de643fc4 |
| Red Herring's bof4-notes | f66873128e54f778d429f16bf950e93d4c0e6964 |
| Red Herring's save editor | main 456c6d67a1aa887f214eb9ccff58ab0ae3ce0155; default gh-pages branch checked separately |
| Red Herring's text editor | 7b8147b274a79e2f1038731c3cadc53d56337a2e |
| Lucasifium's Universal Save Editor | adba73b20203911d325c744ca78f91a74d6ffca8; IV module, game definitions, manifest and credits |
| watto studios' Game Extractor | 1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a; IV DAT plugin |
| Rom-weaver | 6d28a03a4bb363bedcb85508cc782268f4c14aaf; IV card catalog, shared card reader, source credits and license |
| Official and community pages | Only the exact pages cited by each finding/resource |

Source review records a documented structure, a parser's behavior or a project's declared platform support. Independent reproduction would require a specified input, controlled test and observed result. No source-review entry here is labeled a retail runtime test.

When original research and later tools agree, both are credited. When they differ, the disagreement stays visible: see the [EMI count width](../file-formats/index.md#40702), [party save-base wording](../save-data/index.md#41906) and [regional release dates](../releases/index.md#40302).

## [42502] Findings

Additional references now cover [save-builder origins](../save-data/origins.md), [map blocks and editing scope](../maps/index.md), [field events](../scripting/index.md) and [enemy decisions](../combat/decisions.md). The older save-note discrepancy remains visible; identifying the game builder does not prove an arbitrary export's origin.

The [text-bank reference](../file-formats/text.md) adds message lookup, pointer origins, control bytes and tool fidelity limits. [Inventory tables](../save-data/inventory.md) explain the inactive halves omitted by selected readers. [Status research](../combat/status.md) preserves exact poison rounding and comparison boundaries alongside regeneration and native-port limits.

[Skill learning](../combat/learning.md) compares integer roll arithmetic, shared ownership, slot modes and an unresolved full-slot disagreement. [Combo state](../combat/combos.md) separates connection, ordered spell substitution, counters and optional port mastery.

[Field geometry and drawing](../graphics/index.md) adds packed tile layers, row runs, polygon-reference forms, model strides and the original ordering-table path. A preserved 2015 investigation is credited separately from its later archive host.

[Field actors and sprite banks](../graphics/sprites.md) connect different live pools to sprite IDs, animation indices and CLUT slots. [NPC talk](../scripting/talk.md) adds event-message selection, contextual merchant indices and scripted type changes. Complete animation commands and the original full-slot learning caller remain open.

[Rewards, steal and drops](../combat/rewards.md) add enemy definition fields, probability-table widths, annotated agility boundaries, payout states and growth rows. The historical and annotated steal formulas disagree; complete native acquisition and Charm behavior remain unresolved.

[Master state and counters](../masters/index.md) add meeting/progress indexing, contextual pupil selection, counter aggregation and bounded comparisons with player lists. Native giver returns and unexplained reward-table address roles remain open.

[Save-operation boundaries](../save-data/operations.md) add call-site filtering, control/vblank gates and failed-write bookkeeping. [Raw saves and PS1 cards](../save-data/cards.md) separate allocation, filenames and frame integrity from the IV payload, with original platform-reference credits and a separately scoped web-editor listing.

<!-- findings -->

[Healing amounts and dragon state](../combat/healing.md) add original field/battle readers, separate spell profiles, signed rounding and bit-mask changes. Omitted full-heal and special resistance branches remain explicit. The [Yorae follow-up](../maps/index.md#40906) confirms inherited field editing and patch saving, without treating that derivative as an independent editor implementation.

[Accuracy, dodge and critical hits](../combat/hits-and-criticals.md) add strict comparison boundaries, enemy blind-state readers and the bounded critical increment. The dedicated critical note agrees with the instructions; a separate melee equation and several comments disagree.

[Guard and KO recovery](../combat/recovery.md) distinguish mark/rebuild consumers from optional camp and Guard AP behavior. [Fairy Village](../fairy-village/index.md) adds a limited crop-state/recipe reference and separately attributed inn-counter observations; complete timers, group branches and village jobs remain open.

[Items and crafting](../items/index.md) add the original junk-smith state, ordered recipe rules and a separate armor-trigger timing disagreement. [New faerie profiles and crop reports](../fairy-village/profiles-and-reports.md) add Red Herring's birth-stat table and Alltra's contradictory high-score drink observations. The crop timer and complete group branch remain unresolved. [Armor consumers](../items/armor-consumers.md) add original ID dispatch, Wisdom store widths and Midas' add-before-divide arithmetic, with the payout word kept separate from the wallet.

[Field steps and collision](../maps/movement.md) add paired-edge, height and diagonal-layer checks. [Encounters](../maps/encounters.md) identify leader-step budget consumers and separate port rate controls. [Pixel Navigator's Android readers](../maps/tracking.md) supply a separate USA map/actor consumer, with prepared packs kept distinct from retail formats.

[Will actions](../masters/wills.md) add distinct Cheering profile fields and Wild's integer increment. Haste's earlier average-agility explanation was explicitly withdrawn by the original author; its replacement and full trigger callers remain open.

[Camp menu records](../technical/camp-menu.md) add command/window field distinctions, selected-byte resets and a view-toggle boundary. The hand-ported tick remains separate from a complete original instruction trace.

[Dragon transformations](../dragons/index.md) add separate HP records, form-selection rows, reversion consumers and the annotated chapter gate for a spell slot. Sigre's Japanese upgrade list and Delldongo/Tennee's PAL list disagree at the second threshold, 20000 versus 25000; the native comparison and any regional relationship remain unresolved.

## [42503] Access results and candidates

[Fishing](../fishing/index.md) adds Sigre's original Japanese table and Delldongo/Tennee's explicitly PAL guide. Fish records, lure descriptions and Manillo stamps remain separate from original program consumers and the guide's unverified GOG comparison.

The [candidate ledger](../../data/research/candidates-survey.json) preserves attempted URLs and the reason a source could not be used. Dragnier's release/About pages were readable, while its version-differences page returned a verification challenge. The RRPG and Capcom product attempts returned access errors without a reliable HTTP status.

Those failures do not establish dead links. Search snippets were treated as leads, not reviewed technical evidence. Branch/path mistakes were also kept separate from project absence: the Red Herring save editor stores its application on main, despite a different default branch.

## [42504] Open work

- Identify hashes and revisions for each regional PS1 executable and original PC distribution.
- Compare current GOG/Steam files and archive revisions without assuming their DRM or patch compatibility is identical.
- Reconcile the party note's save origin with complete-file readers.
- Follow game-side save functions to check layout, encodings and integrity scope against the original executable.
- Consolidate existing enemy AI, collision, scenario and battle formula research with overlay identities.
- Review additional original translation tools and player guides, keeping access barriers explicit.
- Verify any tool's input and output behavior separately from its source-defined UI ranges.

No complete IV file catalog, world map, item database, walkthrough or game reconstruction is claimed. Existing [tools](../tools/index.md) and [original researchers](../credits/index.md) remain the starting points.

[Return to the master index](../master-index.md)
