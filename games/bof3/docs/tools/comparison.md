# [32204] Map and Asset Tool Comparison

Existing tools already cover much of the requested map workflow. This comparison records inspected documentation and source at pinned revisions. It does not claim that these tools were built or run during this research session.

## [32205] Which implementation to inspect

| Resource | Main role | Input and version evidence | Output or interaction |
| --- | --- | --- | --- |
| BOF3 Tools command line | Inspect, convert, validate and rebuild supported resources | Extracted USA disc data in the inspected format documentation | Payloads, structured layouts, meshes and rebuilt archives, depending on the command |
| Studio inside BOF3 Tools | Browse resources and perform project-based edits | Extracted disc folder containing `BIN/`, plus a separate project directory | 2D/3D views, structured edits, undo/redo, project save and validated archive export |
| Standalone `bof3-studio` repository | Separately packaged Studio with pinned tool dependencies | Its own README and dependency pins must be checked for the selected revision | Studio application; do not infer that every workspace feature is present in every release |
| PixelNavigator | Android companion with map extraction and live tracking/rendering paths | Its BoF III map pipeline explicitly names USA v1.1 | Extracted geometry/resources, app packages, camera-dependent maps and separate collision views |
| Porymap | Workflow reference for another game's decompilation | Pokemon project formats, not BoF III formats | Useful selection/property/layer workflows; no BoF III compatibility established |

Sources: [Tools editor guide](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/docs/editor.md), [standalone Studio README](https://github.com/raulcorreia7/bof3-studio/blob/515f5bff4f31bcda04938ce767831df8ede1a0fe/README.md), [PixelNavigator pipeline](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Documentation/Development/BreathOfFireMaps.md), [Porymap](https://github.com/huderlem/porymap).

## [32206] Studio workflow and preservation

The inspected Studio documentation describes a default local HTTP/Canvas2D interface and an optional native GPUI interface. These are upstream application modes, not components embedded in this knowledge base. Feature coverage must be checked for the particular mode and build.

In its documented project workflow, Studio reads the extracted disc, writes changed entry bytes under the project, and rebuilds edited archives into the project's output disc folder. Export then reads the rebuilt archive back and compares it with the intended entries. Load-argument edits have their own project records. An unchanged entry retains its stored bytes and original argument. These details establish its documented preservation workflow. [Source: project storage and export description](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/docs/editor.md).

The source tree also includes a synthetic map fixture and tests for byte-local edits, bounds, camera views and retail round trips. Retail coverage returns early when its disc input is absent. Merely running a suite without the original files would not reproduce the reported retail assertions. [Source: Studio area tests](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/gui/bof3-studio/src/view/area/tests.rs).

## [32207] Editing and rendering boundaries

| Capability | Source/documentation observation | Boundary |
| --- | --- | --- |
| Terrain | Corner-height changes, raise/lower operations and 2D/3D display | Height edits do not establish new-map allocation or unlimited dimensions |
| Tile descriptors | Editable descriptor fields | Several cells may reference one descriptor; an edit can affect all of them |
| Bundle byte codes | Paint or inspect per-cell code bytes | Value naming and runtime behavior require source evidence |
| Separate nibble grid | Paint packed grid values | Its values are a different structure from the bundle's code bytes |
| Actors | Placement, facing and scene-ID edits in the area program | The documented 3D view uses markers; original field-sprite drawing is not fully decoded there |
| Encounters | Encounter rows and a formation view | Runtime spawn rolls and blocked-cell choices are separate from a static preview |
| Encounter zones | Displayed from executable data | Read-only in the documented project because that executable is not rebuilt |
| Exits | Exit-related overlays | Destination interpretation remains unresolved in the inspected description |
| glTF | Export with named nodes; import heights and supported actor placements | A terrain mesh is not a complete archive, script or palette-state representation |

These are implementation-specific boundaries. They do not prove that another tool or modified runtime cannot overcome a restriction. [Source: map-bundle and related rows in the editor guide](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/docs/editor.md).

## [32208] PixelNavigator's two useful paths

The direct extraction script reads a supplied EMI, reconstructs texture memory from graphics and palette entries, and produces a projected picture with placement metadata. That script's projection is a fixed preview path. It is useful for investigating the stored terrain but must not be confused with the companion's live camera path. [Source: extractor input and rendering functions](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Extract-Bof3-Maps.py).

The geometry exporter instead builds a `B3G1` application package. Its input set includes the disc data, file manifest, extracted USA executable and, for selected areas, donor resources. It exports quads, indexed textures, palettes and cycle records. The runtime guide then traces live field state through camera conversion, projection and app drawing. Collision resources use a separate placement path. [Source: geometry exporter](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Export-Bof3-Geometry.py), [runtime pipeline](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Documentation/Development/BreathOfFireMaps.md).

These sources establish a substantial existing viewer and extraction pipeline. They do not establish a general-purpose original-file map editor, arbitrary event editing, or a completed numerical comparison with the original game in this session. Do not substitute an app export's coordinates for raw map coordinates without documenting the transform.

## [32209] License checks before reuse

PixelNavigator's original project code is identified as GPL-3.0-only by its inspected project documentation. Its GPL license does not relicense proprietary game assets. A separate code integration would need the applicable copyright notices and terms. This comparison imports no implementation code.

The Tools tree needs particular care: its root and crate license files use custom `LicenseRef-MITNC-1.0` terms, while some README/SPDX markers say CC0 or MIT. Read the actual applicable files at the chosen commit and resolve the conflict before reuse. The standalone Studio's license is a separate file; do not transfer it to the complete Tools workspace by association. [Sources: Tools crate license](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/emi/LICENSE), [PixelNavigator license](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/LICENSE), [directory metadata](../resources/index.md).

## [32210] Comparison still requiring original files

An independent runtime comparison would identify the same original AREA archive, release, tool commit, palette/upload inputs, camera, layer switches and output for each inspection path. Structure, terrain, textures, height queries, actors and behavior are distinct results.

[Conditional patches and moving gates](../maps/live-changes.md) also change the live map's descriptors, corner records, code bytes and height offsets. Match the relevant state before treating a difference from a stored-bundle view as a rendering error.

No disc, extraction, editor export or rendering comparison was executed for the research behind this page. Source-level capability descriptions do not establish that a whole original scene is accurate. The [existing applications chapter](../applications/index.md) summarizes the upstream projects.
