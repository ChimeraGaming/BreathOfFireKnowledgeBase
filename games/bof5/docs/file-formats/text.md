# [50740] Message Banks and Control Operands

The Bozos' text runtime documents the USA `SLUS-20499 v1.00` message path and adds translation support around it. Original RAM layouts, the port's JSON notation and its added storage must be kept separate. The following is source review, not a message-bank extraction or game test.

## [50741] Message IDs choose a bank and entry

The source identifies `Mess_adrs_get` at EE `0x00147D20`. For its sixteen-bit message IDs, the upper four bits select a bank and the lower twelve select an entry in a u16-offset table.

| ID bank | Loaded RAM layout described by the source |
| --- | --- |
| `0` | Scene-text table at `0x01EAD000`, retained across areas until the next story-text load |
| `1` through `A` | Common block at `0x01150000`; u32 bank-table offset at block `+4 * bank` |
| `B`, `C` | Extra block at `0x01160000`; u16 table offsets at block `+4` and `+8` respectively |
| `D` | Table beginning at `0x01160000` itself |

Within a table, the u16 values are byte offsets relative to that table. The common banks cover shared phrases, items, weapons, armor, shields, key items, skills, abilities, battle text and area names. Enemy names follow a [different record path](../scripting/actors.md). [Source commentary, `keyOf` and `dumpBlocks`][runtime].

## [50742] Zero bytes can be parameters

The runtime's `parameters` helper supplies the operand lengths below. A zero operand is data; only a zero reached as the next control/character byte ends the message. Splitting the raw stream on every zero would truncate valid messages.

| Control bytes | Operand bytes per control |
| --- | --- |
| `03`, `05`, `06`, `0A`, `0F`, `16` | 1 |
| `0D`, `10`, `11`, `14`, `15`, `17` | 2 |
| `07` | 3 |
| Other values in this helper | 0 |

The accompanying comments identify `01` as a line end, `02` as the next box, `03` as a color control, `07` as speaker settings and `13` as a pause. The table documents this reader's recognized operand counts; it does not invent meanings for the remaining controls or prove that every unfamiliar value is valid. [`parameters`, `message` and file comments][runtime].

## [50743] Translation notation is a host format

The port writes translations as UTF-8 JSON. It represents a line end as an escaped newline and other non-character bytes as hexadecimal groups in braces. `fromText` turns those into game-font bytes, uses font-compatible substitutions where needed, and appends two zero bytes. Its second zero is a guard for the host reader, not evidence that every original message requires a two-byte terminator.

Likewise, the runtime's `0x20000..0xEFFFF` translation arena and `0x2000` reader-length guard are host choices. They do not establish original allocator ranges or original message-size limits. The source distinguishes the USA font's ordinary `0x20..0x7A` character widths from added handling for accented Latin-1 glyphs. This is not a claim that the original USA strings are UTF-8. [`fromText`, arena constants and font comments][runtime]; [translation documentation][translations].

## [50744] Raw EMI slices and compressed entries

The existing [archive readers](index.md#50701) return declared payload slices. That behavior alone does not show that every EMI entry is uncompressed. The Bozos' runtime notes explicitly describe original `cd_move_emi` staging compressed entries at EE `0x01DAD000` before expansion, and name the compression family as `lz77`. Their concrete example is a player-model load through `Pl_file_load_req` at `0x00163280`.

This establishes a documented compressed-data path, not its bitstream variant. Token flags, back-reference widths, length encoding, expanded-size source and malformed-stream behavior are not specified by that note. No independently inspected standalone decoder is identified here. Do not substitute a guessed LZ77/LZSS variant or call a raw-entry extractor a universal decompressor. [Runtime research notes][notes]; [model-load hook commentary][port].

## [50745] European importer checks and bank pointers

At `d8a149b`, `translations` first requires the filename `SLES_514.96` in its case-normalized file list. This check identifies an expected input name; it does not hash the donor executable or establish every European revision's compatibility. [`translations`][importer].

The extra block's B/C bank offsets are read at `+4/+8`, with the low bit cleared before use. A resulting zero skips that bank. The low bit's original meaning is not identified. Each output language must contain the `system` and `extra` keys; this does not validate every message. [`table` and `translations`][importer].

Scene records use `setdefault`: the first encountered block for a canonical scene name is kept. Later copies are not compared or merged. The importer's exact language-flag dictionary selects German, French, Spanish and Italian, leaving English out of that export loop. This reader's output alone cannot establish that repeated scene copies are identical. [`archive` and `translations`][importer].

[Archives and modules](index.md) | [Enemy record links](../scripting/actors.md) | [Master index](../master-index.md)

[runtime]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_text.cpp
[translations]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/TRANSLATIONS.md
[notes]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md
[port]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_port.cpp
[importer]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/tools/bofdq_text_import.py
