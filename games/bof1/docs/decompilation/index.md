# [10500] Decompilation

A disassembly names and organizes assembly instructions. A matching decompilation replaces code with source that produces the target bytes. A native recompilation changes the execution target. These are different kinds of work.

[Projects](#10501) | [Matching counter](#10502) | [Build paths](#10503)

## [10501] Inspected GBA projects

| Project and pinned source | Target | Observed scope |
| --- | --- | --- |
| [Normmatt/bof](https://github.com/Normmatt/bof/blob/6e322d6aa970300ae4734c50d2e437ad052aecdb/README.md) | European multilingual GBA, `ABFX` | Disassembly, assembly/data files, some C, build scripts and a target SHA-1 |
| [StanHash/bof_old](https://github.com/StanHash/bof_old/blob/600557b156ab34ecdd998de96742546a632a70e8/README.md) | Same European multilingual SHA-1 | Decompilation source and `make compare` instructions; GitHub marks the repository archived |
| [Adeelshah001/bof1-Decomp](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/README.md) | USA GBA, `ABFE` | Function-level matching effort, with matching source and separate best nonmatching attempts |

No dedicated SNES disassembly was confirmed in this survey. A search index classifies Normmatt's project under SNES, but its README and ARM7TDMI Makefile identify GBA. Use the source target rather than the index label.

## [10502] What the matching counter measures

At commit `34333fb2`, the USA README reports 4,985 of 7,814 functions matched (63.8%), 1,899 best attempts and 49 set-aside functions excluded from its coverage count. This is the author's function metric. It does not measure all assets, all source bytes, regional compatibility or playthrough completion. [Pinned progress description](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/README.md).

These counts were read from source documentation. Neither a rebuild nor a byte comparison was performed here. Buildable source can also depend on baseline image slices through `.incbin`; source availability alone does not make the original files redistributable.

## [10503] Build paths and original-file requirements

Normmatt requires the user's `baserom.gba`, devkitARM and separately built repository tools, then `make` in its documented MSYS environment. Its [Makefile](https://github.com/Normmatt/bof/blob/6e322d6aa970300ae4734c50d2e437ad052aecdb/Makefile) distinguishes the old agbcc path from `MODERN=1`; a modern compiler output is not established as byte-matching.

The host graphics tool names GCC, libpng and zlib; the text preprocessor names G++ with C++11. These dependencies come from the [graphics Makefile](https://github.com/Normmatt/bof/blob/6e322d6aa970300ae4734c50d2e437ad052aecdb/tools/gbagfx/Makefile) and [preprocessor Makefile](https://github.com/Normmatt/bof/blob/6e322d6aa970300ae4734c50d2e437ad052aecdb/tools/preproc/Makefile). They are additional host requirements, separate from the ARM compiler.

StanHash documents devkitARM, agbcc, the same original image and `make compare`. The USA project instead documents decompdecomp and agbcc, including WSL2 guidance for its compiler workflow. These are inspected upstream instructions, not commands executed for this guide.

No root license file was found in these three inspected trees. Do not infer permission to copy their code or embedded game data.

[Version fingerprints](../versions/index.md) | [Native ports](../ports/index.md) | [Technical specifications](../technical/index.md) | [Master index](../master-index.md)
