# [32200] Development Tools

The initial resource survey prioritizes existing implementations. Tool capabilities below are source/documentation observations, not local game-file tests. Open each [directory entry](../resources/index.md) for exact license, scope, version support, downloads, and limitations.

The [map and asset tool comparison](comparison.md) examines Studio, the command-line formats and PixelNavigator in more detail, including their preservation workflows and different rendering paths.

The [archive inspection references](archive-inspector.md) connect the EMI specification with existing Tools/Studio and translation research.

## [32201] Tool selection

| Task | Inspected resource | Follow-up |
| --- | --- | --- |
| Archive, map, and asset inspection | Raul Correia's `bof3-tools` | Compare specific CLI/Studio operations and license terms |
| Map extraction and rendering | ChimeraGaming's PixelNavigator | Check its USA v1.1 scope and representation |
| Save and village-state inspection | `bof3-save-editor` | Trace parent buffers, checksums, and regional save recognition |
| Version-specific randomization | `vast_violence` | Review its supported inputs and table definitions |
| Function-level research | `bof3-decomp` and wiki | Use pinned source paths and trace data flow |

See [technical audit](../research/technical-audit.md) and [community audit](../research/community-audit.md) for the reviewed evidence. No original game files were imported into these tools during this documentation session.

## [32202] Source and build documentation

Tool setup belongs to the particular upstream revision. The [technical audit](../research/technical-audit.md#32526) records languages, build systems, dependencies and original-file requirements for the inspected projects. The [platform reference](../technical/platforms.md#30609) explains the matching decompilation's historical toolchain and separate native mode. These are inspected requirements, not successful local builds of those applications.

This repository publishes documentation and resource records. Its website build/check commands are in the repository contribution instructions; they do not process game archives or establish upstream compatibility.

## [32203] Verification scope

Compare input versions, supported formats, original-file preservation, export validation and license terms separately. Source inspection can establish implemented branches and declared constraints. It cannot establish a successful retail round trip, full playthrough or faithful rendering without the corresponding runtime evidence. The [existing applications chapter](../applications/index.md) keeps these boundaries visible.
