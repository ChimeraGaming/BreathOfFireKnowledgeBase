# [2200] Development Tools

The initial resource survey prioritizes existing implementations. Tool capabilities below are source/documentation observations, not local game-file tests. Open each [directory entry](../resources/index.md) for exact license, scope, version support, downloads, and limitations.

The [map and asset tool comparison](comparison.md) examines Studio, the command-line formats and PixelNavigator in more detail, including their preservation workflows and different rendering paths.

Use the local [read-only EMI inspector](archive-inspector.md) to examine directory metadata and payload boundaries in a user-supplied archive. It performs no payload decoding or file modification.

## [2201] Tool selection

| Task | Inspected resource | Follow-up |
| --- | --- | --- |
| Archive, map, and asset inspection | Raul Correia's `bof3-tools` | Compare specific CLI/Studio operations and license terms |
| Map extraction and rendering | ChimeraGaming's PixelNavigator | Check its USA v1.1 scope and representation |
| Save and village-state inspection | `bof3-save-editor` | Trace parent buffers, checksums, and regional save recognition |
| Version-specific randomization | `vast_violence` | Review its supported inputs and table definitions |
| Function-level research | `bof3-decomp` and wiki | Use pinned source paths and trace data flow |

See [technical audit](../research/technical-audit.md) and [community audit](../research/community-audit.md) for the reviewed evidence. No original game files were imported into these tools during this documentation session.

## [2202] Local knowledge-base tools

The [local archive inspector](local-inspector.md) reads EMI directory metadata in your browser without uploading the selected file. The [command-line inspector](archive-inspector.md) uses the same parser. Both preserve original inputs.

The [village state inspector](village-inspector.md) reads a declared US PlayStation payload or single save-file frame and separates food stock from active population. It reports raw records and checksum agreement without editing the input.

Install Node.js 24 with npm. From the repository root:

```text
npm ci
npm run build
npm test
npm run serve
```

`build` creates static pages, local search data, and the complete plain-text guide. `test` rebuilds, validates structured records, verifies internal links/anchors, and runs structural tests. `serve` previews `dist/` at the configured repository base path. These commands operate on documentation sources and generated output.

Browser tests need installed Playwright engines. The README documents setup and the validation report records the browsers actually exercised. Run `npm run check-links` separately for a dated HTTP availability report. Network results do not validate the technical claims made by an external page.

## [2203] Parser requirements

Future extraction/inspection code must reject malformed, unsupported, truncated, and out-of-bounds inputs. Test deterministic results, pointer/reference validity, boundary lengths, and original-file preservation. Introduce fixtures only when redistribution is permitted or synthesize format-specific test fixtures without proprietary content. See [applications](../applications/index.md) for the current gates.
