# [2220] Local Archive Inspector

Inspect the directory of an EMI archive from your own game copy. The selected file stays in this browser. The tool reads metadata and does not extract payloads, decode audio, edit game data, or upload the file.

## [2221] Inspect an archive

<noscript><p>The browser inspector requires JavaScript. Use the command-line inspector below when JavaScript is unavailable.</p></noscript>

<form id="emi-inspector">
<label for="emi-file">EMI archive</label>
<input id="emi-file" type="file" accept=".emi,application/octet-stream">
<label for="emi-version">Declared game release</label>
<select id="emi-version"><option value="unknown">Not identified</option><option value="psx-us-slus-00422">US PlayStation SLUS-00422</option></select>
<label class="checkbox-label"><input id="emi-strict" type="checkbox"> Treat implemented US layout warnings as errors</label>
<div><button type="submit">Inspect locally</button> <button type="reset">Clear</button></div>
</form>
<p id="emi-status" role="status" aria-live="polite">Loading the local inspector...</p>
<section id="emi-results" hidden aria-label="Inspection results">
<div class="table-scroll" tabindex="0" role="region" aria-label="EMI directory entries"><table><caption>EMI directory entries</caption><thead><tr><th scope="col">Entry</th><th scope="col">File offset</th><th scope="col">Bytes</th><th scope="col">Type</th><th scope="col">Load argument</th><th scope="col">Argument meaning</th></tr></thead><tbody id="emi-entries"></tbody></table></div>
<h3>Layout warnings</h3><ul id="emi-warnings"></ul>
<label for="emi-json">Metadata report (select to copy)</label><textarea id="emi-json" readonly rows="12" spellcheck="false"></textarea>
</section>
<script type="module" src="../apps/archive-inspector/app.mjs"></script>

## [2222] Supported scope

The inspector accepts the `MATH_TBL` directory with format version 1, using the documented US PlayStation layout. A matching header does not identify the original game release or prove that a modified archive will load. Other format versions and explicitly requested non-US profiles are rejected.

The first sector contains a 16-byte header and 16-byte directory rows. Payloads begin at `0x800` and subsequent entries begin on `0x800` boundaries. Size checks reject a truncated directory or payload before reading it. See the [EMI format](../file-formats/emi.md) for source references and type-dependent load arguments.

Dot fill, underscore padding, cached first words and row padding are reported separately from structural bounds. Strict mode rejects the warnings implemented here; it is not a complete validator of every property of the original US archive collection. The 128 MiB limit belongs to this tool, not the game engine.

## [2223] Command-line use

The same original parser is available without a browser:

```text
node scripts/inspect-emi.mjs path/to/AREA000.EMI
node scripts/inspect-emi.mjs path/to/AREA000.EMI --json new-report.json
```

Run the commands from the repository root. The optional report is metadata only. Existing report files are never overwritten, and the input path cannot be used as the report path. See [command options and validation](archive-inspector.md).

## [2224] Validation boundary

Tests use synthetic directories and payload bytes, including malformed sizes, truncation, unsupported versions, directory limits, alignment, typed-array slices, deterministic output, and input preservation. These fixtures contain no game assets.

Original retail archives and game loading have not been tested here. This is a directory inspector, not a map renderer or a game-file editor. Compare the [existing tools](comparison.md) before choosing a broader extraction or editing workflow.
