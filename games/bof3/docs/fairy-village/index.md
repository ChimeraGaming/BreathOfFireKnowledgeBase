# [1800] Fairy Village

Fairy Village is the first planned standalone game-system reconstruction. The current milestone is source and evidence research. Existing code, save parsers, and randomizer tables already expose useful implementation details; no replacement mechanics or simulation are introduced here.

## [1801] Existing implementation

The decompilation exposes `include/game/fairy.h` and `src/overlays/commu/commu00/00/` files named `fairy_village.c`, `fairy_jobs.c`, and `fairy_events.c`. Review those sources alongside the upstream wiki. Exact pinned references and scope are in the [technical audit](../research/technical-audit.md).

The `bof3-save-editor` project parses Faerie Village state. Its loader code describes fairy records, rooms, food/culture, and battle counters. Its parent loader slices a save buffer before calling the village parser. Those nested offsets must not be presented as disc offsets or runtime memory addresses. See the [community audit](../research/community-audit.md) for the inspected paths and support caveats.

The `vast_violence` randomizer's table definitions name Fairy gift/exploration tables in `COMMU00.EMI` and a prize table in `COMMU02.EMI`. This is evidence of existing table research, not an independent verification of every field or algorithm. Licenses and exact input-release claims are retained in the [resource directory](../resources/index.md).

The next source review is documented in [mechanics from source](mechanics.md) and [village state/save layout](state.md). It identifies food, population, research, exploration and copy-shop code paths while preserving the distinction between source interpretation and original-game tests.

## [1802] Mechanics research queue

| Research group | Questions to trace |
| --- | --- |
| Unlock and progression | Entry conditions, flags, battle/time increments, counter wrap and persistence |
| Fairy lifecycle | Generation, names, attributes, population, reproduction, death, random inputs |
| Food and work | Production, consumption, hunting, assignment, proficiency, job formulas |
| Village construction | Land expansion, building costs, placement, completion, room state |
| Shops and exploration | Progression tables, rewards, failed outcomes, events, selection rules |
| Saving | State structures, nested offsets, packing, unknown fields, version differences |
| Presentation | Map/asset links, camera, actors, animation, UI, dialogue and permitted asset import |

Each conclusion needs a function/table locator, a scoped version, an explanation of observed versus inferred behavior, and a reproducible comparison when practical. See the [finding register](../research/index.md#2502). The linked mechanics notes now describe source-defined calculations; their original-game behavior has not been independently reproduced.

## [1818] Technical research

Read the [mechanics trace](mechanics.md), [saved state layout](state.md), and [read-only state inspector](../tools/village-inspector.md) for the source-backed work completed so far.

Source inspection is useful before running experiments, but function names alone do not prove semantics. For each candidate function: identify callers, state fields, constants, random inputs, and save serialization; then compare the predicted result against the same release in a controlled test. Preserve uncertain field names and units as uncertain.

The initial audits did not run the original game, load a user save, or rebuild the decompilation. The [limitations chapter](../limitations/index.md) records these missing tests.

## [1819] Existing implementations

Use the resource directory to compare the decompilation, technical wiki, save editor, randomizer, map tooling, and player guides. Code availability and reuse permission are different questions. Do not copy code from a repository without a verified applicable license.

## [1820] Standalone reconstruction

The ordered gates are research, local asset/map inspection, read-only viewing, validated editing, verified simulation, a browser application, and an accuracy audit. Each gate requires evidence from the earlier stage. The [applications chapter](../applications/index.md) states what is currently implemented locally and what remains dependent on original files and validation.

Additional subsection IDs in `1803` through `1817` remain available for documented mechanics. The stable IDs above are retained as the chapter expands.
