# [2560] Research and Inspector Validation

This update adds village mechanics from the recovered code, map and engine formats, player chapters, and read-only inspectors. Each technical note identifies its game version and source. Tests with constructed files do not establish compatibility with original game files.

## [2561] Research delivered

The directory contains 47 reviewed resources, 14 consistently structured release records and 55 findings. The candidate ledger retains 102 checks, including inaccessible and invalid paths. New material covers EMI directories, map representations, PlayStation executable/loading behavior, village state and formulas, masters, dragon transformations and fishing.

Source conflicts remain visible. Examples include the village food field's misleading header name, fishing-rank differences between a PAL guide and US source, and formation-teacher differences between references. None is silently promoted to a proven regional executable difference.

## [2562] Local checks

The repository checks build the site and validate schemas, identifiers, chapter numbering, source links, generated targets/anchors, local application modules, search entries and plain-text output. Inspector fixtures are synthetic and contain no game assets or user saves.

The EMI suite covers directory and payload bounds, endian reads, alignment, unsupported versions, short and zero-size entries, typed-array slices, deterministic mutation, every truncated fixture prefix and CLI preservation. The village suites cover exact formats, frame headers, checksum vectors, raw field interpretation, unusual states, explicit releases and preservation. Browser file wrappers reject invalid sizes before reading data.

The local `npm test` run passed **51 tests, with zero failures or skips**. It built the five-game index and 43 III pages, validated 47 resources, 14 releases, 55 findings and 102 candidate checks, and checked 263 source links plus 3,440 output references across 45 HTML files. The earlier [foundation report](validation.md) preserves its original 45-browser-test snapshot.

## [2563] External availability

A dated incremental check covered 225 distinct external destinations: 222 returned an available HTTP response, three blocked automated access, and none returned a confirmed missing or transient result. Ninety destinations were checked in this pass and 135 earlier observations were retained with their dates. Availability is distinct from claim verification and does not validate external URL fragments or download payloads.

The checker never deletes documentation or retrieves audio payload URLs. Its raw report remains under ignored `.cache/`. Resource and finding evidence stays in the published structured records.

## [2564] Publication and browser checks

GitHub Pages is configured for workflow deployment. The [first CI run](https://github.com/ChimeraGaming/BreathOfFireKnowledgeBase/actions/runs/52683555610) passed 51 browser cases and failed four mobile accessibility checks because wide command examples could not receive keyboard focus. Deployment was correctly skipped.

Code examples now have keyboard focus and named scroll regions. A regression test checks the generated markup. The full local headless browser suite then passed **55 tests, with zero failures, skips or flaky cases**, on 2026-12-30 at 05:09 UTC. It covered Chromium, Firefox, WebKit and two mobile configurations, including both inspectors and their no-upload checks. No personal Chrome profile was used.

The next authorized push runs these checks again before deployment. Original-game compatibility still requires original-file tests.

## [2565] Remaining validation gates

No retail game archives, original saves, executable images or proprietary asset collections were supplied. Retail fixture comparison, source/build reproduction, actual map rendering, validated editing, whole-card/PSP save support and a faithful village simulation remain gated on that evidence. The tools expose read-only metadata and state; they do not claim those later milestones.

Physical consoles, phones and handhelds were not tested. Automated browser checks provide narrower evidence than physical-device or assistive-technology testing. Games I, II, IV and V remain marked "Not yet started."
