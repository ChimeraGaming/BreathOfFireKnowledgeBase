# [2560] Research Consolidation and Validation

The current project documents and consolidates existing knowledge. Custom game tools, viewers, editors, remakes and simulations are outside scope. EMI, save, map, engine and game-system source findings remain documentation; the local inspectors briefly developed during the continuation were removed.

## [2561] Research delivered

The expanded survey brings together versioned source observations, existing software comparisons, player-system references and release records. It covers EMI directories, graphics, scripting, maps, executable loading, village state and formulas, characters, combat, equipment, enemies, masters, genes and fishing.

Source conflicts remain visible. Examples include the village food field's misleading header name, fishing-rank differences between a PAL guide and US source, and formation-teacher differences between references. These are not silently promoted to proven regional executable differences.

The [resource directory](../resources/index.md) and [finding register](index.md#2502) are generated from the canonical records. Current totals come from repository validation; the numbers below preserve earlier executed checks.

## [2562] Local validation history

Before the scope correction, the local `npm test` run passed **51 tests, with zero failures or skips**. That tree built the five-game index and 43 III pages, validated 47 resources, 14 releases, 55 findings and 102 candidate checks, and checked 263 source links plus 3,440 output references across 45 HTML files.

Those 51 tests included synthetic EMI/village inspectors and CLI preservation checks. The inspectors and their dedicated tests were subsequently removed. Their historical success is not current application coverage or proof of compatibility with original game files. The [foundation report](validation.md) separately preserves the earlier 16-Node-test and 45-browser-test snapshot.

Current checks concern the documentation site: build output, schemas, identifiers, chapter numbering, source links, generated targets and anchors, search, tables, code examples, attribution and plain-text output. Final pass/fail totals must identify the tree actually tested.

## [2563] External availability history

A dated incremental check covered 225 distinct external destinations: 222 returned an available HTTP response, three blocked automated access, and none returned a confirmed missing or transient result. Ninety destinations were requested in that pass and 135 earlier observations were retained with their original dates.

Availability is distinct from claim verification. It does not validate external URL fragments, downloaded packages, licenses or runtime behavior. The checker does not delete documentation or retrieve audio payload URLs. Raw dated reports stay under ignored `.cache/`; public source evidence remains in resource and finding records.

## [2564] Browser and publication history

GitHub Pages was configured for workflow deployment. The [first CI run](https://github.com/ChimeraGaming/BreathOfFireKnowledgeBase/actions/runs/52683555610) passed 51 browser cases and failed four mobile accessibility checks because wide command examples lacked keyboard focus. Deployment was skipped.

After accessible code scrolling was added, the local headless browser suite passed **55 tests, with zero failures, skips or flaky cases**, on 2026-12-30 at 05:09 UTC. That historical run covered Chromium, Firefox, WebKit and two mobile configurations, including the now-removed inspectors. It used no personal Chrome profile. Its results must not be presented as a browser run of a later documentation-only tree.

The [following CI run](https://github.com/ChimeraGaming/BreathOfFireKnowledgeBase/actions/runs/52684873191), for commit `803df18`, completed validation and Pages deployment successfully. The public five-game index subsequently returned HTTP 200. That deployment preceded the documentation-only scope correction.

Local results and workflow configuration do not establish publication of subsequent changes. A current deployment claim requires the observed Actions result and public site response for the corresponding commit.

## [2565] Coverage limits

No retail game archives, original saves, executable images or proprietary asset collections were supplied. No original-game numerical behavior, complete upstream build, whole-card/PSP compatibility or faithful rendering was independently established.

Existing software may report those capabilities; each report keeps its author, version and test boundary. This repository consolidates that evidence and does not promise a replacement implementation.

Physical consoles, phones and handhelds were not tested. Browser emulation provides narrower evidence than physical-device or assistive-technology testing. Work on games I, II, IV and V remains "Not yet started."

## [2566] Documentation-only checks - 2026-12-30

These checks describe the documentation-only snapshot committed as `c989c8a`, after the custom game tools and their dedicated tests were removed. Later research changes require their own checks.

| Check | Result |
| --- | --- |
| Build and records | Passed: 47 III pages, 47 resources, 14 releases, 80 findings and 108 candidate checks |
| Node tests | 20 passed; zero failures or skips |
| Headless browser tests | 45 passed; zero failures, skips or flaky cases; completed at 05:31 UTC |
| Browser coverage | Chromium, Firefox, WebKit and two mobile configurations; navigation, search, filters, themes, narrow tables, keyboard use and representative accessibility checks |
| External links | 300 destinations: 297 available, three automated access blocks, zero missing or transient results; incremental checks retain each observation's date |
| Removed applications | No custom game applications or game-processing modules in the generated output |

The browser tests used isolated test profiles, with no personal Chrome profile or computer-use automation. No game files or original-game runtime were tested. README and website credits use the same attributed resource records, and validation checks that the README table stays current.
