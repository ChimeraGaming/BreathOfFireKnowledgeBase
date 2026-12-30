# [30702] EMI Containers

An EMI file is a table followed by aligned payloads. The table tells the loader how to handle each payload; the filename alone does not identify the payload's format. This description follows the USA PlayStation `SLUS-00422` reconstruction at commit `b88c9bb` and the inspected upstream parser at `70d1009`.

## [30703] Scope and byte order

Multi-byte header and directory fields are little-endian. The recovered `EMIArchiveHeader` and `EMITocEntry` declarations assert their sizes and field positions. The upstream wiki reports the same layout across 880 USA archives. That corpus result is attributed upstream evidence, not a corpus read performed by this knowledge base. [Source: recovered EMI declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/sys/emi.h).

## [30704] Header

| File offset | Size | Type | Meaning |
| --- | ---: | --- | --- |
| `0x00` | 4 | `u32` | Number of table rows |
| `0x04` | 4 | `u32` | Version word; upstream observes `1` in the USA corpus |
| `0x08` | 8 | bytes | ASCII signature `MATH_TBL` |

The fixed header is `0x10` bytes. Directory rows begin immediately after it. The signature identifies the container structure; it does not prove the game, region, revision, file provenance or payload safety.

## [30705] Directory rows

Each row occupies `0x10` bytes. Row `i` begins at `0x10 + i * 0x10`.

| Offset within row | Size | Type | Meaning |
| --- | ---: | --- | --- |
| `0x00` | 4 | `u32` | Stored payload length in bytes |
| `0x04` | 4 | `u32` | Type-dependent load argument |
| `0x08` | 4 | `u32` | Cached first payload word |
| `0x0C` | 2 | `u16` | Loader entry type |
| `0x0E` | 2 | `u16` | Padding word; USA corpus value `0x2E2E` |

The load argument is a CPU destination for some types, a packed GPU upload descriptor for type 3, and a bank selector for several sound-related types. Label it **load argument** until the entry type has been interpreted. The cached word is not an archive checksum. [Source: `EMITocEntry`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/sys/emi.h).

## [30706] Payload offsets

The first payload begins at file offset `0x800`. Later payload offsets are derived from earlier lengths; the directory does not store a separate file offset.

```text
alignment = 0x800
offset[0] = alignment
end[i] = offset[i] + stored_size[i]
offset[i + 1] = round_up(end[i], alignment)
```

Here `round_up` returns the smallest multiple of `0x800` greater than or equal to its argument. If a payload already ends at a boundary, the next payload starts there. A zero-length entry does not consume another sector solely because it has a directory row.

For a synthetic example, lengths `5` and `3` place payloads at `0x800` and `0x1000`; the second ends at `0x1003`. These numbers describe a test fixture, not game data.

The header and complete directory must fit before `0x800`. With a 16-byte header and 16-byte rows, at most 127 rows fit this layout. This is a container-layout limit for the described profile, not a universal limit on game resources or a claim that an expanded loader could never use another format. [Source: inspected `Archive::read_table`](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/emi/src/emi.rs).

## [30707] Entry types

| Type | Loader operation | Load-argument interpretation |
| ---: | --- | --- |
| 0 | Copy stored bytes to RAM | CPU destination; bytes may be code or data |
| 1 | Queue decompression and copy the decoded result | CPU destination of decoded bytes |
| 2 | Compressed-entry handler | Defined by the loader; no USA directory occurrence reported upstream |
| 3 | Upload raw graphics to VRAM | Packed upload descriptor, not a CPU pointer |
| 6 | Load a VAB header | Bank selector |
| 7 | Load a VAB body | Bank selector |
| 8 | Load a bank's sound-effect cue table | Bank selector |
| 9 | Sequence-side copy | Destination is taken from the bank state; no USA directory occurrence reported upstream |
| 10 | Load a sequence package | Destination is taken from the bank state |

Values 4 and 5 are internal loader states rather than observed USA table entry types. A structural inspector can still report an unknown type numerically without executing it. The local format documentation does not require decoding or playing any audio. [Source: entry and loader-state declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/sys/emi.h), [upstream container observations](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/emi.md).

## [30708] Structural checks and USA-profile checks

These checks answer different questions:

| Check | Interpretation |
| --- | --- |
| Fewer than 16 bytes | Truncated fixed header |
| Wrong eight-byte signature | Unsupported container structure |
| Table end past the input or first sector | Invalid count or truncated directory |
| Payload end past the input | Invalid length or truncated payload |
| Arithmetic outside the implementation's safe integer range | Unsafe derived range; reject before allocation or slicing |
| Version differs from 1 | Unsupported USA profile; do not silently certify another version |
| Row padding differs from `0x2E2E` | Deviation from the reported USA profile |
| Unexpected type, fill or trailing bytes | Needs explanation; not proof of corruption by itself |

The upstream generic parser checks header, signature, table and payload bounds. Its parse function preserves the version word but does not reject a non-1 version, padding differences, cached-word differences or trailing bytes. That acceptance policy is distinct from both the reported corpus profile and the original loader's behavior.

The wiki reports `0x2E` fill between the directory and first payload, `0x5F` between payloads, and exact end-of-file after the final payload for the USA corpus. Keep these observations distinct from the minimum structure needed to enumerate entries. [Sources: parser bounds](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/emi/src/emi.rs), [reported fill profile](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/emi.md).

## [30709] Finding a map payload

The [compression reference](compression.md) follows the type-1 stream separately from packed-image LZSS. The same type number can belong to a different enclosing record.

For the documented USA area archives, locate the type-0 payload whose load argument is `0x80104000`. The role follows the destination and archive context, not one universal row number. AREA archives have several directory shapes, so hardcoding a map to a particular row can select another resource. [Area representation](../maps/representation.md) describes the separate map, grid, actor, animation and encounter blocks.

The runtime address is not the file offset. First derive the payload's archive-relative range from the directory; then interpret the bytes inside that range. An area archive may also contain executable code, graphics and sound data. An inspector must enumerate them without loading them into the host process or executing any entry.

## [30710] Source and reuse boundaries

The recovered declaration file belongs to the decompilation's contributor-licensed source. The Tools tree has conflicting license markers: the generic EMI source says `SPDX-License-Identifier: MIT`, while the same revision's crate `LICENSE` contains `LicenseRef-MITNC-1.0`. That source marker is not sufficient evidence for importing the implementation under ordinary MIT terms. This chapter describes factual layout observations and copies no parser code. [Inspected crate license](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/emi/LICENSE).

No retail archive was parsed during the source research behind this chapter. Source review establishes the inspected declarations and parser branches; it does not establish an independent retail compatibility result. See [known limitations](../limitations/index.md).
