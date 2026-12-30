# Breath of Fire Knowledge Base

## Purpose and scope

Document and consolidate existing knowledge about Breath of Fire I, II, III, IV and V: Dragon Quarter. Bring together technical research, game systems, file formats, existing tools, decompilations, ports, modifications, player references and preservation resources. Credit the people who produced the original work.

This is a documentation project. Do not create a remake, port, game engine, map viewer/editor, save editor, asset extractor, Fairy Village reconstruction, simulator or other custom game tool. Existing applications and their source may be researched and compared. Their inclusion in the directory is not a plan to recreate or integrate them. Search, navigation, filtering and themes belong to the documentation website and remain in scope.

Research now covers all five games. III has the most detailed coverage; I, II, IV and V: Dragon Quarter have initial technical surveys. Every guide remains in progress. Do not invent content, claim complete game coverage or create empty chapter pages.

Project name: `Breath of Fire Knowledge Base`. Repository: `ChimeraGaming/BreathOfFireKnowledgeBase`, renamed from `BoF3-Knowledge-Base` with its repository identity preserved. GitHub Pages base: `/BreathOfFireKnowledgeBase/`. Read the current Git origin before repository operations. Do not rename the repository again without authorization. Preserve dated evidence about its original identity and previous publication state.

## Priorities

1. Research and source verification.
2. A useful, comprehensive directory of existing resources.
3. Compact, sourced technical and game-system documentation.
4. Stable chapter indexes, navigation, search and a plain-text edition.
5. Clear version differences, unresolved questions and attribution.
6. Documentation of existing map, asset, save and Fairy Village research.

Documentation is the deliverable. Missing evidence is a research question, not permission to invent a mechanic, build a substitute application or present an approximation as original-game behavior.

## Current state

The initial repository audit found only `.gitattributes` and Git history at baseline `cc9d9e3`. Version `0.1.0` established the III documentation foundation and static website. Version `0.2.0` extends researched guides to all five games and adds further III source notes. These are bounded surveys, not complete game or series coverage.

Canonical game prose lives under `games/<game-id>/docs/`. Game-specific resource, release, chapter and research records live under `games/<game-id>/data/`. Each of the five game directories now contains researched content. Shared site configuration, the five-game registry and schemas remain under root `data/`. Generated output belongs under ignored `dist/`.

Earlier work briefly included local EMI and village-state inspectors. Those implementations were removed from scope. Historical validation may describe their executed tests, but must identify them as removed work rather than current features. Source findings about EMI and saves remain useful documentation. No original game data is bundled.

Read the current [README](README.md), [changelog](CHANGELOG.md), [III research index](games/bof3/docs/research/index.md) and audit reports before extending work. Recheck dated project, network, license and upstream capability observations when relevant. Update the current-state description after meaningful changes.

## Repository organization

- `games/bof1/README.md` through `games/bof5/README.md`: short entry points to each game's guide.
- `games/<game-id>/docs/`: game-specific chapters and evidence-based explanations.
- `games/<game-id>/data/resources/`: authoritative public resource records.
- `games/<game-id>/data/releases/`: consistently structured version records with explicit unknowns.
- `games/<game-id>/data/research/`: findings, candidate checks, access failures and unresolved leads.
- `games/<game-id>/data/chapters.json`: stable chapter and navigation metadata.
- `data/site.json`: shared site version, URLs and configuration.
- `data/games.json`: authoritative five-game index and publication state.
- `data/schemas/`: structured-data schemas.
- `scripts/`, `assets/`, `tests/` and `.github/workflows/`: documentation build, interface, validation and publication.
- `LICENSES/`: complete license texts; root [LICENSE](LICENSE) defines their scope.

Use data status `not-started` and visible wording "Not yet started" only when research has not begun. All five current guides use `active-research`. The series index links only to written, validated guides. Keep each game's sources, findings and identifiers separate. A III offset, matching counter, mechanic or compatibility claim must never silently become a series-wide fact.

Create directories only for meaningful content. Preserve unrelated files and user changes. Avoid unnecessary fragmentation, placeholder databases and dependencies.

## Research and verification

Before documenting a technical claim:

1. Inspect current documentation, data, relevant source, history and existing implementations.
2. Identify the precise question, game, platform, region and revision.
3. Consult original developer material and original community research first. Follow their references.
4. Inspect actual code, release files, branches, issues and documented limitations where relevant.
5. Separate an author's statement, inspected source behavior, inference and independently reproduced observation.
6. Record evidence and unknowns, write an original summary, then validate its references and structure.

A repository name, badge, search snippet, screenshot or successful site build is not proof of software capability or game fidelity. Reading code is not a runtime test.

Search beyond supplied candidates and the first result page. Relevant sources include GitHub, GitLab, GameFAQs, Reddit, ROMhacking communities, game-hacking forums, The Cutting Room Floor, Data Crystal, Internet Archive, archived websites, Spriters/Models/Textures Resource, VGMaps, StrategyWiki, fan wikis, platform documentation, translations, patches, randomizers, existing editors, decompilations and ports.

