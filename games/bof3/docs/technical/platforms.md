# [30604] PlayStation Platform and Executable

Scope: Breath of Fire III, USA PlayStation `SLUS-00422`, as reconstructed by `bof3-decomp` at `b88c9bb`. These are source and reference observations checked on 2026-12-30. No original executable, emulator, console or native runtime was tested here. Japanese, PAL and PSP releases need separate evidence.

## [30605] Address spaces and data types

The PlayStation has 2 MiB of main RAM. Its cached `0x80000000` and uncached `0xA0000000` aliases refer to the same physical memory; those prefixes do not identify separate allocations. The `0x1F800000` scratchpad is a separate 1 KiB region. GPU VRAM and SPU RAM are separate from main RAM. This hardware context comes from the community [psx-spx memory map](https://psx-spx.consoledev.net/memorymap/), rather than a new measurement by this project.

The reconstructed game targets the PlayStation MIPS R3000A environment. Its [type facade](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/types.h) asserts 1-, 2-, 4- and 8-byte integer widths. The [PS1 definitions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/psx/types.h) use 32-bit `long` and pointers for the retail ABI. A host compiler's `long`, pointer size or structure padding must not define a file parser's layout. [Architecture and compiler scope](../research/technical-audit.md#32526).

Use explicit little-endian reads for the executable and EMI fields described here. A stored CPU address, archive-relative byte offset, four-byte-unit map offset, and disc LBA require different conversions. See [EMI](../file-formats/emi.md) and [map representation](../maps/representation.md).

## [30606] PS-X EXE header

A standard PS-X EXE has an `0x800`-byte header followed by its loadable body. The eight-byte signature is `PS-X EXE`; the fields below are little-endian `u32`. The filename need not end in `.EXE`. The platform reference describes direct loading to the declared RAM destination, with no relocation table in this header. [PS-X EXE reference](https://psx-spx.consoledev.net/cdromfileformats/#filenameexe-general-purpose-executable).

| File offset | Field | Interpretation |
| --- | --- | --- |
| `0x10` | Initial PC | Address at which execution begins |
| `0x14` | Initial GP | Initial global-pointer register value |
| `0x18` | Load address | Destination of the body beginning at file `0x800` |
| `0x1C` | Body byte length | Excludes the header |
| `0x28` | BSS address | Start of the declared zero-initialized region |
| `0x2C` | BSS byte length | Length of that region |
| `0x30` | Stack base | Declared initial stack base |
| `0x34` | Stack offset | Added to the stack base when used by the loader |

These are format fields, not observed values from a locally supplied game file. The inspected [Tools executable reader](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/psx-formats/src/exe.rs) supplies a separate source-level cross-check. This knowledge base documents that reader and does not supply an executable parser.

## [30607] USA executable identity and mapping

The pinned [disc manifest](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/disc.toml) identifies `SLUS_004.22` as 1,445,888 bytes, SHA-1 `0ac477508838b16d07a34610b72e0b6389c722d4`. Its [split configuration](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/exe/slus_004_22/splat.yaml) maps file `0x800` to RAM `0x80096800`; it places `SYS_Main` at `0x8014AAC8`. This identifies the upstream target, not a local hash verification.

For an address inside this executable's mapped body:

```text
file_offset = 0x800 + (RAM_address - 0x80096800)
```

For example, that configuration places `SYS_Main` at file `0xB4AC8`. Check that a requested span lies within the declared body before using this conversion. Do not use the same base for an EMI payload, another executable, or a different release. Loaded overlays can replace reserved locations inside the main executable's initial image; an address alone does not identify which image currently owns its bytes. [Engine loading](../engine/index.md#30802).

## [30608] Retail ABI and native memory

The [memory seam](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/mem.h) keeps original guest addresses under `TARGET_PSX=1`. A native host can implement `PSX_ADDR` to translate them into host buffers. With `BOF3_PORT`, `PsxAddress` remains a 32-bit guest-address cell and pack/unpack operations perform translation. Other standalone native builds may hold actual pointers in those cells. Those alternatives can have different in-memory structure sizes.

The [native fallback](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/native/mem.h) is an identity conversion intended also for compile-only probes. A relocated host must supply its own forward and inverse mapping. Successful compilation does not make original addresses safe to dereference on a desktop.

One concrete limit changes by ABI: the matching primitive packet page is `0x9000` bytes; the non-PSX-ABI implementation declares two `0x40000`-byte pages with a `0x100`-byte safety tail. These are implementation choices in the pinned memory seam. They do not establish a file-format maximum, a hardware maximum on map size, or identical limits in every port.

## [30609] Build inputs and verification boundaries

The pinned [build guide](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/docs/build.md) specifies Linux x86-64 or WSL2; Git, curl, tar, unzip, 7z; Python 3.12+, uv; a host C compiler; CMake 3.24+; and dprint. Its setup obtains the historical GCC 2.7.2 PSX toolchain, maspsx, MIPS binutils and PsyQ 3.7, and installs pinned Ninja, clang-format and ruff. Those are upstream requirements, not tools installed or builds run for this audit. Proprietary SDK components have separate rights; source availability does not license them.

| Path | Declared build mode | What a successful result establishes |
| --- | --- | --- |
| Matching PS1 | `TARGET_PSX=1`, `USE_ASM=1`, historical compiler | Byte comparison against the declared original code images |
| Portable native | `TARGET_PSX=0`, `USE_ASM=0`, `AVOID_UB=1`, modern GCC/Clang/MSVC | The specific native build or smoke-test result; wider game fidelity requires runtime testing |
| Compile/layout probe | Explicit target and ABI settings | Code generation/type checks for that configuration; no device execution |

The [input specification](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/inputs/README.md) requires the user's own USA CUE and both BIN tracks and checks track/file manifests. The [portability guide](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/docs/portability.md) separates compile checks from linking and running on a target. Use those pinned instructions when reproducing this revision; this page does not substitute an unexecuted command recipe. The [428-image explanation](../decompilation/index.md#30501) defines the reported matching unit.

## [30610] Other releases and related pages

No address conversion, RAM arena or executable identity above is established for the PSP edition or another PlayStation localization. A port's ability to import a PSP disc is a property of that importer, not evidence that PSP files use this executable layout or these addresses. Check the [release records](../releases/index.md), [existing native projects](../native-ports/index.md), and [technical audit](../research/technical-audit.md) for individually scoped claims.

[Technical index](index.md) | [Engine](../engine/index.md) | [Master index](../master-index.md)
