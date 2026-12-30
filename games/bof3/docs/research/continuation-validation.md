# [2560] Research and Inspector Validation

This continuation expands the initial guide with source-traced village mechanics, map and engine formats, player chapters, and read-only inspectors. Sources retain their game/version scope. Synthetic tests do not establish original-game compatibility.

## [2561] Research delivered

The directory contains 47 reviewed resources, 14 consistently structured release records and 55 findings. The candidate ledger retains 102 checks, including inaccessible and invalid paths. New material covers EMI directories, map representations, PlayStation executable/loading behavior, village state and formulas, masters, dragon transformations and fishing.

Source conflicts remain visible. Examples include the village food field's misleading header name, fishing-rank differences between a PAL guide and US source, and formation-teacher differences between references. None is silently promoted to a proven regional executable difference.

## [2562] Local checks

The repository checks build the site and validate schemas, identifiers, chapter numbering, source links, generated targets/anchors, local application modules, search entries and plain-text output. Inspector fixtures are synthetic and contain no game assets or user saves.

The EMI suite covers directory and payload bounds, endian reads, alignment, unsupported versions, short and zero-size entries, typed-array slices, deterministic mutation, every truncated fixture prefix and CLI preservation. The village suites cover exact formats, frame headers, checksum vectors, raw field interpretation, unusual states, explicit releases and preservation. Browser file wrappers reject invalid sizes before reading data.

The final local `npm test` run passed **50 tests, with zero failures or skips**. It built the five-game index and 43 III pages, validated 47 resources, 14 releases, 55 findings and 102 candidate checks, and checked 263 source links plus 3,440 output references across 45 HTML files. The earlier [foundation report](validation.md) preserves its original 45-browser-test snapshot; it does not stand in for tests of these new interfaces.

## [2563] External availability

A dated incremental check covered 225 distinct external destinations: 222 returned an available HTTP response, three blocked automated access, and none returned a confirmed missing or transient result. Ninety destinations were checked in this pass and 135 earlier observations were retained with their dates. Availability is distinct from claim verification and does not validate external URL fragments or download payloads.

The checker never deletes documentation or retrieves audio payload URLs. Its raw report remains under ignored `.cache/`. Resource and finding evidence stays in the published structured records.

## [2564] Publication and browser checks

GitHub Pages was configured through its API for workflow deployment. Publication follows the checked source commit and the workflow result. No desktop or computer-use control is needed for this process. New browser tests use synthetic in-memory files and test the inspectors without uploading them. They are run by GitHub Actions rather than controlling the user's browser.

Deployment and browser results are recorded after the remote workflow completes. A configuration response alone does not prove that a site has deployed successfully.

## [2565] Remaining validation gates

No retail game archives, original saves, executable images or proprietary asset collections were supplied. Retail fixture comparison, source/build reproduction, actual map rendering, validated editing, whole-card/PSP save support and a faithful village simulation remain gated on that evidence. The tools expose read-only metadata and state; they do not claim those later milestones.

Physical consoles, phones and handhelds were not tested. Automated browser checks provide narrower evidence than physical-device or assistive-technology testing. Games I, II, IV and V remain marked "Not yet started."
