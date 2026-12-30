# [2550] Foundation validation

Initial observation date: 2026-12-30 UTC. This historical snapshot preserves the first series-index and III foundation checks under `/BreathOfFireKnowledgeBase/bof3/`. Counts and browser results apply to that earlier tree. The [continuation report](continuation-validation.md) records later research, removed inspectors and the documentation-only scope.

## [2551] Build and structural checks

The repository test command, `npm test`, completed with **16 passed, 0 failed and 0 skipped** after the series reorganization. It builds the series index and III guide, validates data and references, and runs the Node tests.

| Check | Observed result |
| --- | --- |
| Static build at the renamed project base and III namespace | Passed |
| Public structured records | 39 resources, 14 release records and 12 findings validated |
| Candidate records | 75 validated |
| Source and generated references | 151 source links and 1,885 output references checked across 29 HTML files |
| Node test cases | 16 passed; no failed or skipped cases |
| Local server and link-checker regression cases included in the suite | Base-path handling, HEAD, missing files, traversal rejection, doubled/protocol-relative base rejection, status classification, redirects, retries and audio-payload avoidance |

These totals include this report and the final five-game README organization. Structural validation checks schema shape, identifiers, anchors, references and generation behavior. It does not independently prove a source's technical claims. A plain CLI availability check also returned HTTP 200 for the local series index and III search JSON on port 4173; this is separate from a browser run or remote deployment.

Final validation caught two candidate records whose new repository and redirect fields were missing from the schema. The schema now defines those optional fields, and the rerun passed all checks.

## [2552] Browser behavior and accessibility

The browser suite began at **2026-12-30 04:24:59 UTC** and completed with **45 passed, 0 failed, 0 skipped and 0 flaky tests** in approximately 26 seconds. It ran nine tests in each of five configurations:

| Configuration | Scope |
| --- | --- |
| Chromium | Desktop viewport |
| Mobile Chromium | 320 px viewport with touch and mobile emulation |
| Firefox | Desktop viewport |
| WebKit | Desktop viewport |
| Mobile WebKit | 390 px viewport with touch and mobile emulation |

The suite exercised the five-game root index, confirmed that only III offers a published guide, and checked the round trip between the series index and III. It also tested master/chapter navigation, stable section anchors, bracketed `1800` search, Fairy Village subject search, zero results, search-index failure and retry, resource category/query/verification filtering, reset, direct resource details, persisted theme choice, keyboard search, narrow navigation, keyboard table scrolling, and documentation links without JavaScript.

The 320 px check found no document-wide horizontal overflow on the tested resource page; its wide table remained locally scrollable. Touch-enabled configurations used a tap to open navigation. These are browser emulation checks, not observations from physical phones, tablets or handhelds.

Automated axe checks reported no selected WCAG A/AA violations on the series root and representative III pages. The III home, resources and search pages were checked in both dark and light themes. This automated subset does not establish complete accessibility conformance or replace manual assistive-technology review.

Local execution used `node node_modules/@playwright/test/cli.js test`, equivalent to the configured `npm run test:browser` script. JSON results are retained locally at `.cache/browser-results.json`; preview screenshots are under `.cache/previews/`. These ignored local artifacts are not published source files. Subsequent documentation or structural refreshes do not represent an additional browser run.

## [2553] External availability

The report at **2026-12-30 04:25:59 UTC** covered **135 distinct external destinations**:

| Result | Count |
| --- | ---: |
| HTTP 200 available | 133 |
| Automated access blocked with HTTP 403 | 2 |
| Missing with HTTP 404/410 | 0 |
| Transient failures | 0 |
| Other review-needed responses | 0 |
| Skipped media destinations in this set | 0 |

A full initial pass was followed by incremental checks as links changed. The latest refresh requested one new destination and retained 134 earlier observations with their per-URL check dates. The checker strips fragments, follows up to five redirects, cancels response bodies, uses a 12-second timeout for each attempt, retries missing/transient outcomes once, and limits concurrency to four. It excludes internal deployment/canonical targets and unverified candidate ledgers. It does not retrieve audio payload URLs.

The two automated blocks are [The Spriters Resource](https://www.spriters-resource.com/playstation/breathoffire3/) and [The Textures Resource](https://textures.spriters-resource.com/playstation/breathoffire3/). Both catalogs were separately readable through web retrieval at their existing canonical URLs. Their content observations were retained; the raw automated 403 results were not changed into HTTP successes. No resource was deleted because of an access-method limitation.

The initial sole 404 was an unpublished repository license-file link. It was replaced by locally generated licensing content and copied license texts, then the changed destinations were checked again. No current permanent failure remains in the public destination set.

Run `npm run check-links` for a fresh pass, or `npm run check-links -- --incremental` to preserve earlier available/blocked observations while checking new or previously missing/transient destinations. Raw results are stored locally in `.cache/external-links.json`. HTTP availability is separate from checking fragments, download payloads, licenses, claims and runtime functionality.

## [2554] Workflow checks

All three workflow YAML files were parsed successfully with a temporary local PyYAML 6.0.5 installation. Checks confirmed expected top-level workflow keys, read-only default permissions and nine external action steps pinned to full commit IDs. Official action release tags and their commit IDs were inspected when the workflows were authored. No additional production dependency was introduced for this local YAML check.

The validation workflow runs build/data/reference/Node checks and the browser suite. The Pages workflow gates deployment on validation. The weekly external checker retains dated results even on failure and does not delete documentation. YAML parsing and source review do not establish that GitHub Actions executed successfully.

## [2555] Untested scope and remaining work

| Scope | Boundary in this snapshot |
| --- | --- |
| Games I, II, IV and V: Dragon Quarter | Root index and coordination records only; no game audits, resource catalogs or guide content claimed |
| Physical mobile and handheld devices | Not tested; narrow Chromium/WebKit emulation only |
| Original-game behavior and numerical fidelity | Not tested against supplied game files or game runtime |
| Upstream decompilation and port builds | Source/document review only; independent builds and runtime reproduction remain future work |
| Map viewing, map editing and Fairy Village simulation | Not implemented in this snapshot; custom game tools and reconstructions are outside the current scope |
| Offline installation | No tested PWA/offline cache implementation |
| Full accessibility | Automated representative-page checks only; manual assistive-technology work remains |
| Remote Actions and Pages deployment | No push or deployment performed; local success and workflow files do not prove publication |

The foundation was a bounded III survey. Later work consolidated additional village, map, engine and game-system source findings. Local inspectors briefly added afterward were removed when the scope was clarified as documentation and consolidation only. Source verification and release reconciliation remain in the [research queue](index.md#2503) and [coverage record](coverage.md). A viewer or simulation is not a project deliverable.
