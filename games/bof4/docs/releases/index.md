# [40300] Game Versions

[How the Game Was Made](making-of.md) tells what the staff planned, changed and left out.

[Differences between the versions](differences.md) compares Japan and the West, PlayStation and PC.

[The novel, the comic, books and music](books-and-music.md) has a page of its own. [Official release history](history.md) distinguishes Japanese original dates from the GOG and Steam edition launches.

PlayStation and Windows releases need separate records. A shared game title or save filename does not establish identical executables, assets or patch compatibility.

## [40301] Inspected release families

| Release | Identifier | Language in inspected source | Date |
| --- | --- | --- | --- |
| Japanese PS1 | SLPS-02728 | Japanese | April 27, 2000 |
| North American PS1 | SLUS-01324 | English | Exact date unresolved |
| European PS1 | SLES-03552 | English | Exact date unresolved |
| Original Windows | Edition not established | Not established | Regional date unresolved |
| GOG Windows edition | GOG product | English, Japanese | April 24, 2025 |
| Steam Windows edition | App 4249150 | English, Japanese | April 1, 2026 |

PS1 serial and language information comes from [PSX Data Center's Japanese](https://psxdatacenter.com/games/J/B/SLPS-02728.html), [US](https://www.psxdatacenter.com/games/U/B/SLUS-01324.html) and [PAL](https://psxdatacenter.com/games/P/B/SLES-03552.html) entries, compared with [Odjn Ryu's Dragnier release catalog](https://www.dragnier.net/breath-of-fire-iv/breath-of-fire-iv-release-info/). These are documentary catalog checks, not executable identification.

## [40302] Date and region disagreements

The inspected US catalogs disagree: PSX Data Center gives November 30, 2000 and Dragnier gives November 29. For Europe they give March 8, 2001 and August 2001 respectively. The structured records retain null dates for those unresolved releases. A market's packaging language also does not prove a translated executable: Dragnier lists English for its French and German packages.

GOG's historical product date is May 30, 2003. Its edition 1.0 changelog instead gives April 24, 2025. Neither date establishes every original PC region's release date. See the [official GOG listing](https://www.gog.com/en/game/breath_of_fire_iv).

## [40303] Current Windows editions

GOG supplies a DRM-free Windows edition with offline installation; the inspected changelog reaches hotfix 7 on April 13, 2026. The [Steam listing](https://store.steampowered.com/app/4249150/Breath_of_Fire_IV/) identifies Enigma Protector DRM. Both listings identify Capcom and GOG, but their executable identity and interchangeability have not been checked.

Version-specific patches and editors should name the storefront and executable revision. Tony Hedstrom maintains [separate PC editor packages](../tools/index.md#42203); their version numbers cannot be compared as one sequence.

## [40304] Technical boundaries

The [US PS1 technical notes](../technical/index.md) concern SLUS_013.24 and overlays loaded from its disc. Both inspected community [recompilations](../native-ports/index.md) require the US PS1 game. Their declared input support excludes Japanese/PAL discs and the official Windows releases.

The [release ledger](../../data/releases/releases.json) keeps unknown hashes, revisions and compatibility fields explicit. No offsets in this guide are assigned to another edition without a source.

## [40305] Release records

<!-- releases -->

[Return to the master index](../master-index.md)
