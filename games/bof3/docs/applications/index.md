# [2300] Interactive Applications

The local interactive features include documentation search, resource filtering, themes, navigation, a [read-only EMI archive inspector](../tools/local-inspector.md), and a [village state inspector](../tools/village-inspector.md). Selected files remain in the browser. A game map viewer/editor and Fairy Village simulation are not implemented. Existing upstream tools are documented in [development tools](../tools/index.md).

## [2301] Map application gate

Before a new viewer: compare existing tools, establish the actual map representation, document required input versions, and validate read-only parsing and rendering. Reuse appropriate existing work only under verified terms. See [map research](../maps/index.md).

Editing needs understood structures, validation, undo/redo, separate export paths, and preserved originals. Demonstrate valid imports, invalid/truncated input handling, rendering, keyboard/touch operation, and output integrity before describing an editor as functional.

## [2302] Fairy Village application gate

Source-trace and reproduce mechanics before simulation. Establish map/assets/state relationships, then implement read-only inspection, validated editing where justified, and deterministic simulation of verified formulas. Compare numerical results, state transitions, random behavior, progression, and presentation against the same original release.

A browser application compatible with GitHub Pages is the first delivery target. Installation and native packaging should follow demonstrated need. [Fairy Village research](../fairy-village/index.md) records the concrete implementation sources and unanswered questions.

## [2303] Local asset handling

Future workflows must accept user-supplied files locally, document their scope, preserve originals, and avoid network upload by default. Original game files, executables, archives, extracted proprietary assets, and protected music are not bundled with this site. See [credits and legal boundaries](../credits/index.md).