Record useful old work. Distinguish an archive flag, an author's discontinuation notice, a dated release and an inference about maintenance. Do not invent release dates from commit timestamps, filenames or copyright years.

Use connected sources, in-chat web retrieval and CLI research. Do not use computer-use tools or control a personal browser profile. Isolated headless tests of this documentation site are allowed for validation. Do not silently change research methods when access fails.

## Resource records

Individually inspect every resource before publishing it as confirmed. Resolve redirects and short links. Read original Reddit posts and relevant accessible comments; record a barrier if they cannot be read. Search results alone do not establish a discussion's contents.

Public resource records require:

- Stable ID, name, author or organization.
- Original and canonical URLs.
- Category, description, supported game versions and platforms.
- Verification state separate from development status.
- Last meaningful update, with its meaning stated, or an explicit unknown.
- License, download, source-code and documentation availability.
- Limitations, related resources, evidence URLs and verification date.

Use `verified` for the inspected scope and `partial` when a relevant claim, download, version or function remains unchecked. Distinguish accessibility, development status and confidence. A live page is not proof of correct numerical results.

Keep invalid, inaccessible and unverified candidates in internal ledgers. Include the attempted original/canonical URLs, access result, date and reason. A timeout or access block is not proof of a dead project; a 404 is a dated endpoint observation, not proof that the project never existed. Rejected candidates do not belong in public project comparison tables.

Document existing capabilities before suggesting that something is missing. Identify whether a limitation belongs to hardware, a particular executable, a format, one tool, missing documentation, a native runtime or an unverified assumption. Do not turn a tool's missing feature into a claim that the game cannot support it.

## Findings and attribution

Technical findings require a stable ID, subject, game version, source, observation, verification method, confidence, limitations and verification date. Include relevant files, functions, offsets, addresses and expected behavior when established. Unused fields may remain absent or explicitly unknown; do not invent values.

Prefer commit-specific links for changing source claims and current homepages for general project references. Cite beside the claim, with file/function/section locators where practical. Cross-link related game-system and technical pages.

Credit existing researchers. Reading another project's source does not make its discoveries this project's original findings. Distinguish developer documentation, community research, inspected code, reproduced observations, new findings, proposals and unresolved reports.

Write original summaries. Do not copy entire guides or import implementation code as documentation. Public source availability does not grant reuse permission. Record authors and license boundaries in resource records and the credits chapter.

## Versions and technical accuracy

For I and II, distinguish SNES from GBA, copier headers, memory coordinates and regional revisions. For III, distinguish PlayStation NTSC-U, NTSC-J, PAL localizations, PSP regions, digital editions and executable revisions. For IV, separate PlayStation, original Windows and later GOG/Steam editions. For V, separate regional PS2 inputs from changes in the existing native port. Never transfer offsets, structures, hashes, mechanics or compatibility between them without evidence.

Every release record uses the same fields: platform, region, date, publisher, developer, serial, revision, language, executable information, file structure, gameplay/technical differences, tool/mod/port/decompilation compatibility, sources and verification date. Retain unknown fields.

Document endianness, alignment, pointers, sizes, types, offsets and addresses only when established. Distinguish file offsets, nested-buffer offsets, disc sectors and RAM addresses. Label unknown mappings.

Keep disassembly, decompilation, binary matching, static recompilation, dynamic recompilation, native ports, reimplementation, emulation and modding distinct. For existing projects, document actual language, architecture, build system, dependencies, inputs, matching methodology, coverage, platforms, license and limitations.

Explain measured units. A counter such as `428/428` may count executable/overlay code images; it does not establish reconstruction of every subsystem, asset, release or platform.

## Map, asset, save and Fairy Village documentation

Consolidate existing evidence about map representation, geometry, tiles, textures, palettes, sprites/models, camera, collision, elevation, entities, events, exits, treasure, encounters and rendering layers. Do not assume another game's architecture applies. Porymap is a workflow reference, not a compatible BoF format.

For Fairy Village, document existing source functions/tables, saved state, unlocks, generation, names, jobs, proficiency, buildings, shops, hunting, exploration, counters, randomness, formulas, dialogue and source relationships. Preserve integer widths, comparison boundaries and caller order. Do not invent missing timing, formulas or outcomes.

Describe existing viewers, editors, parsers and simulations by their demonstrated version-specific scope. Do not add a local application roadmap or recreate their functionality. A numerical example may explain documented arithmetic; it must not be presented as an original-game experiment.

Local research must not fetch proprietary game files. Any permitted user-supplied material remains private and outside commits. Documentation of an upstream extraction command is not a claim that it was run or that its output was validated.

## Chapter numbering and navigation

Chapter numbers are game-local. `bof3:1800` means section `1800` in III, not a series-global ID. Preserve published IDs; do not reuse one for another subject.

Keep III's established major chapters:

