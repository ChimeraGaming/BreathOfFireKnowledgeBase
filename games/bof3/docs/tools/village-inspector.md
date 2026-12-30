# [2230] Village State Inspector

Inspect Fairy Village fields using the documented US PlayStation source layout. Selected bytes stay in this browser. The reader does not change files, repair checksums or upload data.

## [2231] Input and report

Choose either a raw `0x10B0`-byte `SaveData` payload or the source-defined `0x12B0`-byte single save-file frame. Whole memory cards, padded exports, emulator wrappers, PSP saves and other regions are unsupported. File size and an `SC` header do not identify the game or revision.

<noscript><p>This inspector requires JavaScript. The command-line version below uses the same reader.</p></noscript>
<form id="village-inspector">
<label for="village-file">Local payload or single save-file frame</label><input id="village-file" type="file">
<label for="village-format">Input format</label><select id="village-format"><option value="">Choose the exact format</option><option value="payload">Raw SaveData payload - 0x10B0 bytes</option><option value="save-frame">Single save-file frame - 0x12B0 bytes</option></select>
<label for="village-release">Declared source layout</label><select id="village-release"><option value="psx-us-slus-00422">US PlayStation SLUS-00422</option></select>
<div><button type="submit">Inspect village state</button> <button type="reset">Clear</button></div>
</form>
<p id="village-status" role="status" aria-live="polite">Loading the local inspector...</p>
<section id="village-results" hidden aria-label="Village inspection results">
<dl class="record-fields"><dt>Active job records</dt><dd id="village-population"></dd><dt>Food stock</dt><dd id="village-foodStock"></dd><dt>Culture</dt><dd id="village-culture"></dd><dt>Battle count</dt><dd id="village-battleCount"></dd><dt>Checksum</dt><dd id="village-checksum"></dd></dl>
<h3>Warnings</h3><ul id="village-warnings"></ul>
<details><summary>Job records - all 60 rows</summary><div class="table-scroll" tabindex="0" role="region" aria-label="Saved village job records"><table><thead><tr><th scope="col">Row</th><th scope="col">Activity</th><th scope="col">Assignment</th><th scope="col">Record state</th><th scope="col">Copy byte</th><th scope="col">Anchor</th></tr></thead><tbody id="village-jobs"></tbody></table></div></details>
<details><summary>Rooms - 8 records</summary><div class="table-scroll" tabindex="0" role="region" aria-label="Saved village room records"><table><thead><tr><th scope="col">Room</th><th scope="col">Type</th><th scope="col">Subtype</th><th scope="col">Style</th><th scope="col">Level</th><th scope="col">Anchor</th></tr></thead><tbody id="village-rooms"></tbody></table></div></details>
<label for="village-json">Complete metadata report (select to copy)</label><textarea id="village-json" readonly rows="12" spellcheck="false"></textarea>
</section>
<script type="module" src="../apps/village-inspector/app.mjs"></script>

## [2232] Read the fields

Population is counted from active job records. The header field named `fairy_count` is shown as **food stock**, following its code and UI consumers. Normal upkeep caps population at 20; the save has 60 possible job/name rows. All rows remain in the report. Names are five raw bytes per row, without an unverified text decoder. See the [state layout](../fairy-village/state.md) and [mechanics](../fairy-village/mechanics.md).

Checksum agreement checks the source-defined byte sum, keeping its low 16 bits. It does not establish authenticity or gameplay validity. A mismatch is reported without repair.

## [2233] Command-line use

With Node.js 24, run from the repository root:

```text
node scripts/inspect-village.mjs --help
node scripts/inspect-village.mjs PATH/payload.dat --format payload --release psx-us-slus-00422
node scripts/inspect-village.mjs PATH/single-save.dat --format save-frame --release psx-us-slus-00422 --json NEW-REPORT.json
```

Supply your own extracted input. An optional report must be a new file at a different path; existing files are never overwritten. Keep private inputs and reports outside the repository or under the ignored `.local/` directory.

## [2234] Validation limits

Synthetic tests cover sizes, releases, formats, frame signatures, field offsets, checksums, unusual states, determinism and input preservation. The file wrapper rejects missing format/release declarations and mismatched sizes before reading bytes. Command-line tests also check new-report creation, refusal to overwrite existing outputs or the input, and errors for unsupported files and options.

No original save or whole memory card was tested. This is a read-only state inspector, not a save editor or village simulation. Retail comparison and cross-version research remain separate work. Browser interaction tests are defined for the local form; their execution status belongs in the [validation report](../research/validation.md).
