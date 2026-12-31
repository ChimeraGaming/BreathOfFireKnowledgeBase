# [32500] Research and Discoveries

[Official release history](../releases/history.md) keeps publisher chronology, regional editions and rereleases separate from source-project targets.

This project consolidates existing technical knowledge and references. Source observations, author reports and independently reproduced results are recorded separately. This guide covers III; the other five main games have separate guides. Research is still in progress.

## [32501] Sources and open questions

| Reference | Scope |
| --- | --- |
| [Technical projects](technical-audit.md) | Existing decompilations, ports, tools, matching units and source relationships |
| [Community and release sources](community-audit.md) | Original discussions, player references, releases and inaccessible leads |
| [Research coverage and gaps](coverage.md) | Source domains, version boundaries, access barriers and missing evidence |

An accessible resource can be useful even when its runtime behavior has not been independently tested. Invalid and inaccessible candidates stay in the internal ledgers. They do not become confirmed projects because a search result or plausible name exists.

## [32502] Finding register

Recent notes cover [event flags](../scripting/flags.md), [enemy AI](../combat/enemy-ai.md), [fishing mechanics](../fishing/mechanics.md) and [PlayStation/PSP differences](../technical/psp.md).

Further references follow [shop prices and transactions](../items/shops.md), [Manillo trades and fishing gifts](../fishing/trades-and-rewards.md), [learning and Skill Notes](../combat/learning.md), [gene selection and Fusion](../dragons/selection.md), [encounters and escape](../combat/encounters-and-escape.md), [message banks](../file-formats/text.md), [compression](../file-formats/compression.md), [EXP and rewards](../combat/rewards.md) and [master payment/growth callers](../masters/index.md#31605).

[Reprisals and Counter](../combat/reprisals.md) follow party/enemy eligibility, reply scheduling, temporary flags and selected story overrides. [Status and hit checks](../combat/status-application.md) cover the separate resistance and physical-accuracy paths.

[Action order and EX-turn state](../combat/turn-order.md) cover command priorities, enemy roll tables, equal-score sorting, queue consumption and the credited third-position flag bug, with level-99 and enemy-EX source boundaries kept explicit.

[Stealing and battle drops](../items/steal-and-drops.md) separate action-time theft, live item-rate changes, the reward list and later inventory writes. [Fairy merchant stock](../fairy-village/merchants.md) connects room settings and development to six fixed catalogues.

[Area changes and camp returns](../maps/transitions.md) distinguish exit lookup from request issuance, world-map points from camp selection, and return-record writers from their consumers.

[Healing, revival and HP changes](../combat/healing-and-hp.md) follow Holy-based healing, fixed recovery, separate revival/count handling and the credited Guts margin formula.

[Resting and field recovery](../characters/field-recovery.md) separates camp, inn and scripted recovery, current/base willpower, field spells and their party-index readers.

[Casino rules and prize selection](../fairy-village/casino.md) cover the shared saved selector, both payout rows, early reveals, guess scoring and inventory-full behavior.

[Fortune and record messages](../fairy-village/fortune-and-records.md) explain worker battle anchors, shared message choices, refresh callers and saved record counters.

[Gift workers and battle counts](../fairy-village/gifts.md) add all reward windows, counted-entry timing, setup-chain dispatch, inventory continuation steps and rest/save distinctions. Conflicting original player counts remain separately attributed. [Inn record callbacks](../fairy-village/fortune-and-records.md#31877), shop-return fortune rebuilding and the [nickname-service entry](../fairy-village/jobs-and-names.md#31867) distinguish their selectors and remaining dialogue questions.

[Village entry and story state](../fairy-village/entry-and-story.md) connects flower-ring requests and Tiara item use to flag-selected destinations and separate childhood story flags. [Nickname answer continuations](../fairy-village/jobs-and-names.md#31868) follow the selected target, raw choice bytes and generated/entered-name confirmation paths.

[Room capacity and construction labels](../fairy-village/mechanics.md#31836) connect area selection to management-menu limits, the two/two/three groups of new rooms and separate clear/build worker message choices.

[Construction notices and board lifetime](../fairy-village/mechanics.md#31838) follow the saved latest-area marker, per-category notice merging and the entry-time reset of transient report queues.

[Exploration item groups and retry state](../fairy-village/exploration.md) separate trip results from item selection, enumerate the clamped draw boundaries and distinguish a pending worker from a reserved reward.

[Map initialization and live changes](../maps/live-changes.md) distinguish startup coordinate spaces, conditional patch destinations and the different map writes and schedules of two gate modules.

[Ladders and party following](../maps/ladders.md) follow mount/dismount dispatch, vertical steps, jump-off state and the follower's height comparison.

<!-- findings -->

## [32503] Next research tasks

| Priority | Documentation deliverable | Evidence |
| --- | --- | --- |
| 1 | Broaden the verified directory | Original pages, source, releases, histories, limitations and failed leads |
| 2 | Consolidate village state and mechanics | Pinned functions, callers, tables, integer behavior and unresolved fields |
| 3 | Compare map representations | Existing Studio and PixelNavigator formats, coordinate systems and coverage |
| 4 | Resolve release conflicts | Primary publication records and independently scoped executable manifests |
| 5 | Document upstream build evidence | Inputs, toolchains, measured matching units and reported test boundaries |
| 6 | Expand game-system references | Versioned character, combat, item and enemy records with precise sources |

Comprehensive map IDs, undocumented formats, script opcodes, expansion limits and platform differences remain open questions. The [master index](../master-index.md) links the current chapters. Existing applications are documented and compared; this project does not recreate tools, editors, game systems or simulations. Archive, GitLab, forum, guide and release coverage is still incomplete.
