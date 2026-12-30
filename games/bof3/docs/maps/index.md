# [0900] Maps and World Data

The first map task is to compare existing representations and tools. The audit found substantial map inspection and editing work; building another editor before understanding it would duplicate research.

Read the [area representation](representation.md) for exact block and header layouts, the [EMI format](../file-formats/emi.md) for archive boundaries, and the [tool comparison](../tools/comparison.md) for existing editing/viewing workflows.

## [0901] Existing implementations

`bof3-tools` includes map and area tooling, including a Studio interface with 2D/3D inspection, cell heights/codes, tile descriptors, actor placement, and project workflows. Its inspected source and license caveat are recorded in the [technical audit](../research/technical-audit.md). Features observed in source have not been exercised here with game files.

ChimeraGaming's PixelNavigator has Breath of Fire III extraction/rendering work scoped to a USA v1.1 dataset. The [community audit](../research/community-audit.md) records precise source locations and the distinction between map representation and preview rendering. These are existing contributions, not discoveries or code created by this knowledge base.

## [0902] Inspection checklist

| Question | Required evidence |
| --- | --- |
| What identifies a map? | Source table and exact release; distinguish index, archive name, and display name |
| What is rendered? | Geometry, tile/texture/palette relationships, camera, layers, and ordering |
| What controls movement? | Collision, elevation, walkable surfaces, and coordinate conventions |
| What changes state? | Events, NPCs, entrances/exits, transitions, and game flags |
| What can be exported? | Documented representation, version constraints, validation, and output destination |

No universal map architecture or comprehensive map-ID database is asserted here. Source review must establish the actual representation before any browser viewer is described as faithful.

## [0903] Read-only viewer gate

The first local application milestone requires a documented input manifest, bounded parsers, a reproducible small map fixture supplied by the user, and rendering comparisons against the original game. Then add zoom, pan, layer toggles, coordinate/object inspection, and keyboard/touch controls.

Editing follows validated read-only inspection. Preserve originals and export to a deliberate separate location. [Porymap](https://github.com/huderlem/porymap) is a workflow reference for an unrelated game's architecture. It is not a compatible Breath of Fire III file-format implementation. [Applications](../applications/index.md) tracks the development gate.
