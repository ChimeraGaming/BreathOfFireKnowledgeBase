# [32100] Modding

Choose modifications by exact supported release and inspect their source, license, and output workflow. The initial audit found an existing randomizer, save editor, map tooling, source reconstruction, and native runtimes. Their scope is recorded in the [resource directory](../resources/index.md).

## [32101] Existing work

The `vast_violence` randomizer contains version-specific input checks and table definitions, including Fairy Village tables. Its source availability does not establish a reuse license. The [community audit](../research/community-audit.md) records the inspected commit and release.

`bof3-tools` and the decompilation provide additional paths for understanding data and code. The tools repository has a README/license discrepancy in the inspected snapshot. Read the [technical audit](../research/technical-audit.md) and actual license before adapting code or distributing derivatives.

## [32102] Modification workflow

1. Record the source release and independently identify its revision before applying a patch or processing data.
2. Keep original files outside the repository and preserve them unchanged.
3. Use an explicit copy/output directory. Record the tool version, configuration, and inputs.
4. Validate the output format and compare behavior against the original release.
5. Distribute original patches or permitted source changes with attribution; do not bundle proprietary game data.

This site has not tested patch application or game compatibility. Its documentation build does not modify game files. Unknown expansion limits belong in the [limitations register](../limitations/index.md), with evidence classified as format, executable, hardware, tool, or runtime constraints.
