# [30400] Native Ports and Recompilations

Several supplied candidates are accessible projects with different pipelines and objectives. A matching decompilation, a runtime port, and a static recompilation need separate evidence. Repository names do not establish which approach is implemented.

## [30401] Comparison entry points

Use the [resource directory](../resources/index.md) and [technical audit](../research/technical-audit.md) for the inspected contents of `openbof3`, `bof3-enhanced`, `bof3-classic`, the kerokline projects, `BreathOfFire3PSXRecomp`, `bof3-decomp-port`, and `bof3-decompilation`.

Compare the declared input release, original/host architecture, implementation language, build system, dependencies, original-file requirements, source license, release downloads, and limitations. These records distinguish author claims and source observations from independently executed builds. Historical limitations must be rechecked against current code.

## [30402] Evaluation procedure

1. Select a project using its actual scope and license, then read the pinned audit and current upstream instructions.
2. Identify the exact required game release and input files before building or importing anything.
3. Keep original files outside this repository. Use a separate output directory for extracted or generated material.
4. Record the commit, toolchain, host platform, and result for a reproducible build.
5. Compare behavior and rendering against the same original release. Record failures without assuming they affect unrelated versions.

This documentation session did not build or run these ports. No platform compatibility is inferred from a CMake target or release filename. The evidence currently available is identified in each resource record.

## [30403] Research connections

Native runtimes may expose data or remove original executable constraints, but that is a claim to test per project. See [technical limitations](../limitations/index.md) for the distinction between original hardware, file formats, existing tools, and host runtime restrictions. See [decompilation](../decompilation/index.md) for matching scope.
