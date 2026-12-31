# [20400] Native Ports and Recompilations

Contents: [project and input](#20401), [native coverage](#20402), [build and license](#20403), [compatibility](#20404).

## [20401] Breath of Fire II SNES Recomp

The inspected project uses generated game code with a C/C++ host and a remaining interpreter path. Its source documents Windows, Linux and Android support. Release `v0.5.15`, published 2026-12-29, lists a Windows x64 ZIP and checksum; this review did not download the binary or establish equivalent release assets for the other platforms. [README](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/README.md), [release](https://github.com/rages4calm/BreathOfFire2SNESRecomp/releases/tag/v0.5.15).

<!-- illustration:bof2-native-automap -->
![The native map guide shows Coursair, visited places and menu tabs for other guide subjects.](https://raw.githubusercontent.com/rages4calm/BreathOfFire2SNESRecomp/f4035f30dba55866272335673f8f31c3c562329c/docs/images/guide_map.png)

*The native project's guide view shows Coursair and a visited-place list. This interface was added by the project; it is not a map editor.*

USA SNES-based native project at f4035f3; added interface. Capcom (original game imagery); rages4calm and contributors (native project and screenshot publication); GitHub (host). Capturer not separately named. [Source](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/README.md#field-guide).
<!-- /illustration:bof2-native-automap -->

It requires a plain USA SNES image with the [documented identity](../releases/index.md#20302). It is distinct from the GBA executable and from a source-matching disassembly. The host contract and build files explicitly integrate the recompilation framework, generated code, runtime and SDL support. [Host contract](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/host_contract.c), [CMake](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/CMakeLists.txt).

## [20402] What the native percentage measures

The author's `docs/NATIVE_CODE.md` describes 12 scripted scenarios totaling 210,489 frames. Its last dated row reports:

| Measure | Reported value | Boundary |
| --- | --- | --- |
| Known code compiled native | 99.32% | Analyzer/runtime-discovered code, not a proof that every possible instruction was discovered |
| Measured time native | 69.11% | Those scenarios, including waiting |
| Time native without waiting | 79.01% | Same table's alternate measure |

The report describes work-RAM comparisons between interpreter-only and native builds. It excludes selected stack bytes and a task-wait counter, and notes temporary instruction skew on some loading/drawing frames. This is author-reported testing, not an independently repeated result. [Native code report](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/docs/NATIVE_CODE.md).

Task switching, interrupt handling, some stack-sensitive routines and precisely timed port instructions retain interpreter involvement. A hybrid execution path does not invalidate native compilation, but the percentage must retain its measured denominator and test scope.

## [20403] Build, dependencies and license

The README names CMake, Ninja, clang/llvm-mingw, Python 3 and .NET 8 for the launcher. The build uses a separate framework submodule and locally generated C. No build was attempted here because the required game input was not supplied. Consult the upstream instructions for the current platform-specific setup. [Build instructions](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/README.md), [CMake](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/CMakeLists.txt).

The project's own source is **PolyForm Noncommercial 1.0.0**, not MIT or GPL. The framework and dependencies have separate terms. None licenses the game data. [LICENSE](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/LICENSE).

## [20404] Compatibility and completion claims

The README documents Ryusui translation integration and a compatibility matrix for its own options. A prepatched ROM is not the stated base input. GBA-look features read data from a user's own GBA copy; they do not establish GBA save or executable compatibility. [README](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/README.md), [languages documentation](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/docs/LANGUAGES.md).

The author also says that a complete playthrough remains in progress. This directory records the existing project, its source and declared scope. It does not claim every advertised feature has been independently tested or that this knowledge base supplies a port.

[Existing tools](../tools/index.md) | [Disassembly](../decompilation/index.md) | [Return to master index](../master-index.md)
