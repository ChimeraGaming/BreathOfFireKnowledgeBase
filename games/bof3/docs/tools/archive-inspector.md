# [2216] Read-Only EMI Inspector

The local inspector lists an EMI archive's directory and payload ranges. It reads a file supplied by the user and produces metadata. It does not extract, decompress, render, execute or play payloads, and it does not modify the input.

The implementation is original project code based on the factual [EMI layout](../file-formats/emi.md) and the recovered [`include/sys/emi.h`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/sys/emi.h) declarations. It does not copy the upstream Tools parser whose license markers conflict.

## [2217] Run the command

Install Node.js 24. From the repository root:

```text
node scripts/inspect-emi.mjs --help
node scripts/inspect-emi.mjs PATH/AREA007.EMI
node scripts/inspect-emi.mjs PATH/AREA007.EMI --json NEW-REPORT.json --game-version psx-us-slus-00422
node scripts/inspect-emi.mjs PATH/AREA007.EMI --strict-profile
```

`PATH/AREA007.EMI` stands for an archive from the user's own files. No such retail fixture is bundled. Commands were exercised with synthetic archives; compatibility with a supplied original AREA archive remains untested.

| Argument | Behavior |
| --- | --- |
| `INPUT.EMI` | Required input path; the signature and structure matter, not its extension |
| `--json NEW-REPORT.json` | Create a new metadata report; an existing file is never overwritten |
| `--game-version psx-us-slus-00422` | Label the caller-declared USA PlayStation reference |
| `--strict-profile` | Reject an archive when an implemented profile warning is present |
| `--help` | Show usage without reading an archive |

Without `--json`, JSON metadata is printed to standard output. The default game-version label is `unknown`; the header does not prove region or revision. Other game-version labels and EMI format versions other than 1 are rejected. Success returns exit status 0; invalid arguments, unsupported inputs and file errors return 1.

The report output must differ from the input. Its parent directory must already exist. Preserve original archives outside this repository and keep local reports out of commits when they contain private file information.

## [2218] Read the report

For every entry, the report gives the directory-row offset, derived payload offset/end, stored size, type, type-dependent load argument, cached first word, cached-word comparison and row padding. All offsets are byte offsets within the archive. A CPU destination is reported as a numeric load argument, not dereferenced on the host.

The type describes a loader operation. For the documented USA AREA layout, a type-0 entry with load argument `0x80104000` is the map-bundle candidate. That address does not make every type-0 entry a map, and a generic archive report does not establish that the selected payload renders correctly. See [area representation](../maps/representation.md).

The tool rejects truncated headers/directories/payloads, bad signatures, unsupported versions, and directories that do not fit before the first `0x800`-byte payload sector. This layout permits at most 127 rows. The independent **128 MiB input cap is a local tool limit**, not a discovered game-engine restriction.

Profile warnings cover row padding, cached-word differences, empty entries, unknown directory types, directory/inter-entry fill and trailing bytes. `--strict-profile` promotes these implemented warnings to an error. It is not complete proof that every byte matches the upstream USA corpus: defined but unobserved entry types, semantic bank relationships and original-game compatibility require additional evidence. Without strict mode, a warning-bearing report can still be useful for investigation.

## [2219] Validation and limits

Synthetic tests cover little-endian fields, exact sector boundaries, 127-row directories, zero/short payloads, ArrayBuffer/DataView/Buffer slices, every truncated prefix of a test archive, deterministic mutation cases and input preservation. CLI tests check metadata output, new report creation, rejection of existing/same-input outputs, invalid arguments and regular-file requirements.

These tests establish behavior of this inspector on its fixtures. No retail archive, original disc, PSP file, decompression result or rendered map was compared for this tool. Do not present a successful metadata parse as a faithful map viewer, validated editor export or game-file repair.
