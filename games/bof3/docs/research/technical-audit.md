# [32520] Technical Projects

Source references checked on 2026-12-30 UTC. These notes compare existing projects, their input requirements, reported matching progress and licenses. Their published capabilities are kept separate from original-game tests.

## [32521] Source records

The supplied `raulcorreia7/bof3` URL returned HTTP 404 from both GitHub and its repository API. That response cannot establish whether the name is removed, private or never existed. The accessible matching project is [bof3-decomp](https://github.com/raulcorreia7/bof3-decomp). The supplied status and wiki sites returned 200; their source repositories were also inspected. The remaining supplied technical repository URLs were accessible. GitHub resolves the lowercase `kerokline/breathoffire3recomp` spelling to [kerokline/BreathOfFire3Recomp](https://github.com/kerokline/BreathOfFire3Recomp).

The resource JSON is the directory's authoritative metadata. Its evidence URLs identify inspected revisions. The candidate ledger retains negative and uncertain checks without treating a 404 or an API rate limit as proof a project does not exist. Later GitHub API calls hit a public rate limit; direct repository pages, raw text and `git ls-remote` still allowed the additional Player and mod-source repositories to be inspected.

## [32522] What 428/428 measures

The [decompilation README at b88c9bb](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/README.md) describes C89 reconstruction for the US PlayStation `SLUS-00422` release. Its unit of the 428/428 claim is a **code image**: the executable and separately loaded overlay images. It is not a count of every game asset, every function, every regional executable or PSP support. The [build guide](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/docs/build.md) describes historical GCC 2.7.2 PSX plus `maspsx` under CMake/Ninja for the matching build, with a separate modern-compiler native mode.

The [status report at d4cac18](https://github.com/raulcorreia7/bof3-status/blob/d4cac18baa81a57eac9bf91a43b537dc6e0f3b27/data/report.json) contains 428 image records. Its own provenance is dated 2026-12-12 at abbreviated commit `793ed8fbd0`. A later status-site commit does not make the embedded report a new retail comparison.

| Checked report measure | Value | Scope |
| --- | ---: | --- |
| Image records | 428 | Report image list, including records with zero source units |
| Source units | 1,913 | All categories in the JSON |
| Functions | 12,998 | All-category measures |
| Matched code bytes | 3,123,940 | All-category measures |
| Game-category units | 1,174 | Units whose progress categories include `game` |
| Game-category functions | 12,256 | Sum of those units' function measures |
| Game-category matched code bytes | 2,992,924 | Sum of those units' code measures |

The [status rules](https://github.com/raulcorreia7/bof3-status/blob/d4cac18baa81a57eac9bf91a43b537dc6e0f3b27/docs/site.md) require an exact 100 percent function match and exclude SDK units and handwritten assembly from the game-code totals. All-category and game-category numbers must not be substituted for each other. These figures were parsed and summed from the published JSON; the build was not independently reproduced.

## [32523] Existing implementations and their boundaries

| Project | Implementation inspected | Input scope | Important boundary |
| --- | --- | --- | --- |
| [Classic](https://github.com/raulcorreia7/bof3-classic/blob/330a9b4ae3637578f4ee8b27993a0796e2ef7bab/README.md) | C++23 host around matching C | US PlayStation | Original presentation/rules are its stated aim; no mod loader or scripting |
| [Enhanced](https://github.com/raulcorreia7/bof3-enhanced/blob/70639409766d2db9ed80b712303a352bc7beb67d/README.md) | C++23 host around the decompilation | US PlayStation | Optional rendering, rules and mod behavior extend the console baseline |
| [OpenBOF](https://github.com/raulcorreia7/openbof3/blob/15664afc7cc37a51c0f7fbcb7074cb3864d28de4/README.md) | Native C++23 engine and SDK refactor | US PlayStation campaign | Uncapped native structures and optional `vanilla_caps`; separate from binary matching |
| [bof3x](https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/README.md) | Replacement executable for the 2001 Chinese x86 PC conversion | PC, PlayStation or PSP importer paths documented | Different executable lineage; current README supports more inputs/platforms than older status notes |
| [kerokline Recompiled](https://github.com/kerokline/BreathOfFire3Recomp/blob/9cce20e0244e879300b1dc1837c0ab1b0772a91b/README.md) | Ahead-of-time MIPS-to-C recompilation | Japan `SLPS-00990` | Pre-alpha; remaining interior overlay entry coverage uses fallback paths |
| [rages4calm Recomp](https://github.com/rages4calm/BreathOfFire3PSXRecomp/blob/9d28c73cd2fb220e11078a1e4022d49dee2599db/README.md) | psxrecomp-based runtime | USA, Japan, France, Germany | No reported human full playthrough; automated ending route uses shortcuts |
| [masentow port](https://github.com/masentow/bof3-decomp-port/blob/64b1ef0da01ad3a2fdcf5f60a1ee9db5d7e66406/README.md) | Matching C with PsyZ/SDL3 in a 32-bit x86 host | US PlayStation | Early title/first-field coverage, no finished save/load implementation |
| [loopyd reconstruction](https://github.com/loopyd/bof3-decompilation/blob/cbb5611f2f95a3c7535cbe24763b7530f89e2704/README.md) | Separate C89 reconstruction and analysis harness | US v1.1, according to README | No independently verified matching percentage or confirmed root license |

The [rages build script](https://github.com/rages4calm/BreathOfFire3PSXRecomp/blob/9d28c73cd2fb220e11078a1e4022d49dee2599db/tools/build.py) selects separate Japanese, French and German configurations in addition to USA. The README's British-disc exclusion remains explicit. The [masentow architecture](https://github.com/masentow/bof3-decomp-port/blob/64b1ef0da01ad3a2fdcf5f60a1ee9db5d7e66406/docs/architecture.md) describes Meson layers and fixed-address data mappings; the [status checklist](https://github.com/masentow/bof3-decomp-port/blob/64b1ef0da01ad3a2fdcf5f60a1ee9db5d7e66406/docs/status.md) limits the tested scene scope. These restrictions belong to those implementations, not to every possible native port.

Disassembly produces readable instructions. Decompilation reconstructs higher-level source. Binary matching checks that a particular toolchain reproduces particular bytes. Static recompilation translates machine code before execution; dynamic recompilation translates during execution. A source port compiles recovered or original source for a new host. An engine reimplementation reconstructs behavior behind a new engine. Emulation models the original machine. A project may combine these techniques, so its actual source and runtime matter more than its repository name.

## [32524] Maps: inspect existing tools first

The [US map guide](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/guides/maps.md) identifies area archives and separate terrain, cell-grid, actor, encounter and program blocks. This is evidence for investigating the game's own representation; an RPG Maker or Pokemon layout must not be assumed.

[BOF3 Tools editor documentation](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/docs/editor.md) already describes 2D maps, a 3D area view, camera selection, terrain heights, cell-code and battle-grid painting, descriptor fields, actor placement, encounter tables, glTF import/export and undo/redo. [Area edit source](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/gui/bof3-studio/src/view/area/edit.rs) is present. This knowledge base should document and compare that implementation before building overlapping editing functionality.

Upstream reports export validation and retail round trips. Its limitations include actor markers rather than decoded field sprites in this view, encounter zones that remain read-only because their executable is not rebuilt, and unresolved exit targets. These are tool or documentation limitations. They do not establish that adding maps or moving every kind of event is impossible.

The [encounter and escape reference](../combat/encounters-and-escape.md) separately traces the game's movement counters, formation placement, filtering and matching/native escape reads. That source coverage does not remove the editor's executable-writing limitation.

The [standalone Studio README](https://github.com/raulcorreia7/bof3-studio/blob/515f5bff4f31bcda04938ce767831df8ede1a0fe/README.md) pins Tools dependencies, while the Tools workspace also includes its own Studio copy. Do not call the standalone repository abandoned or superseded solely because of that integration. Record which build and pinned revisions a comparison uses.

## [32525] Fairy Village: recovered source exists

The [matching header](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/fairy.h) defines Fairy Village records, job and room types, queue records and related table declarations. It also marks unknown stat-role semantics and an unverified runtime mapping. Matching bytes do not automatically settle every field's meaning.

The primary implementation entry points are in [fairy_village.c](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_village.c) and [fairy_jobs.c](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c). Named routines cover initialization, food updates, upkeep, joining/leaving, rooms, exploration, copying and job setup. The inspected food/upkeep code reads battle counters and saved timer fields. It supports researching battle-driven progression; it does not justify replacing the original logic with an elapsed-seconds simulator.

[OpenBOF's simulation source](https://github.com/raulcorreia7/openbof3/blob/15664afc7cc37a51c0f7fbcb7074cb3864d28de4/games/bof3/systems/field/fairy_village_sim.cpp) is an existing implementation to compare, with its own native-engine boundaries and license. Its behavior has not been independently checked against the original game here. Further documentation should connect saved fields and random draws to their source functions, record differences between existing implementations, and identify any questions that need original-game evidence.

## [32526] Build and coverage dimensions

These are inspected implementation requirements, not locally tested build recipes. The original PlayStation code is MIPS R3000A machine code; the Chinese PC executable is x86. Input-disc support and the machine that runs a port are different fields.

| Project | Language and build evidence | Dependencies and required inputs | Matching/coverage boundary |
| --- | --- | --- | --- |
| bof3-decomp | C89; CMake 3.24+, Ninja, GCC 2.7.2 PSX and maspsx; modern compiler for native mode | Linux x86-64/WSL2, Python 3.12+, uv and host C compiler; own USA CUE plus both BIN tracks | 428 image result is upstream retail byte comparison; this audit did not execute it |
| Classic | C++23 host and matching C; CMake 3.28+, Ninja | Python 3.12+ with PyYAML, platform compiler; own USA disc | Host fidelity is a separate claim from the inherited PS1 matching baseline |
| Enhanced | C++23 host and matching C; CMake 3.28+, Ninja | Python/PyYAML; SDL3 headers on Linux; own USA disc | Widescreen, smoothing, scripts and optional rule changes require their own tests |
| OpenBOF | C++23 engine, C/C++ SDK; CMake 3.28+, Ninja | Python 3.11+/PyYAML, platform and rendering libraries listed upstream; campaign needs USA disc, SDK can build without it | Engine refactor; no independent matching percentage or full behavior comparison established here |
| bof3x | C++20 in checked CMakeLists; CMake 3.25+, Ninja | LLVM/MinGW Windows presets and other platform presets; Python 3.11+ importer, SDL3; own supported PC/disc inputs | README reports full game-function replacement; no independently measured function/overlay coverage here |
| kerokline Recompiled | Generated C plus psxrecomp runtime; CMake/Ninja and pinned submodules | Native compiler, SDL3/SDL2 backend, Python with tomllib; own Japanese disc, optional USA text source | 405 unique overlay code sections/ten RAM bands are upstream's documented extraction scope; interior dispatch coverage remains incomplete |
| rages4calm Recomp | psxrecomp generation driven by Python and CMake; C/C++ runtime | Python 3.11+, toolkit compiler; launcher packaging also needs .NET 8; own supported regional disc | Region-specific manifests exist; automated route coverage is not an independently verified full human playthrough |
| masentow port | C game source with C++ host; Meson 1.3+, Ninja; CMake for SDL3 | 32-bit x86 toolchain, Python 3.11+, uv, PsyZ/SDL3, toml++, minicoro; own USA disc and built decomp ELFs | Early title/first-field tests; wider scene, memory-card and numerical fidelity remain open |
| loopyd reconstruction | C89, MIPS analysis, Rust/Python tooling; just/uv, CMake/Meson/Ninja components | Linux x86-64; own USA disc; emulator missions separately require a user's BIOS | Ongoing reconstruction; no verified image/function percentage recorded by this audit |

Sources: [decomp build guide](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/docs/build.md), [Classic README](https://github.com/raulcorreia7/bof3-classic/blob/330a9b4ae3637578f4ee8b27993a0796e2ef7bab/README.md), [Enhanced README](https://github.com/raulcorreia7/bof3-enhanced/blob/70639409766d2db9ed80b712303a352bc7beb67d/README.md), [OpenBOF README](https://github.com/raulcorreia7/openbof3/blob/15664afc7cc37a51c0f7fbcb7074cb3864d28de4/README.md), [bof3x build configuration](https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/CMakeLists.txt), [bof3x installation guide](https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/docs/install_process.md), [kerokline recomp README](https://github.com/kerokline/BreathOfFire3Recomp/blob/9cce20e0244e879300b1dc1837c0ab1b0772a91b/README.md), [rages build script](https://github.com/rages4calm/BreathOfFire3PSXRecomp/blob/9d28c73cd2fb220e11078a1e4022d49dee2599db/tools/build.py), [masentow build guide](https://github.com/masentow/bof3-decomp-port/blob/64b1ef0da01ad3a2fdcf5f60a1ee9db5d7e66406/docs/building.md), and [loopyd README](https://github.com/loopyd/bof3-decompilation/blob/cbb5611f2f95a3c7535cbe24763b7530f89e2704/README.md).

The checked masentow build guide still links the unavailable `raulcorreia7/bof3` workspace and assumes its old sibling `decomp/` layout. It documents `BOF3_DECOMP_DIR` as an override, but compatibility with the current split repository has not been tested. The bof3x installation guide also retains i686-only compiler wording while its checked CMakeLists contains both 32-bit and 64-bit modes. Those are documentation mismatches to investigate, not reasons to republish a command as tested.

Issue lists were inspected as a further status check: [bof3x issues](https://github.com/kerokline/BreathOfFire3PCPort/issues) included a crash report and a randomizer request; [rages issues](https://github.com/rages4calm/BreathOfFire3PSXRecomp/issues) included a gamepad request. Issue presence/absence does not establish complete compatibility, and current issues should be consulted before installing.

## [32527] Licenses, dates and remaining verification

No third-party code was copied into this project during the audit. Source links and original summaries do not relicense the linked projects. `bof3-decomp` has CC0-1.0 contributor terms with explicit third-party boundaries. Most sibling projects use the custom `LicenseRef-MITNC-1.0`, which is not ordinary MIT. The checked Tools and Downloads READMEs label their projects CC0 while their pinned root LICENSE files contain MITNC. Directory records disclose that conflict. The standalone Studio root license is CC0. The kerokline and rages source licenses are PolyForm Noncommercial 1.0.0. The masentow README says its own license is unchosen. No root license was confirmed for loopyd.

Upstream disputes about loopyd provenance are assertions by the parties, not adjudicated findings of this audit. [The closed removal pull request](https://github.com/loopyd/bof3-decompilation/pull/2) contains both parties' positions. No code should be imported without a separate rights review. Similarly, a discovered mod catalog lists opening-video downloads; media rights were not established and no media was downloaded. That catalog remains in the candidate ledger rather than the confirmed resource feed.

Recent repository activity is not proof every feature works. Where a last meaningful update could not be established beyond a push timestamp, the resource field remains null. Release pages were inspected for download availability, without executing downloads. Still needed: clean builds, region-specific importer acceptance tests, complete playthrough evidence, source-level Fairy Village fixtures, original map validation and reproducible compatibility checks on user-supplied game data.
