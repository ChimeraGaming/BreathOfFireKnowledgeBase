# [32530] Community and Release Sources

Verified on 2026-12-30 UTC. This is an initial survey. It establishes useful sources, existing implementations and unresolved questions; it is not a complete player database or a claim that every historical resource has been recovered.

## [32531] Original discussions

The original Reddit posts and relevant visible comments were reviewed. Further replies and linked projects remain useful leads.

| Short-link identifier | Canonical discussion | Author | What it establishes |
| --- | --- | --- | --- |
| `QH9aBJZiTA` | [Decompilation and port discussion](https://www.reddit.com/r/breathoffire/comments/1ys4qgc/praise_for_the_people_who_decompiled_bof3_ai/) | u/Scroutines | Links raulcorreia7's decompilation and engines, kerokline's PC port, and loopyd's separate work. Relevant replies describe bounded playthroughs and ongoing fixes. The discussion does not independently prove complete port fidelity. |
| `3AP4p4C7ti` | [Custom dungeon preview](https://www.reddit.com/r/breathoffire/comments/1xbwzky/the_question_has_been_asked_for_years_can_we_make/) | u/Ok_Potential359 | Reports an experiment combining existing area assets, new placements and multiple floors. The author also reports unpredictable freezes and uncertain scene scripting. No general editor or reproducible source release was linked in the inspected text. |

The first discussion also mentions projects for Breath of Fire IV and Dragon Quarter. Those are discovery leads for related games, not BoF III dependencies. The second links an Everything is Buff community Discord; no Discord content was accessed or adopted as evidence.

## [32532] Player references and Fairy Village

[RRPG's Japanese guide](https://rrpg.jp/breath_of_fire_3/) provides a usable player-facing starting point with separate walkthrough, equipment, skills, genes, masters, fishing and village indexes. Its [village page](https://rrpg.jp/breath_of_fire_3/community.html) describes development beginning in the adult portion, progress tied to battles, food management, four colored attributes, up to 20 active fairies and eight rooms with up to three assignments each. These are attributed guide statements for Japanese terminology, not independently measured formulas or proof of regional equivalence. Its [jobs page](https://rrpg.jp/breath_of_fire_3/work.html) separates the available businesses and reward systems.

Direct GameFAQs and Neoseeker requests for the village guides remained blocked. The header, Inn, Fortune, Casino and credits were inspected in a [readable preservation](https://www.scribd.com/document/793648536/BoF-III-Faerie-Vil-Guide) of the guide listed under Thundercleese and bylined Incossee. It credits Jim Irwin for input/corrections; Likander is the uploader. The [casino](../fairy-village/casino.md) and [fortune references](../fairy-village/fortune-and-records.md) compare selected claims with pinned USA source. Full-guide verification, Solar_God's guide and VegasDave's newer guide remain open.

Existing code provides stronger starting points for technical work:

| Existing work | Inspected scope | Research value and boundary |
| --- | --- | --- |
| [glitch-in-the-herring's village loader](https://github.com/glitch-in-the-herring/bof3-save-editor/blob/7c93fd3ef7328eae119594aaf1ed20e81a177e85/src/utils/loaders/loadFaerieVillage.ts) | Source parser reads 60 fairy entries, eight room entries, food, culture, job/room counters and construction fields. | A save-layout research lead. The [caller](https://github.com/glitch-in-the-herring/bof3-save-editor/blob/7c93fd3ef7328eae119594aaf1ed20e81a177e85/src/utils/load.ts) first slices a parent buffer, so loader offsets are relative to that slice, not game RAM addresses. No save was tested. |
| [abyssonym's version 1.1 table list](https://github.com/abyssonym/vast_violence/blob/f3f56e9775dff3110e74189f4f341cb69b1d27be/tables/tables_list_1.1.txt) | Fairy gift and exploration tables refer to `BIN/ETC/COMMU00.EMI`; prize data refers to `BIN/ETC/COMMU02.EMI`. | Locates existing reverse-engineering work and archive tables. Table declarations were read; original game bytes and runtime behavior were not checked. |
| [abyssonym's fairy structure declaration](https://github.com/abyssonym/vast_violence/blob/f3f56e9775dff3110e74189f4f341cb69b1d27be/tables/struct_fairy.txt) | Declares a five-byte name and four statistics. | Describes that tool's input record, not the complete live-village state or an expansion limit. |

The [save editor's memory-card checks](https://github.com/glitch-in-the-herring/bof3-save-editor/blob/7c93fd3ef7328eae119594aaf1ed20e81a177e85/src/utils/memcard.ts) recognize US and English PAL identifiers; Japanese handling is commented out. This source observation does not certify every revision or malformed-file safety. No license declaration was found in its inspected root, so source reuse requires permission review.

The randomizer's latest inspected commit and release are from 2021-04-28. Its [README](https://github.com/abyssonym/vast_violence/blob/f3f56e9775dff3110e74189f4f341cb69b1d27be/README) lists two input MD5s and credits secondadvent's earlier research. It is useful historical work. Its maintenance status must not be inferred from a later third-party comment about the author, and no open-source license was established.

## [32533] Maps and assets

ChimeraGaming already has substantial relevant work in [PixelNavigator's map pipeline](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Documentation/Development/BreathOfFireMaps.md). The guide connects USA v1.1 area resources to Python extraction/export and Java camera-dependent rendering, with a separate collision view. The [extractor](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Extract-Bof3-Maps.py) confirms a version-specific geometry/texture workflow. These existing findings belong in the map documentation and tool comparison. Historical RAM captures and height observations are absent from the source checkout, so not every prior comparison can be reproduced from a fresh clone. Original project material is GPL-3.0-only; game assets retain separate rights. Nothing was copied into this repository.

[VGMaps](https://vgmaps.com/Atlas/PSX/index.htm#BreathOfFireIII) offers rendered navigation maps credited to GoldFly Pudding. They are useful visual references, not substitutes for original map structures. The separate [sprite catalog](https://www.spriters-resource.com/playstation/breathoffire3/) and [texture catalog](https://textures.spriters-resource.com/playstation/breathoffire3/) were inspected as asset-identification references. A game-specific Models Resource candidate was inaccessible. No sprite sheets, textures, game audio or map images were downloaded.

## [32534] Release identity and date disputes

The release ledger keeps the same fields for every row and leaves unknown technical details null. A serial identifies a product family; it does not establish that executable revisions, addresses, saves, patches or port inputs are interchangeable.

| Subject | Evidence and treatment |
| --- | --- |
| Japanese original | RRPG and BOFWorld give 1997-09-11. The PSX Data Center record gives 9 November 1997. The disagreement remains recorded. |
| US original | [PSX Data Center](https://www.psxdatacenter.com/games/U/B/SLUS-00422.html) gives 1998-04-30, while [BOFWorld](https://www.bofworld.com/sorties-breath-of-fire-iii) gives 1998-05-18. The exact release date remains null. |
| PAL localizations | Separate English, French and German serials have individual records. Exact market-specific dates are unresolved; a shared PAL label does not imply one localization or binary. |
| Japanese budget PS1 package | [RCGS's university catalog](https://collection.rcgs.jp/page/PACKAGE0004231) documents SLPM-86720 and 2000-12-21, corroborated by the separate PSX Data Center record. No binary equivalence is claimed. |
| PSP Japan | [Contemporary GAME Watch reporting](https://game.watch.impress.co.jp/docs/20050629/capcom.htm) announced 2005-08-25, corroborated by BOFWorld. |
| PSP Europe | Sources give 2006-02-03 or 2006-02-10. Exact date remains null until market-specific primary evidence is recovered. |
| PSP budget and digital editions | BOFWorld separates CapKore, Essentials and regional digital dates. Binary revision, serial variants and current storefront availability remain unverified. |
| North American PSP digital release | [Capcom's publisher announcement](https://news.capcomusa.com/capkel/blog/2016/02/09/breath-of-fire-iii-psp-out-now-on-na-psn) confirms 2016-02-09. This is a PSP release, not proof of a PSOne Classics release. |
| Chinese Windows conversion research lead | [kerokline's pinned README](https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/README.md) identifies a 2001 PC conversion as its target. A port input target is not sufficient proof of an official retail edition, so no Windows release row is published. Exact editions, publisher attribution and dates require original-publisher/catalog verification. An executable timestamp is not a release date. |

[PPSSPP's inspected compatibility source](https://github.com/hrydgard/ppsspp/blob/0dfe44b313d0b2c54d5ec82a7502b4b6492f6910/assets/compat.ini#L1409) groups ULES00193, ULJM05029, ULJM05224 and NPJH50214 under the game. This corroborates game identifiers; it does not by itself map every identifier to a retail package, establish revision equivalence or demonstrate game compatibility in this session.

## [32535] Patches, translations and historical tools

[SadNES cITy's project page](https://www.sadnescity.it/traduzioni/bof3/bof3.php) describes text and graphic extraction/reinsertion and PSX/PSP work. The inspected [version 1.0 PSX readme](https://www.sadnescity.it/traduzioni/bof3/doc/Leggimi_BOF3.pdf) names SLES-01304 and SLUS-00422. Its custom patch conditions must not be replaced with this repository's licenses. No patch was downloaded or applied.

The [Definitive Edition author discussion](https://www.reddit.com/r/breathoffire/comments/1xrzhok/breath_of_fire_3_definitive_edition_is_live/) was readable, including version requirements, changes and historical bug-fix comments. Its patch destination was blocked. It is an attributed mod report, not a verified current patch build or a source for original-game mechanics.

[Almagest's spell-name release notes](https://almagest712.blogspot.com/2016/12/psx-breath-of-fire-iii-spell-name.html) explicitly restrict support to the North American PS1 release and report emulator-only testing. [P-SPatchator's announcement](https://pspatchator.blogspot.com/2009/03/patch-release-breath-of-fire-3.html) is a historical PSP save-tool lead with an old download service and untested dependencies. Its visible post heading is 2011-10-18 despite the 2009 URL path.

The NGPlus read-only editor index led to an old GoSu1 GameFAQs modding-tool thread. Search-indexed excerpts mention character/enemy/AI editing, but the full thread and downloads could not be reviewed. A credit to XtraT on the index is not adopted as proof that XtraT authored that tool. Record these as leads, not completed editor functionality.

## [32536] Historical and platform references

[shmuplations' translated 1997 developer interviews](https://shmuplations.com/breathoffireiii/) supply historical design and platform-transition context. They should not be interpreted as proof of final engine limits. [psx-spx](https://psx-spx.consoledev.net/) supplies hardware references but explicitly discloses unresolved republication and non-clean-room provenance; link to it and do not copy or relicense its text. [PPSSPP's documentation](https://www.ppsspp.org/docs/) supplies PSP debugging and hardware starting points without establishing BoF III-specific offsets.

## [32537] Coverage and remaining work

| Research area | Result of this session | Next verification |
| --- | --- | --- |
| GitHub | Source, history/release metadata, licenses and version checks inspected for the randomizer, save editor and PixelNavigator. | Reproduce selected table/save reads with matching local inputs. |
| GitLab | Indexed libretro metadata found; direct page retrieval failed. | Recover exact commit content before depending on it. |
| GameFAQs and mirrors | Authors and guide identities found in search; direct requests blocked. | Read originals when accessible and compare version-specific claims. |
| TCRF and Data Crystal | Direct access blocked; no game findings adopted. | Confirm exact page titles and inspect history/content. |
| Internet Archive | Metadata request failed; no game or guide downloads retrieved. | Recover original publisher histories and old tool pages through dated snapshots. |
| Sprites, textures, maps | Individual catalogs inspected. | Trace per-asset author/version and original source paths where relevant. |
| Fan-maintained sites | RRPG and BOFWorld readable; Fandom candidate unavailable. | Cross-check gameplay rules against code and test captures. |
| Patches and translations | Original announcements/readmes identified; binaries untested. | Validate input hashes, patch versions, licensing and output on local user-supplied files. |
| Fairy Village | Save parser and archive/table leads documented. | Trace source formulas, RNG, progression and flags, then establish controlled runtime comparisons. |
| Map editor | Existing viewer/extraction work and custom-area experiments identified. | Compare their actual format coverage, version requirements and reported results. |

Access failures are observations, not proof that a project does not exist or has been discontinued. The internal candidate ledger retains the attempted URLs, dates, HTTP codes where measured, and reasons for follow-up. No game runtime, save editing, patch application, extraction or physical-device test was performed for this research audit.
