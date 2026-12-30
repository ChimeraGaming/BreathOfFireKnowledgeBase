# [32540] Research coverage and gaps

Reviewed on 2026-12-30 UTC. This project documents and consolidates existing knowledge. The III survey contains inspected resources and scoped source findings; it is not an exhaustive catalog of every project, release, guide, forum or mechanic.

This page covers Breath of Fire III. The other four games have separate guides and research registers. Offsets and mechanics remain specific to their documented game and release.

## [32541] Source references

The [technical projects](technical-audit.md) and [community sources](community-audit.md) record inspected code, progress reports, guides and discussions. Dated candidate records preserve redirects, inaccessible pages and unresolved leads. A failed request does not establish that a project is permanently unavailable.

## [32542] Source-domain coverage

| Source area | What was searched or inspected | Remaining work |
| --- | --- | --- |
| GitHub | Technical projects, related links, selected source files, licenses, histories, releases and issues; source for save editing, randomization and existing maps. | Document upstream build/runtime evidence and follow more branches, issues and historical references for specific questions. |
| GitLab | Targeted searches found libretro PSP metadata and emulator-source mirrors. Direct candidate retrieval failed. | Read the exact dataset before relying on its fields. Separately inspected PPSSPP source provides limited identifier corroboration. |
| GameFAQs | Targeted guide, village and historical editor searches identified authors and guide/thread records. Direct requests were blocked. | Read original guides and relevant full discussions when accessible; compare numerical rules with named releases. Search excerpts are leads, not a substitute for full review. |
| Reddit | Original posts and relevant visible comments were reviewed. Additional mod/randomizer discussion leads were followed. | Inspect unresolved source/download links and collapsed reply branches when they become relevant. A community claim is not a reproduced experiment. |
| ROMhacking communities and game hacking forums | Patch/translation searches, original author announcements and a read-only NGPlus tool index identified historical work. Some patch/thread destinations were blocked. | Verify current patch packages, version requirements, original authors and applicable licenses. Recover old tool distributions without assuming that an old description proves present functionality. |
| The Cutting Room Floor and Data Crystal | Targeted searches and direct candidate requests were attempted. Original endpoints were blocked; the readable TCRF mirror category did not provide readable game-article content. | Confirm precise article titles, inspect content/history and follow evidence. No TCRF or Data Crystal game finding is adopted from the failed requests. |
| Internet Archive and archived websites | Metadata searches and archived-publisher leads were identified. Direct metadata retrieval failed. | Recover dated official release histories and old tool pages. No archive game images or commercial guides were downloaded. |
| Spriters Resource and Textures Resource | Individual BoF III PlayStation catalogs were inspected as asset-identification references. | Review per-asset author/version provenance when needed; catalog presence is not a redistribution license or complete asset inventory. |
| Models Resource | A game-specific candidate was searched and attempted but inaccessible. | Locate and inspect a confirmed relevant record; do not infer that none exists. |
| VGMaps | BoF III atlas section and map credits inspected. | Connect useful rendered references to independently established original map identifiers and data. |
| StrategyWiki and fan-maintained wikis | StrategyWiki and Fandom candidates were found/attempted but unavailable. RRPG and BOFWorld were readable; the separate technical wiki was inspected. | Broaden coverage and compare claims with original sources, code and version-specific tests. |
| Community websites and historical material | RRPG, BOFWorld, translated 1997 developer interviews, original translation/patch notes and contemporary PSP reporting were inspected. | Recover additional historical sites and identify their revision/platform scope. |
| Emulator and platform development documentation | psx-spx and PPSSPP documentation reviewed; selected PPSSPP compatibility identifiers read in source. | Verify each relevant platform-level claim; emulator documentation does not establish BoF III-specific structures. |

These searches used multiple targeted questions and followed references found in readable source material. They do not establish that every result page, archive snapshot or forum has been exhausted. Each inaccessible destination remains a dated observation, not proof of permanent disappearance.

## [32543] Resource categories

