# [30500] Decompilation

The initial audit inspected Raul Correia's `bof3-decomp`, its status project, wiki, and related tools. The directory preserves project authorship, licenses, and version boundaries. No original game executable or proprietary archive is included here.

## [30501] What 428/428 measures

The upstream project describes **428 code images** for the US PlayStation release `SLUS-00422`. This is an image-level matching scope. It does not mean that every game asset, regional executable, PSP release, tool, or new gameplay feature has been reconstructed.

The status report is a published snapshot. Its game-code progress totals exclude PsyQ SDK units and handwritten assembly. The audit inspected the report and configuration; it did not rebuild the disc or independently reproduce the byte comparison. Use the [technical audit's pinned sources](../research/technical-audit.md) for exact report provenance and scope, and [research findings](../research/index.md) for confidence labels.

## [30502] Using the source

Start with the upstream repository's current README and its version-specific setup instructions. Required original files must come from the user's own copy. Upstream build requirements and licenses can change; this foundation does not publish an untested substitute command sequence.

The repository exposes Fairy Village implementation files under `src/overlays/commu/commu00/00/` and a `fairy.h` header. These provide concrete starting points for source review rather than a reason to invent replacement formulas. [Fairy Village research](../fairy-village/index.md) tracks the next questions.

## [30503] Related work

| Subject | Related chapter |
| --- | --- |
| Matching versus porting/recompilation | [Native ports](../native-ports/index.md) |
| Asset and map inspection | [Tools](../tools/index.md), [maps](../maps/index.md) |
| Version boundaries | [Game versions](../releases/index.md) |
| Scope and missing independent tests | [Limitations](../limitations/index.md) |

Project links, meaningful-update observations, license boundaries, and documentation availability come from the [structured directory](../resources/index.md). The [technical audit](../research/technical-audit.md) records supplied candidates that were rejected or redirected.
