# [30900] Maps and World Data

This chapter consolidates existing research on the game's map representation and the tools that inspect it. It credits source authors and distinguishes documented formats from untested rendering claims.

Read the [area representation](representation.md) for block/header layouts, [collision, height and camera](runtime.md) for runtime readers and callers, the [EMI format](../file-formats/emi.md) for archive boundaries, and the [tool comparison](../tools/comparison.md) for existing workflows.

The [encounter and escape reference](../combat/encounters-and-escape.md) follows field-step counters through formation selection, party/enemy placement and battle return.

[Area changes and camp returns](transitions.md) follow exit lookup, same-area setup, world-map points, camp eligibility and the saved return record.

[Map initialization and live changes](live-changes.md) separate startup coordinates, conditional descriptor/corner/code patches and two moving-gate update schedules.

## [30901] Existing implementations

`bof3-tools` includes map and area tooling, including a Studio interface with 2D/3D inspection, cell heights/codes, tile descriptors, actor placement, and project workflows. Its inspected source and license caveat are recorded in the [technical audit](../research/technical-audit.md). Features observed in source have not been exercised here with game files.

ChimeraGaming's PixelNavigator has Breath of Fire III extraction/rendering work scoped to a USA v1.1 dataset. The [community audit](../research/community-audit.md) records precise source locations and the distinction between map representation and preview rendering. These are existing contributions, not discoveries or code created by this knowledge base.

## [30902] Inspection checklist

| Question | Required evidence |
| --- | --- |
| What identifies a map? | Source table and exact release; distinguish index, archive name, and display name |
| What is rendered? | Geometry, tile/texture/palette relationships, camera, layers, and ordering |
| What controls movement? | Collision, elevation, walkable surfaces, and coordinate conventions |
| What changes state? | Events, NPCs, entrances/exits, transitions, and game flags |
| What can be exported? | Documented representation, version constraints, validation, and output destination |

No universal map architecture or comprehensive map-ID database is asserted here. Geometry, collision, actor placement and event logic need their own evidence.

## [30903] Comparison boundaries

Studio and PixelNavigator expose different paths through original data. A meaningful comparison identifies the same release, archive, texture/palette state, camera and rendering layer. A successful source build or a fixed preview does not establish a matching original scene. No original map was rendered during this audit.

Existing applications and their inspection/editing boundaries are documented in [tool comparisons](../tools/comparison.md) and [existing applications](../applications/index.md). [Porymap](https://github.com/huderlem/porymap) is an editor for an unrelated game's architecture, not a compatible Breath of Fire III format implementation. This knowledge base documents existing work; it does not develop a replacement viewer or editor.
