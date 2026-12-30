# [2540] Research coverage and gaps

Reviewed on 2026-12-30 UTC. This project documents and consolidates existing knowledge. The III survey contains inspected resources and scoped source findings; it is not an exhaustive catalog of every project, release, guide, forum or mechanic.

This report covers Breath of Fire III. Work on I, II, IV and V: Dragon Quarter is "Not yet started." Their README entries do not establish research or permit III findings to be transferred to them.

## [2541] Supplied references

Every supplied external URL has a dated candidate record or an audit entry. The supplied GitHub project candidates, progress/wiki sites and community discussions are covered by the [technical audit](technical-audit.md) and [community audit](community-audit.md). Redirects and unavailable candidates are retained in internal ledgers rather than silently replaced with plausible project names.

The [site audit](site-audit.md) records the portfolio, EZ-Flash Guide, primary layout image and technology comparison. [Porymap's repository](https://github.com/huderlem/porymap) is a workflow reference for Pokemon decompilation projects, not evidence that those map formats apply to Breath of Fire III.

Before the rename, header checks returned 404 for both the originally supplied Pages path and the initial configured Pages target. These remain historical observations. The repository was subsequently renamed to [BreathOfFireKnowledgeBase](https://github.com/ChimeraGaming/BreathOfFireKnowledgeBase), preserving repository ID `1517554332`; a GET of the former repository URL now redirects to it, and the current repository page returns 200. The intended BoF III guide path is `/BreathOfFireKnowledgeBase/bof3/`. The rename and local browser checks do not establish successful public deployment, and the earlier 404 checks do not establish the status of this new path.

Header checks for the portfolio, EZ-Flash repository, Porymap and design reference returned 200. The final review fetched no image body; the earlier image inspection is recorded in the site audit. Dated foundation URL checks are retained under `games/bof3/data/research/`.

## [2542] Source-domain coverage

| Requested source area | What was searched or inspected | Remaining work |
| --- | --- | --- |
| GitHub | Supplied technical candidates, related project links, selected source files, licenses, histories, releases and issues; source for save editing, randomization and existing maps. | Document upstream build/runtime evidence and follow more branches, issues and historical references for specific questions. |
| GitLab | Targeted searches found libretro PSP metadata and emulator-source mirrors. Direct candidate retrieval failed. | Read the exact dataset before relying on its fields. Separately inspected PPSSPP source provides limited identifier corroboration. |
| GameFAQs | Targeted guide, village and historical editor searches identified authors and guide/thread records. Direct requests were blocked. | Read original guides and relevant full discussions when accessible; compare numerical rules with named releases. Search excerpts are leads, not a substitute for full review. |
| Reddit | Both supplied short links resolved; original posts and relevant visible comments reviewed. Additional mod/randomizer discussion leads were followed. | Inspect unresolved source/download links and collapsed reply branches when they become relevant. A community claim is not a reproduced experiment. |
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

## [2543] Resource categories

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

## [2544] Release and mechanic boundaries

Each [release record](../releases/index.md) retains the same fields, including explicit unknown values and notes about conflicts. US input revision labels from an existing randomizer are upstream requirements; the audit did not independently reproduce their image hashes. A shared serial does not prove that revisions, offsets or patches are interchangeable.

Exact North American PS1, market-specific PAL and European PSP release dates need further primary evidence. The Japanese original's date has a recorded catalog disagreement. Budget and digital packaging are separated without asserting binary equivalence. The claimed Chinese Windows conversion is a technical-project input lead; official retail editions and publisher/date provenance remain unresolved, so it is not promoted into a verified official-release row.

Fairy Village has source-traced food, upkeep, timing, construction and random-outcome logic, plus a saved-state layout. These are inspected-source observations, not original-game reproduction. Map representations and existing tools have also been compared. The project consolidates this evidence and does not implement inspectors, rendering, editing or a simulation. See [Fairy Village](../fairy-village/index.md), [maps](../maps/index.md), [existing tools](../tools/index.md) and [known limitations](../limitations/index.md).

## [2545] Next evidence deliverables

1. Resolve disputed retail dates with original-publisher or market-specific publication records; preserve conflicting evidence.
2. Extend village source traces where fields, callers, random draws or reported regional behavior remain unresolved.
3. Compare existing Studio and PixelNavigator map pipelines, their format coverage, missing inputs and validation methods.
4. Document the inputs, version constraints, original-file requirements and reported tests of existing extractors, editors and patchers.
5. Broaden guide/forum/archive coverage and investigate inaccessible leads without presenting search results as completed research.

Documentation build, schema, link and browser results belong in the validation reports. Original-game runs, upstream builds, playthroughs, patch application, save editing and physical-device tests require separate evidence. Source consolidation does not imply those results or a plan to recreate the software.
