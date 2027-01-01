# Contributing

Contributions should make the guide more accurate and useful. Start with the [research log](RESEARCH.md), each game's research page and the existing chapters before opening overlapping work.

## Choose the game scope

The series index covers Breath of Fire I, II, III, IV, V: Dragon Quarter and VI. All six guides are in progress, with different amounts of verified source coverage. Other official games are listed after the six main entries. Keep original mobile titles separate from ports and verify their Capcom connection before adding them. Identify the game before proposing a correction or resource. Never transfer III offsets, mechanics, matching counters, or tool compatibility to another game.

Per-game prose, data and chapter numbering belong under `games/<game-id>/`. Shared site configuration and the game registry belong under root `data/`. Collect and check sources before publishing a guide for another game.

## Submit evidence with a correction

Include the affected page or record, exact game platform/region/revision, observed behavior, expected behavior where relevant, and a direct source. For experiments, include steps, tool versions, input identification, output, controls, and limitations. Do not upload the game files themselves.

Prefer original developer documentation, original research, and inspected source to unattributed summaries. Link specific commits, files, functions, issues, or guide sections. A single community report should remain an attributed report until corroborated. Distinguish a source claim, a source-code observation, an independently reproduced result and an inference.

Use explicit `unknown`, `unverified`, or null values when evidence is unavailable, according to the schema. Do not infer dates from filenames or assume that a US PlayStation finding applies to another localization or the PSP release.

## Add a resource

Inspect the actual project or document before adding it to `games/<game-id>/data/resources/`. Record its stable ID, author, original/canonical URLs, category, description, supported game versions/platforms, verification state, development status, meaningful update date, license, downloads, source/documentation availability, known limitations, related resources, evidence, and verification date.

Use a date for the actual check, not a promised future review. Explain what was inspected. Repository access alone does not establish build success; a download listing alone does not establish payload correctness. Keep inaccessible and rejected candidates in `games/<game-id>/data/research/` with the access result and reason. Do not promote them to the public directory to increase its apparent size.

Respect the data schemas and vocabulary already in use. Extend a schema deliberately when a new fact cannot be represented, then update validation and all affected consumers.

README credits come from the resource records, the sources in `data/other-games.json`, `data/artwork.json` and `data/illustrations.json`. After adding or correcting an author, run `npm run credits`. Check the author's role in the source project; sharing or hosting a project does not make someone its creator. Keep the collapsible credits section at the bottom of the README.

Other official games use `data/other-games.json` for their names, short descriptions and credited sources, with further notes in `docs/other-games.md`. Run `npm run other-games` after editing the list to update the README. Shared website search covers all eleven titles: six entries under Main series and five under Official Spinoffs. Keep each mobile title's overview and detail sections attached to its own game ID so its filter finds both.

Artwork references use `data/artwork.json` and `docs/artwork.md`. Confirm the game, platform, region, image type and source before adding an image. Keep native proportions and credit the original rights holder separately from the reporter, photographer or host. The site displays small remote references: `box-front`, `promotional`, `title-screen` or `screenshot`. VI uses promotional art; the mobile games use authentic title screens or screenshots. Main-series artwork defaults and falls back to Japanese; the mobile cards have Japanese references. Image years may describe a later carrier edition or an announcement, so keep them separate from initial release dates. Images retain their owners' rights and are outside this project's licenses. Store a local copy only when its reuse terms allow it.

Guide screenshots use `data/illustrations.json`. Choose images that explain the nearby subject, inspect the image and its original context, and record the pictured version, native dimensions, useful alt text, caption and credits. A screenshot is not evidence of hidden calculations or cross-version equivalence. Run `npm run illustrations` to update the marked image blocks and the source index, then `npm run credits`. Keep captions readable on GitHub and in the complete text guides. Use source-hosted references and retain the image owner's separate rights.

Give every record a `language`: `japanese`, `english` or `none`. Use `none` for artwork, for pictures with no words in them and for pictures whose game language is not known. When the same scene or screen exists in both languages, give both records the same `scene` and the same section. The site then shows the one that matches the reader's picture language. Pictures without a partner always stay visible and say which language is missing. Covers follow the same choice at the top of every page.