```text
0000 Introduction                  0100 Game Information
0200 Resource Directory            0300 Game Versions
0400 Native Ports and Recompilations
0500 Decompilation                 0600 Technical Specifications
0700 File Formats                  0800 Game Engine
0900 Maps and World Data           1000 Graphics and Assets
1100 Characters                    1200 Combat
1300 Equipment and Items           1400 Enemies and Bosses
1500 Dragon Transformations        1600 Masters
1700 Fishing                       1800 Fairy Village
1900 Save Data                     2000 Events and Scripting
2100 Modding                       2200 Development Tools
2300 Existing Applications         2400 Walkthroughs
2500 Research and Discoveries       2600 Known Limitations
2700 Community Resources           2800 Frequently Asked Questions
2900 Credits and References        3000 Revision History
```

Chapter 2300 documents existing applications; it is not authorization to build one. Subsections use unused IDs within their major block. Do not renumber III when adding another game.

Provide searchable section IDs, direct anchors, master and chapter contents, related links and return navigation. Reserved topics stay visible in the index without links to empty pages. Generate the plain-text edition from canonical content.

## Writing and interface

Keep READMEs short, human and practical. The root README is the five-game index, with simple status wording and useful links. Keep setup and testing instructions in [CONTRIBUTING](CONTRIBUTING.md), not a "Run locally" README section.

Use plain English and precise technical vocabulary. Define unfamiliar terms. Remove slogans, filler, assistant branding and promotional language. Use normal hyphens; avoid em dashes and decorative arrows in original prose. Preserve original wording inside quotations and original URLs.

Keep GitHub documentation compact and numbered, following the requested GameFAQs-style organization: section IDs, modest headings, tables, author/version information, linked contents and source attribution. The website should use readable text, comfortable spacing, clear navigation and usable controls while preserving the same sourced content and section anchors. Default to dark mode and provide light mode. Do not add large heroes, promotional wording, gradients, glass effects, stock imagery or unnecessary animation.

The homepage should show search and the five-game index promptly. Website-wide search covers all published guides, resource records, release records, findings, credits and license text. Label each result with its game, offer a game filter and make every matching result reachable. Search covers IDs, titles, technical/game terms, filenames, functions and relevant names present in canonical content. Keep game-specific search available within each guide. Keep filters and empty-result states usable.

Use semantic HTML, ordered headings, keyboard navigation, visible focus, descriptive labels, readable contrast and responsive tables. Important documentation remains available without JavaScript. Wide tables and code must scroll accessibly rather than hide data. Respect reduced-motion preferences. Report tested viewports honestly; browser emulation is not physical-device testing.

## Licensing and asset handling

Original site code is MIT; original prose and structured descriptions are CC BY 4.0, as defined in [LICENSE](LICENSE). Preserve complete license texts and third-party notices. These licenses do not cover linked work, Capcom assets, third-party guides or unrelated code.

Do not redistribute ROMs, ISOs, BIOS files, game images, original executables, proprietary asset archives, extracted game collections or unauthorized commercial guides. Do not fetch or reconstruct protected music. Keep any private saves, supplied game files and temporary research downloads out of commits.

Do not place credentials, personal information, private chat text or secrets in repository files or logs. Follow [SECURITY](SECURITY.md).

## Documentation build and validation

The site uses a small Node build to generate static HTML/CSS/JavaScript from Markdown and JSON. Keep dependencies minimal, local and purposeful; synchronize lockfiles. No backend, database server, paid service or subscription is needed.

Support the shared Pages base path and game namespaces such as `bof3/`. Preserve deterministic generation, relative links, small assets and separate game search scope. Generated files stay under ignored `dist/`.

Testing is mandatory. Read `package.json` for current commands. Build before validating generated links. Check schemas, missing fields, duplicate IDs, invalid references, version associations, headings, anchors, navigation, search, tables, examples, attribution, text output and Pages paths. Test real defects rather than repeat implementation details.

Keep CI concise. External checks distinguish missing endpoints from temporary failures and access blocks; retain dated results and do not automatically delete documentation. Never expose secrets to pull requests or enable unnecessary permissions.

Report actual tests, pass/fail counts, skipped checks and limitations. Retain historical executed test observations as history when a feature is removed. Do not describe removed inspector tests as current coverage. Do not claim original-game, upstream runtime or deployment success from a site build.

## Versions, commits and publication

Use semantic versions for meaningful milestones, starting at `0.1.0`. Do not bump for every correction. Maintain a readable changelog using Added, Changed, Fixed, Removed, Research and Documentation as appropriate. Use real dates.

Preserve user changes, history and unrelated files. Do not reset history or force-push. Ordinary reversible documentation decisions are authorized; material licensing or architecture changes need explicit scope.

Commits use the user's ChimeraGaming identity only. Do not add co-authors or development-assistant attribution. Keep commit messages focused and specific. Keep generated output, private research downloads and original game material out of source commits.

Commit, push or publish only with explicit authorization for the current work. An authorization in one session does not grant future push permission. Run the required checks before an authorized push, and observe deployment success before calling the public site deployed.

Completion means the requested documentation exists, claims and references are sourced, checks ran, current status is accurate, credit is preserved and remaining gaps are disclosed. A bounded survey must not be called complete series coverage. Reports should distinguish local changes, committed/pushed work and observed publication, using short, concrete wording.
