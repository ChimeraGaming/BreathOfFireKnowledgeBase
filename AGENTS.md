# Breath of Fire Knowledge Base

## Purpose and scope

Maintain a reliable, comprehensive, accessible reference for the Breath of Fire series: I, II, III, IV, and V: Dragon Quarter. Breath of Fire III documentation is in progress. Work on the other four games has not yet started. Serve players, developers, modders, reverse engineers, researchers, and preservationists through organized documentation, a verified resource directory, reproducible research, and appropriate local tools.

The knowledge base brings together player guides, technical documentation, decompilation, ports, modding, preservation, and applications. Identify and credit existing work before creating overlapping tools. Do not claim another researcher's discoveries as this project's findings.

Project name: `Breath of Fire Knowledge Base`. The repository is `ChimeraGaming/BreathOfFireKnowledgeBase`, renamed from `BoF3-Knowledge-Base` with its repository identity preserved. The GitHub Pages base is `/BreathOfFireKnowledgeBase/`. Read the current Git origin before repository operations; a local build does not establish that Pages deployed. Preserve historical audit evidence about the original repository identity. Do not rename the repository again without authorization.

## Priorities

1. Research and verification.
2. A comprehensive, useful resource directory.
3. Compact GameFAQs-style documentation.
4. Stable chapter indexes, navigation, and search.
5. Technical reference and existing-project documentation.
6. Fairy Village technical research.
7. Original map and asset inspection.
8. Read-only map viewing.
9. Validated map editing.
10. A faithful Fairy Village reconstruction.

Documentation is the foundation. Do not bypass research to deliver an attractive simulation or invent mechanics to fill gaps.

## Current state

The initial repository audit found only `.gitattributes` and Git history at baseline `cc9d9e3`. Version `0.1.0` establishes a researched documentation foundation and a static website. The current research audit is an initial, bounded Breath of Fire III survey, not a claim of complete game or series coverage. The root website indexes five games. Only III currently has published guide chapters. The README status for I, II, IV and V: Dragon Quarter is "Not yet started."

Canonical game prose lives under `games/<game-id>/docs/`; game-specific resource, release, chapter, and research records live under `games/<game-id>/data/`. Current implemented content is under `games/bof3/`. Shared site configuration, the five-game registry and schemas remain under root `data/`. The build generates the series index, namespaced game pages, search data, and plain-text guides under ignored `dist/`. Read-only EMI and village-state inspectors are available under `games/bof3/tools/` and `games/bof3/apps/`, with CLI entry points in `scripts/`. Original game data is not bundled. Map viewing/editing and a Fairy Village simulation remain future work; metadata inspection is not proof of rendering or simulation fidelity.

Read the current [README](README.md), [changelog](CHANGELOG.md), [III research index](games/bof3/docs/research/index.md), and audit reports before extending work. Treat dates, network results, project status, and upstream capabilities as observations that need rechecking. Update this state description when a meaningful milestone changes it.

## Repository organization

- `games/bof1/README.md`, `games/bof2/README.md`, `games/bof4/README.md`, `games/bof5/README.md`: simple game entries marked "Not yet started." These do not create published guide chapters.
- `games/bof3/README.md`: entry point to the currently researched game.
- `games/<game-id>/docs/`: numbered game-specific chapters and evidence-based explanations; currently only III has this tree.
- `games/<game-id>/data/resources/`: authoritative public resource records; generated directory views must use these records.
- `games/<game-id>/data/releases/`: version-specific release records with consistent fields and explicit unknowns.
- `games/<game-id>/data/research/`: evidence records, candidate checks, access failures, and unresolved leads. Internal candidate records are not confirmed public-directory entries.
- `games/<game-id>/data/chapters.json`: stable chapter registration and navigation metadata.
- `data/site.json`: shared website version, base URL, and site configuration.
- `data/games.json`: authoritative five-game root index and publication state.
- `data/schemas/`: shared structured-data schemas.
- `scripts/`: build, validation, local serving, and link checks.
- `assets/`: original website styles and browser scripts.
- `tests/`: meaningful structural, behavior, and browser tests.
- `.github/workflows/`: concise validation and GitHub Pages workflows.
- `LICENSES/`: complete license texts. The root `LICENSE` defines scope.

Do not apply III findings, release records, matching coverage, tools, or systems to the other games. New game research needs its own sources and version scope. Use the data status `not-started` and the visible phrase "Not yet started" for the four games without work. The series index must not advertise nonexistent guides.

Create directories only when there is meaningful content. Do not create dozens of empty folders or generate empty chapter pages to make the project appear complete. Avoid unnecessary fragmentation and dependencies. Keep user changes and unrelated files intact.

## Research before implementation

Before a feature or technical claim:

1. Inspect current code, data, documentation, relevant history, and existing implementations.
2. Identify the precise question and affected game version.
3. Consult original developer material and original research first. Follow references in source documentation.
4. Check actual code, releases, branches, issues, discussions, and limitations when relevant. A name, README badge, search snippet, or repository existence alone does not establish functionality.
5. Separate source observations, inference, and original experiments.
6. Record evidence and unknowns, implement the smallest complete solution, then validate it.
7. Update the relevant documentation and report results.

Search beyond the supplied candidates and beyond the first page of results. Relevant sources include GitHub, GitLab, GameFAQs, Reddit, ROMhacking communities, game hacking forums, The Cutting Room Floor, Data Crystal, Internet Archive, Spriters Resource, Models Resource, Textures Resource, VGMaps, StrategyWiki, fan-maintained wikis, PlayStation and PSP developer references, archived sites, save editors, extraction tools, translations, randomizers, patches, and ports.

Record useful abandoned or archived work. Lack of recent commits does not prove irrelevance or abandonment. Distinguish an archive flag, an author's discontinuation notice, a dated release, and an inference about maintenance. Do not invent release dates from commit timestamps, filenames, guide titles, or copyright years.

Review the current portfolio and EZ-Flash Guide when design conventions matter. Prefer the established dense tables, numbered indexes, task-oriented navigation, version awareness, plain-text edition, source attribution, and explicit research gaps. Do not assume access to another development conversation. Never put private conversation contents in repository files.

## Resource verification

Individually verify every external resource before publishing it as confirmed. Resolve redirects and short links to canonical destinations. For Reddit, read the original post and relevant comments if accessible; record a barrier when they are not. Never claim a discussion was reviewed from a search result alone.

Public resource records must include:

- Stable identifier, name, author or organization.
- Original URL and canonical URL.
- Category, description, supported game versions, and platforms.
- Verification state and separate development status.
- Last meaningful update, with its meaning stated, or an explicit unknown.
- License, downloads, source-code availability, and documentation availability.
- Known limitations, related resources, evidence links, and verification date.

Use `verified` only for the inspected scope. Use `partial` when the resource is accessible but a relevant claim, download, version, or function remains unchecked. Distinguish unverified, inaccessible, archived, superseded, discontinued, and experimental states. Do not equate a status label with verification confidence.

Keep invalid, inaccessible, and unverified candidates in the internal research ledger, with original URL, attempted canonical URL, access result, date, and reason. A 404 observation does not prove that a project never existed. Access blocks and timeouts do not prove a link is permanently dead. Do not place rejected candidates in public comparison tables as real projects.

Recheck historical limitations against current source and releases. A tool's missing feature does not establish an original hardware or file-format restriction. Proposed workarounds need their own evidence and must remain separate from demonstrated solutions.

## Evidence and attribution

Technical findings need a stable finding ID, subject, game version, source, observed behavior, verification method, confidence, limitations, and verification date. Include the relevant file, function, offset, address, expected behavior, and reproducible case when applicable. Do not invent values to populate unused fields.

Prefer permanent commit-specific source links for changeable technical findings and current homepages for general project references. Cite sources beside claims, with precise function/file/section locators where practical. Link related player and technical pages in both directions.

Distinguish original developer documentation, existing community research, inspected source code, independently reproduced observations, new findings, unverified observations, and proposals. Documentary review or reading source is not a runtime test. A successful build is not proof that a technical claim is true. A screenshot is not proof of a working application.

Write original summaries. Do not copy whole guides, licensed code without compliance, or protected asset collections. Record authors and license boundaries in the credits chapter and relevant resource records. Source availability does not itself grant permission to adapt or redistribute.

## Game versions and technical accuracy

Always identify the game as well as its platform and version. For the current III research, treat PlayStation NTSC-U, NTSC-J, PAL localizations, PSP regional releases, digital editions, and executable revisions separately. Do not transfer offsets, addresses, structures, mechanics, compatibility, or hashes between releases without evidence.

Each verified release uses the same fields: platform, region, release date, publisher, developer, serial, revision, language, executable information, file structure, gameplay and technical differences, tool/mod/port/decompilation compatibility, sources, and verification date. Retain unknown fields explicitly.

Document exact endianness, alignment, pointer behavior, structure sizes, data types, offsets, and addresses only when established. Label undocumented fields and uncertain mappings. Keep file offsets distinct from memory addresses and disc-sector locations.

Separate disassembly, decompilation, binary matching, static recompilation, dynamic recompilation, native ports, reimplementation, emulation, reverse engineering, and modding. For each project document its actual version, architecture, language, build system, dependencies, matching methodology, coverage, platform support, original-file requirements, license, and limitations. Never equate a matching counter such as `428/428` with reconstruction of every subsystem, asset, executable, or platform; explain its measured unit and boundaries.