Visual coverage should extend across the games themselves: playable characters and other characters, enemies and bosses, individual items and equipment, skills and magic, transformations, masters, towns and dungeons, world maps, menus, shops, fishing, town management and other activities. Add relevant images beside the entries being explained, including individual named subjects as their documentation grows. One example of a menu or battle does not finish the subjects shown in its lists. Record `topics` and `subjects` for what is actually pictured, using source names and keeping regional names distinct. Community-project interfaces belong under `community-tools`; they do not replace original-game pictures. Official art and guide maps need their own accurate image kind and creator credits.

Main-series card metadata lives in `data/game-cards.json`; official mobile card metadata uses `data/other-game-cards.json`. Keep each card's `gameId` matched to its game and artwork records. Resource shortcuts use `data/resource-groups.json`.

The main-series map editor table comes from `data/map-editors.json`. Link evidence of actual editing support and describe the supported game or port. After changing it, run `npm run maps` to update the README table. Viewers and extractors need their own descriptions; a preview alone does not establish editing support.

## Edit canonical content

- `games/<game-id>/docs/` holds original game prose and technical explanations, with each game kept in its own namespace.
- `games/<game-id>/data/resources/` holds resource facts used by the directory.
- `games/<game-id>/data/releases/` holds consistently structured release records.
- `games/<game-id>/data/research/` holds evidence records and candidate checks.
- `games/<game-id>/data/chapters.json` holds stable chapter registration.
- `data/site.json` holds the shared public version and site configuration.
- `data/games.json` holds the series index and game publication states.
- `data/schemas/` holds shared schemas.
- Each game's `README.md` records its current scope and entry points.

Generate tables and indexes from their authoritative records instead of maintaining copied versions manually. Do not edit `dist/`. Avoid creating empty chapter files or presenting research plans as implemented tools.

Use globally unique five-digit section IDs. The first digit identifies the game: I uses 10000-19999, II 20000-29999, III 30000-39999, IV 40000-49999, V 50000-59999 and VI 60000-69999. Game Information is therefore 10100 for I and 20100 for II. Retain assigned IDs as each guide grows. Add subsections inside the appropriate chapter block and check for collisions across the whole series. Maintain contents, related links and a path back to the chapter index.

Use concise headings, compact tables, plain English, checked commands, and precise technical terms. Keep the GitHub guides compact and numbered. The website presents the same content with more comfortable text and spacing. Use normal hyphens. Avoid decorative arrows, em dashes, promotional filler, oversized layouts, and repetitive introductions. Sources should support adjacent claims, with attribution to the original researcher.

Keep the shared website layout consistent across the homepage, guides, search and reference pages. The README stays a compact text index, with credits at the bottom.

Each main game has a complete web guide and a plain-text guide. Keep their contents, globally unique chapter numbers and source credits in sync with the individual pages.

## Validate changes

Use Node.js 24 and the locked dependencies:

```text
npm ci
npm run build
npm test
npx playwright install chromium firefox webkit
npm run test:browser
npm run check-links
```

Build before checking generated links. Review the browser results at desktop and narrow widths, with keyboard navigation and visible focus. Confirm table overflow, section links, homepage search across all games and the other official titles, game filters, additional results, resource filtering, themes, each game's separate navigation and search, and the Pages project base path. Read the plain-text guide when changing headings or generation.

Network checks need interpretation. Report missing pages separately from access blocks, timeouts, or rate limits; keep dated results and do not remove a resource just because one request failed. Source verification remains a human research task in addition to automated checks.

Keep changes focused on documentation and its website. Existing game tools can be researched and compared, but custom game tools, editors and simulations are outside this project's scope.

Describe commands actually executed, passed/failed/skipped checks, reasons for skips, and remaining coverage. Do not claim a build, deployment, source verification, or gameplay test passed without observing it.

## Propose a focused change

Keep changes related to one correction or feature. Describe the concrete problem and resulting behavior, cite evidence, identify affected versions, and report validation. Update significant changes in [CHANGELOG.md](CHANGELOG.md); routine corrections do not need a public version bump.

Use specific imperative commit messages. Preserve unrelated work, history, paths, credits, and license notices. Do not force-push or introduce unrelated dependencies. Never commit credentials, private information, commercial game files, or proprietary extracted assets.

Original contributed code follows the MIT scope and original contributed prose/descriptions follow CC BY 4.0 as defined in [LICENSE](LICENSE). Identify third-party material and permission explicitly before including it. A publicly visible repository does not by itself authorize copying its code or assets.