The [directory](../resources/index.md) filters categories represented by actual reviewed records. It does not fill missing categories with empty entries or unverified links.

| Requested category | Current coverage and boundary |
| --- | --- |
| Official resources | Capcom pages corroborate North American and Japanese PSP digital dates. Current purchase availability remains unchecked. |
| Technical documentation, decompilation and reverse engineering | Upstream wiki/status/source work and scoped findings are documented. Source inspection and upstream matching reports remain separate from independent reproduction. |
| Recompilation and native ports | Distinct implementation pipelines, inputs, build requirements and limitations are described in the technical audit and resource records. A download hub is explicitly identified as a hub, not another game implementation. |
| Game guides and walkthroughs | Accessible guides and source-based game-system chapters provide entry points. Complete character, item, enemy and progression coverage remains unfinished. |
| Maps and graphics | Existing extraction/rendering pipelines, formats, distinct grids and asset catalogs are documented. Complete map IDs, event meanings and version comparisons remain incomplete. |
| Audio | Tool documentation and license metadata were reviewed. No protected music was downloaded, reconstructed or played. |
| Save editors and modding tools | Existing source and historical leads are distinguished; no original file was loaded or modified. |
| Randomizers | Existing version-specific source/table work is documented. No seed was generated or tested against a game image. |
| Translation projects and patches | Readable author material is separated from inaccessible or untested downloads. Modified mechanics are not substituted for original-game mechanics. |
| Emulator resources | Platform/emulator documentation supplies starting points, not blanket game compatibility. |
| Community discussions and historical resources | Relevant readable posts, interviews, catalogs and release notes are credited. Current maintenance, historical publication and verification confidence are separate concepts. |
| Archived resources | Historical and read-only leads exist, but a historical date alone does not prove an archived or discontinued project status. Unreadable archive targets remain in the internal ledger. |

## [32544] Release and mechanic boundaries

Each [release record](../releases/index.md) retains the same fields, including explicit unknown values and notes about conflicts. US input revision labels from an existing randomizer are upstream requirements; the audit did not independently reproduce their image hashes. A shared serial does not prove that revisions, offsets or patches are interchangeable.

Exact North American PS1, market-specific PAL and European PSP release dates need further primary evidence. [Release evidence](../releases/evidence.md) now separates the original Japanese edition from its later budget release and supports a mainland Chinese PC release on 2001-05-24 through contemporary Sina reporting. Taiwan's date and the PC executable's identity remain unresolved. A project's separate Chinese Windows input requirement does not identify that retail executable. Budget and digital packaging do not establish binary equivalence.

Fairy Village has source-traced food, upkeep, timing, construction and random-outcome logic, plus a saved-state layout. These are inspected-source observations, not original-game reproduction. Map representations and existing tools have also been compared. The project consolidates this evidence and does not implement inspectors, rendering, editing or a simulation. See [Fairy Village](../fairy-village/index.md), [maps](../maps/index.md), [existing tools](../tools/index.md) and [known limitations](../limitations/index.md).

[Encounters and escape](../combat/encounters-and-escape.md) now traces movement pace, retained thresholds, placement retries and the different enemy-speed reads in matching and native builds. Final encounter frequencies, the original memory values used by shifted escape reads and reported formation-based encounter suppression still need reproduction.

## [32545] Next evidence deliverables

1. Resolve disputed retail dates with original-publisher or market-specific publication records; preserve conflicting evidence.
2. Extend village source traces where fields, callers, random draws or reported regional behavior remain unresolved.
3. Compare existing Studio and PixelNavigator map pipelines, their format coverage, missing inputs and validation methods.
4. Document the inputs, version constraints, original-file requirements and reported tests of existing extractors, editors and patchers.
5. Broaden guide/forum/archive coverage and investigate inaccessible leads without presenting search results as completed research.

Documentation build, schema, link and browser results belong in the validation reports. Original-game runs, upstream builds, playthroughs, patch application, save editing and physical-device tests require separate evidence. Source consolidation does not imply those results or a plan to recreate the software.