For limitations, identify whether evidence concerns original hardware, the original executable, a file format, an existing tool, missing documentation, a native port, an unverified assumption, or a limitation already overcome. Unknown is a useful result. Do not say something is impossible because a current tool cannot do it.

## Chapter numbering and navigation

Section numbers are game-local namespaces. For example, `bof3:1800` means the `1800` anchor inside the III guide; it is not a series-global identifier. Keep links and search results scoped to the game. Do not renumber III chapters when another game is introduced. A future game may use a suitable consistent chapter plan after its research audit.

Keep the established III four-digit chapter IDs:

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
2300 Interactive Applications      2400 Walkthroughs
2500 Research and Discoveries       2600 Known Limitations
2700 Community Resources           2800 Frequently Asked Questions
2900 Credits and References        3000 Revision History
```

Subsections use unused IDs inside the chapter block, such as `1801` through `1820`. Retain published IDs when renaming or reorganizing sections. Do not reuse an existing ID for another subject. Provide searchable section numbers, direct anchors, a master index, individual chapter contents, related links, and return-to-index navigation. Reserved topics without enough content should be listed honestly in the master index, not linked to empty pages. Keep chapter pages separate; generate a printable/plain-text edition from canonical content where practical.

## Writing and interface standards

Keep README files short and human. Use simple status text such as "Not yet started" or "In progress". Avoid phrases such as "unaudited coordination scope" in reader-facing summaries. The root README is a game index; game READMEs are brief entry points with useful links. Keep setup and testing commands in CONTRIBUTING.md, not a "Run locally" section in the root README. Keep detailed research methods, evidence classes and limitations in the relevant technical documentation. Use ordinary words and short, direct sentences. Remove slogans, canned transitions and promotional wording. Explain technical terms when needed. Preserve original wording inside quotations and original link URLs.

Use plain English, precise technical vocabulary, concise headings, useful tables, and complete explanations when complexity requires them. Define unfamiliar terminology. Supply actual dependency names and checked commands instead of vague setup instructions. Keep README practical and avoid duplicating the whole website.

Use normal hyphens and `>` or `<` when directional notation is necessary. Avoid em dashes, decorative arrows, excessive emojis or icons, marketing language, artificial enthusiasm, generic filler, repeated conclusions, and claims that unfinished placeholders are complete. Do not add development-assistant branding.

The primary presentation reference is a classic GameFAQs guide: compact monospaced identifiers, rules, version/author metadata, dense linked contents, modest headings, and original prose. Adapt the organization rather than reproducing a third-party guide. Default to dark mode, provide light mode, and use the established portfolio palette where helpful.

Do not add oversized heroes, promotional cards, excess whitespace, gradients, glass effects, decorative dashboards, unnecessary animation, stock imagery, or large headings that displace useful content. The homepage must expose indexes, resources, technical and player guides, tools, research, applications, updates, and search promptly.

Search must cover section IDs, page titles, technical/game terms, filenames, function names, map/item/enemy/resource names, and relevant identifiers present in canonical content. Make filters and empty-result states usable. Documentation must remain readable when JavaScript is unavailable; enhancements may require JavaScript and should explain that requirement.

Use semantic HTML, correct heading order, keyboard navigation, visible focus, descriptive labels, adequate contrast, meaningful image alt text, and responsive tables. Keep important information available on desktop, phones, tablets, handhelds, and dual-screen devices. Narrow screens must scroll tables instead of hiding data. Respect reduced-motion preferences. Test actual viewports; do not claim physical-device compatibility from one desktop preview.

## Map and Fairy Village work

Research actual map representation, existing extractors/editors, geometry, tiles, textures, palettes, sprites/models, camera, collision, elevation, event triggers, NPCs, entrances/exits, transitions, treasures, encounters, lighting, and rendering layers. Do not assume RPG Maker or Pokemon architecture. Porymap is a usability reference, not proof of compatible formats.

Start with read-only rendering and inspection of user-supplied files. Document map IDs, original locations, connected maps, entities, events, and technical links as verified. Editing requires understood formats, undo/redo, validation, a deliberate export destination, and preserved originals.

Fairy Village phases must remain in order:

1. Existing implementations, source functions/tables, original files, mechanics, map/asset formats, and gaps.
2. Local asset/map inspection and documented relationships.
3. Read-only rendering with zoom, pan, coordinates, objects, layers, and comparison to the game.
4. Controlled visual editing with validation and export.
5. Verified deterministic simulation of statistics, food/resources, progression, jobs, population, events, timing, counters, and random behavior.
6. Browser application with accessible controls, save/load, original-style interface, responsive behavior, and optional installation when justified.
7. Accuracy audit against game behavior, screenshots, numerical results, progression, and events, with differences recorded.

Research unlock conditions, generation, reproduction, names, assignments, proficiency, buildings, expansion, shops, hunting, exploration, random events, flags, saves, formulas, UI, dialogue, graphics, animations, and source relationships. Do not invent formulas, assets, timing, or outcomes. A functional approximation must never be called a faithful reconstruction. Prioritize GitHub Pages-compatible browser delivery before considering native targets.

## Asset handling and licensing

Original code is MIT; original prose and original structured descriptions are CC BY 4.0, as defined in [LICENSE](LICENSE). Preserve complete texts and third-party notices. Never assume either license covers linked work, game assets, guides, or third-party code.

Do not redistribute ROMs, ISOs, BIOS files, commercial game images, original executables, proprietary asset archives, or unauthorized commercial guides. Use workflows that operate on user-supplied copies. Document required versions and verification methods before processing files. Do not bundle protected material merely because an upstream repository includes it.

Do not fetch or reconstruct protected music. Audio support, if added, must respect authorization and the relevant licenses. Keep any user-provided game files, extracted proprietary assets, private saves, and temporary research downloads out of commits.

## Technology, performance, and security

The site is static HTML/CSS/JavaScript generated from Markdown and JSON with a small Node build. Keep browser dependencies minimal, local, and purposeful. No backend, database server, paid service, or subscription is required. Generated pages must work under the shared GitHub Pages base path and game namespaces such as `bof3/`, as well as ordinary static hosting. The root index lists all five games and links only to published guide content. Search indexes and game data must not mingle unrelated games implicitly. Preserve deterministic generation, relative links, lightweight assets, and a fast initial page.

Keep lockfiles synchronized. Evaluate dependencies before introducing them. Do not change architecture or licensing casually. Future parsers must bound lengths and counts, reject invalid/truncated/unsupported inputs, validate references, and avoid writing original files. Follow [SECURITY](SECURITY.md); never place secrets, credentials, personal information, or private chat content in repository instructions or ledgers.

Do not delete unrelated files, overwrite user changes, reset history, force-push, or add unrelated dependencies. Do not leave debugging code or broken features presented as finished. Ordinary reversible implementation decisions are authorized; clarify material scope/licensing/architecture changes and irreversible handling when session context does not already authorize them.

## Testing and automation

Testing is mandatory. Read `package.json` for current commands; keep README and contribution instructions synchronized with it. Build the site before evaluating generated links and browser behavior.

Documentation checks must cover internal links, external links, anchors, navigation, search, tables, examples, attribution, responsive layouts, and Pages base paths. Schema checks must catch missing fields, duplicate IDs, invalid references, inconsistent values, and invalid version associations. Tests should fail for real defects rather than merely repeat implementation details.

Tools require valid, invalid, truncated, unsupported, malformed, and boundary inputs; deterministic behavior; and preservation of originals. Applications require desktop/mobile browser checks, keyboard/touch controls, rendering, save/load, state transitions, and numerical comparison to verified behavior. Physical game/hardware tests and browser emulation are separate evidence.

Keep CI concise: build, structural/schema checks, relevant tests, and Pages deployment. External checks should report temporary failures separately from missing links, retain dated results, and never delete documentation automatically. Do not expose secrets to pull requests or enable unnecessary workflow permissions. Deployment success must be observed before calling the public site deployed.

Report tests actually executed, pass/fail counts, skipped checks with reasons, and remaining coverage limitations. Never claim tests, source verification, game fidelity, or deployment passed merely because code was written or a build succeeded.

## Versions, commits, and completion

Use semantic versioning for meaningful milestones; the initial foundation is `0.1.0`. Do not bump the public version for every minor correction. Maintain a readable changelog under Added, Changed, Fixed, Removed, Research, and Documentation where applicable. Record significant discoveries with real dates, not invented milestones.

Use focused commits with imperative, specific messages. Keep generated output out of source commits unless an established workflow explicitly requires it. Commits use the user's ChimeraGaming identity. Do not change the author identity or add co-authors. Push or publish only when the user has explicitly authorized it for the current work. A request to continue or finish work is not, by itself, permission to push. Complete the checks before an authorized push. Preserve attribution in adapted work and describe validation in proposed changes.

A task is done when the requested scope exists, relevant research and verification are complete, claims are sourced, tests ran, documentation is current, existing functionality is preserved, limitations are disclosed, no invented data or unnecessary placeholders remain, and the result follows this design and remains maintainable. A bounded initial audit must disclose outstanding research rather than claim the long-term vision is complete.

Provide specific progress updates while working. At session end report completed work, research findings, files changed, tests and results, known limitations, remaining work, and practical next steps. Keep the report compact and distinguish local changes from pushed or deployed work.
