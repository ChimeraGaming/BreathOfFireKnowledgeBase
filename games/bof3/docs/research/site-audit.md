# [2510] Repository and site audit

Audit date: 2026-12-30 UTC. This audit concerns repository structure, documentation conventions, and the initial website choice. It does not verify gameplay or upstream tool runtime behavior.

## [2511] Baseline and repository identity

The initial local tree contained `.gitattributes` and Git metadata. Its only commit was `cc9d9e3` (`Initial commit`). There was no existing website, README, agent guidance, documentation framework, or code to preserve beyond that baseline.

At the initial audit, the configured origin and accessible public repository were [ChimeraGaming/BoF3-Knowledge-Base](https://github.com/ChimeraGaming/BoF3-Knowledge-Base). The early brief used `BoF3-KnowledgeBase`. The first local build used the then-current `/BoF3-Knowledge-Base/` project path. The later authorized series expansion and repository rename are recorded in section 2516. Neither the old nor new local build establishes a successful Pages deployment.

## [2512] Existing project conventions

The [public portfolio](https://chimeragaming.github.io/) and its source were inspected. At [commit 2448bd5](https://github.com/ChimeraGaming/ChimeraGaming.github.io/commit/2448bd501e610ea609e13914039611adce9b119d), the [configuration](https://github.com/ChimeraGaming/ChimeraGaming.github.io/blob/2448bd501e610ea609e13914039611adce9b119d/mkdocs.yml) uses Material for MkDocs, search, and a dark-first theme toggle. The [stylesheet](https://github.com/ChimeraGaming/ChimeraGaming.github.io/blob/2448bd501e610ea609e13914039611adce9b119d/docs/assets/stylesheets/extra.css) establishes slate backgrounds, burgundy accents, conventional sans-serif prose, and monospaced code. Reuse the restrained palette and readable navigation; the game guide needs its own dense numbered contents.

The [EZ-Flash Guide repository](https://github.com/ChimeraGaming/EZ-Flash_Guide) was inspected through its README, documentation index, tree, recent commits, and the available local overhaul. The remote [README at 02446fd](https://github.com/ChimeraGaming/EZ-Flash_Guide/blob/02446fd0b0f4133510f9d1099d7805b8a5f0125b/README.md) announces a January 2027 refresh. The reviewed remote tree and local checkout had no root `AGENTS.md`. Local unpublished changes were read without modification.

Useful conventions from that overhaul are stable numeric anchors, dense subject tables, task-based entry points, per-version evidence, explicit unknowns, original-author credit, a separate research ledger, a complete text guide, and return/index/previous/next navigation. Its local preview uses MkDocs with generated configuration. These conventions matter more than copying a particular framework or visual component. Private development conversation content is not part of this repository's documentation or evidence.

The remote guide and local overhaul differ. The latter is not assumed to be published, and private local paths are not offered as public sources.

## [2513] Primary presentation reference

The supplied [GameFAQs layout image](https://i.redd.it/ft55zfzw5x341.jpg) was retrieved and inspected. It shows the beginning of A I e x's Ocarina of Time guide: a monospaced title, horizontal rules, boxed author/version/spoiler metadata, and compact contents with dot leaders and section identifiers. It does not establish the design of the entire guide beyond the visible excerpt.

The initial site adapts the compact rules, monospaced identifiers, modest metadata, dense linked index, and separate chapters. It does not embed the reference image or copy the guide's text. A large ASCII title would consume space needed for useful navigation, so the title remains compact. Responsive linked contents and searchable identifiers preserve the reference's organization on narrow screens.

## [2514] Technology comparison

All four options can produce static files suitable for GitHub Pages. GitHub Pages can serve ordinary HTML directly; a backend or paid service is unnecessary. [GitHub Pages overview](https://pages.github.com/)

| Option | Build and maintenance | Search and navigation | Mobile/accessibility/performance | Offline and applications | Assessment |
| --- | --- | --- | --- | --- | --- |
| Plain HTML/CSS/JS with a small Markdown generator | Node plus a locked Markdown parser and schema validator; source stays Markdown/JSON. The project owns the small template/build layer. | Generated numbered indexes, subsection anchors, resource views, and local search data can share the same canonical content. | Full control over compact semantic markup; keyboard, contrast, overflow, and responsive behavior require explicit tests. Static pages need little client code. | Relative static files support downloaded/locally served copies. Reliable installed offline use would require separately tested caching. Future browser tools can be separate pages. | Selected for the initial data-driven, tightly numbered guide. |
| Jekyll | Ruby build with Liquid templates; GitHub Pages supports Jekyll. Windows setup and plugin choices add another toolchain here. | Templates suit chapter navigation. Site search requires an additional index/client implementation or plugin. | Custom theme can be compact and accessible; these qualities depend on theme choices and tests. | Static output and separate application assets are possible. Offline caching remains additional work. | Viable, but provides no decisive advantage for the current source model. |
| MkDocs | Python and Markdown; strongest consistency with existing projects and established documentation features. | Built-in documentation navigation and search reduce custom implementation. Generated JSON-backed pages need a hook or generation step. | A compact theme is possible; strict GameFAQs presentation and mobile tables still need customization and tests. | Static hosting works. Separate apps can be linked or bundled as assets; offline installation is not assumed. | Strong alternative if the custom generator grows beyond a small maintained surface. |
| Astro | Node build, Markdown support, components, and a documented Pages workflow. | Documentation navigation/search require a selected integration or custom implementation. | Static rendering can keep client code low. Accessibility and density remain design/testing responsibilities. | Suitable for isolated interactive components; offline caching requires additional work. | More framework surface than the initial documentation build needs. Reconsider if application integration justifies it. |

Deployment references were checked for [Jekyll](https://jekyllrb.com/docs/github-pages/), [MkDocs](https://www.mkdocs.org/user-guide/deploying-your-docs/), and [Astro](https://docs.astro.build/en/guides/deploy/github/). This is an architectural comparison, not a measured performance benchmark of prototype implementations.

The selected build uses Node.js, Markdown, structured JSON, and local static assets. It needs no runtime browser framework, server database, account, subscription, external font, or game-data download. Markdown remains readable in the repository and produces the website, indexes, search data, and text output. Build and validation complexity should be revisited if maintaining custom functionality becomes more expensive than adopting an established documentation framework.

## [2515] License and delivery boundaries

Original code uses the [MIT license](https://opensource.org/license/mit). Original prose and original descriptions use [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Full terms and scope are stored in the repository's license files. The CC legal code was retrieved from its [canonical plain-text version](https://creativecommons.org/licenses/by/4.0/legalcode.txt). These choices apply only to contributor-owned material, not linked software or Capcom assets.

Initial delivery provides documentation and research indexes. A read-only map viewer, editable game formats, and a faithful Fairy Village application need further source inspection, user-supplied data workflows, and behavioral tests. They are not implied by the presence of an applications chapter.

The current validation report must distinguish build/schema/link/browser checks from physical-device, original-game, upstream-build, and remote-deployment tests. The latter require separate evidence. Network barriers and incomplete research remain explicit in the research ledgers.

## [2516] Series scope and repository update

The project was subsequently expanded to Breath of Fire I, II, III, IV and V: Dragon Quarter, under the name **Breath of Fire Knowledge Base**. The repository rename to [ChimeraGaming/BreathOfFireKnowledgeBase](https://github.com/ChimeraGaming/BreathOfFireKnowledgeBase) was saved and verified, and the local Git origin was updated. The shared site base is now `/BreathOfFireKnowledgeBase/`.

The rename was verified on 2026-12-30 UTC with repository ID `1517554332` preserved. A GET of the former repository URL returned a 301 redirect to the new repository, followed by 200; the current repository page returned 200 directly. The intended III guide path is `/BreathOfFireKnowledgeBase/bof3/`. The earlier 404 checks concerned pre-rename Pages paths and do not establish the deployment status of this new path.

The website root is a five-game index. Only III currently links to a published guide, under `bof3/`. Its canonical documentation and game data were moved to `games/bof3/docs/` and `games/bof3/data/`. Shared site configuration, the five-game registry, schemas, assets, build scripts, tests and workflows remain at the root.

I, II, IV and V: Dragon Quarter have unaudited source coordination READMEs. They do not have researched guide pages, resource catalogs, release data, or completed tools. No unrelated game research was added as part of the reorganization. Future work requires each game's own evidence audit.

Existing III section numbers remain stable inside its namespace. The series index does not turn a III finding, decompilation counter, map format, tool or game mechanic into a claim about the other games. The original audit above remains a historical record of the initial III foundation.
