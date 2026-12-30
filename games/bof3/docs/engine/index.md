# [30800] Game Engine

The USA PlayStation game keeps executable services resident and loads additional code and data from EMI archives. This chapter traces that organization through Raul Correia and contributors' reconstructed source at `b88c9bb`, checked on 2026-12-30. Function names are the reconstruction's names. The knowledge base has not run the original executable or independently reproduced this loading behavior.

## [30801] Contents

- [30802 Resident code and overlays](#30802)
- [30803 Fixed RAM destinations](#30803)
- [30804 Archive loading](#30804)
- [30805 Area entry](#30805)
- [30806 Frame service and scheduling](#30806)
- [30807 Separate executable loading](#30807)
- [30808 Port boundaries and open questions](#30808)

## [30802] Resident code and overlays

An overlay is a code image loaded into an assigned RAM location when needed. The source's [link configuration](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/link.toml) declares two resident owners visible to scene overlays:

| Image | Declared load address | Role described by the configuration |
| --- | --- | --- |
| `exe/slus_004_22` | `0x80096800` | Main executable services; remains resident |
| `emi/etc/game/00` | `0x80195800` | `GAME.EMI` payload 0; shared game code and record tables |

The same configuration places shared item/ability record tables at `0x801C8964`, below scene overlays loaded at `0x801D0C00`. This permits scene code and executable item lookup to reference their resident owner. The [GAME payload split](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/emi/etc/game/00/splat.yaml) independently records its `0x80195800` base. Do not assign every ETC payload the same address: use the particular payload's directory and target configuration.

The directory's cached first word and an overlay's module ID help the loader recognize loaded content. They are not an executable hash or a complete version identifier. An EMI entry can carry code or ordinary data; the archive itself is a container. [EMI fields and entry types](../file-formats/emi.md). The [428-code-image count](../decompilation/index.md#30501) covers a declared matching scope, rather than 428 simultaneously resident modules.

## [30803] Fixed RAM destinations

These are selected bases named by the pinned [memory header](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/mem.h). They are USA runtime destinations, not file offsets. A base does not establish a region's complete length or prove that every listed allocation is active simultaneously.

| Guest address | Named use | Related documentation |
| --- | --- | --- |
| `0x80010000` | Loaded text offset table | Text and UI research |
| `0x80020000` | Double-buffered graphics packet arena | [ABI-dependent packet limits](../technical/platforms.md#30608) |
| `0x80032000` | Packed area nibble grid | [Distinct map grids](../maps/representation.md) |
| `0x80033800` | Master palette arena | Palette/rendering research |
| `0x80037800` | Working palette copy | Palette/rendering research |
| `0x8003B800` | Party sprite directory | Sprite/rendering research |
| `0x800C1A00` | Resident save image | [Save-data chapter scope](../master-index.md#31900) |
| `0x800D3800` | Area script table | [Map scripts and actors](../maps/representation.md) |
| `0x800E3800` | Area scene/actor records | [Map scripts and actors](../maps/representation.md) |
| `0x800E4000` | Encounter data | Encounter record research |
| `0x800E4800` | Area work arena; EMI stream bootstrap base | [Archive loading](#30804) |
| `0x800F5000` | Area overlay code | Versioned overlay research |
| `0x80104000` | Map bundle | [Map representation](../maps/representation.md) |

Original RAM and separate GPU/SPU memory must remain distinct. A native host may translate these guest addresses into different allocations. [Platform and memory conventions](../technical/platforms.md).

## [30804] Archive loading

The inspected [EMI loader](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/emi/loader/emi.c) exposes this control flow:

| Function | Source-observed operation |
| --- | --- |
| `EMI_ArchiveLoad` | Selects a logical archive slot, resolves its disc LBA, resets stream state and installs CD callbacks |
| `EMI_ReadToc` | Checks the eight-byte tag and derives entry sector starts cumulatively from rounded payload sizes |
| `EMI_NextEntry` | Handles slot 0 as the archive header; copies a payload row's size, load argument, cached word and type into active loader state |
| `EMI_LoadToRam` / `EMI_SectorCopy` | Copies an uncompressed entry in sector-sized chunks to its current RAM destination |
| `EMI_LoadCompressed` | Queues a destination in the streaming ring for deferred decompression |
| `EMI_LoadToVRAM` | Interprets a packed graphics upload descriptor rather than a CPU pointer |
| `EMI_Update` | Services the active archive stream or the alternate stream mode |
| `EMI_IsReady` | Tests whether stream state equals `3` |

The cumulative conversion uses `0x800`-byte sectors: each payload contributes `(size + 0x7FF) >> 11` sectors. A slot-table LBA, a container-relative payload byte offset and an eventual RAM destination are three different quantities. The [archive inspection references](../tools/archive-inspector.md) connect this source-defined behavior with existing upstream tools; the knowledge base does not implement a loader.

The source also contains portable hooks and guards. A `PORT(...)` check or host hook must not be reported as a demonstrated original-executable safety check. The [format chapter](../file-formats/emi.md) separates structural checks from the documented USA corpus profile.

## [30805] Area entry

In [game_area_change.c](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_area_change.c), `Game_RequestAreaChange` stores the destination area, position and facing, selects entry-related state and marks an area-change request.

`Game_EnterArea` clears actors and retains the previous area/position. When the area differs and the active request is an area change, it calls `EMI_ArchiveLoad(area_id + EMI_SLOT_AREA)` and repeatedly yields with `SYS_ThreadWait(1)` until `EMI_IsReady` succeeds. It then reads that area's `AreaLoad` record, resets palette state, spawns the party, queries the entry cell, and initializes the map renderer. Later steps select a color matrix/camera bias, run setup data and an optional callback, update scenario state, and configure the entry walk.

This sequence establishes a source relationship between area selection, archive loading, renderer initialization and setup code. It does not decode every entrance, event operand, collision condition or exit destination. The separate [Game_CallArea](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_call_area.c) scans an area-hook table before invoking a matching handler; this path is another reason a geometry bundle alone cannot describe complete map behavior. [Map representation and unresolved relationships](../maps/representation.md).

[Area changes and camp returns](../maps/transitions.md) detail the same-area archive gate, entry bit `0x80`, world-map camp routing and return triggers.

## [30806] Frame service and scheduling

The recovered [`SYS_Main`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/sys/boot/boot.c) initializes runtime state, runs the separate logo path, registers the frontend, and enters a permanent loop. That loop calls `VSync(2)`, submits graphics and palette work, samples input, updates voice status, switches graphics buffers, runs scheduled game work, calls `EMI_Update`, waits for drawing, links ordering tables, and advances the frame counter.

The call order is source evidence. It does not establish a universal frame rate or identical PAL/PSP timing. Fairy Village progression depends on its own callers and counters; this loop alone does not establish a relationship to elapsed wall-clock seconds. [Fairy Village research](../fairy-village/index.md).

The same file implements the game's thread registration, waiting and dispatch with PlayStation kernel thread calls. Its named stack base is `0x801FF400`, with `0x200`-byte per-thread stack steps. These describe the pinned scheduler's guest layout, rather than a host operating system's default thread stack or a demonstrated safe expansion limit.

## [30807] Separate executable loading

The logo path is distinct from an EMI code payload. [`SYS_LoadExe`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/sys/boot/sys_load_exe.c) searches the CD file, stages its first `0x800` bytes, loads the header, advances one disc sector, and reads the declared body to its header destination. The boot code sets the logo stack to `0x801FF000`, calls `Exec`, and restores hardware/display services after return. [Executable header and offset conventions](../technical/platforms.md#30606).

The pinned source adds bounds/time-out behavior for portable builds. The conditional `Fix_ExeFits` validation in this function is a portable-build guard; it is not evidence that the matching retail path rejected every malformed executable.

## [30808] Port boundaries and open questions

The decompilation's [portability guide](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/docs/portability.md) separates game code from memory, runtime, overlay, viewport and gameplay seams. A native runtime can intercept archive loads and address resolution while compiling the same recovered game logic. Those seams support host integration; they do not establish that a smoke test reproduces all scenes, GPU/SPU behavior, saves or timing. [Native project comparisons](../native-ports/index.md) and [build boundaries](../technical/platforms.md#30609) document those claims separately.

Remaining work includes user-supplied-file tracing of overlay lifetime, exact per-payload ownership and lengths, loader recovery behavior, complete event dispatch, renderer/collision relationships, and version-specific runtime comparisons. No executable, game archive or proprietary asset was fetched for this chapter. Source facts are recorded as `ENGINE-001` through `ENGINE-006` in the [finding register](../research/index.md#32502).

The linked decompilation declares contributor code under CC0; its declaration does not license original game files or third-party SDK material. These pages are original summaries of source facts. [Attribution and license boundaries](../credits/index.md).

[Technical specifications](../technical/index.md) | [File formats](../file-formats/index.md) | [Maps](../maps/index.md) | [Master index](../master-index.md)
