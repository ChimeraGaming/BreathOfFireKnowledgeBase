# [40740] Text Banks and Control Bytes

Red Herring's text editor and plaught-armor's US PlayStation research describe different parts of IV's text path: stored pointer tables, encoded messages and the original drawing routines. The details below are source observations, not an independent extraction or edit test.

Contents: [lookup](#40741), [controls](#40742), [writer](#40743), [limits](#40744).

## [40741] Message IDs and pointer origins

plaught-armor identifies `MESSAGE_TEXT` at US RAM `0x8014C0DC`. The documented lookup splits an ID into `bank = id >> 13` and `entry = id & 0xFFF`. These expressions leave bit 12 unexplained; it should not be assigned a meaning by assuming a conventional contiguous bitfield.

| Bank | Documented lookup origin |
| --- | --- |
| 0 | Map-text base `0x80010000`, plus a u16 table offset |
| 1, 3 | A base word reached through `0x80010000` |
| 2 | Table at `0x80017000` |
| 4 | Table at `0x801EB000` |

The same notes distinguish `TEXT_DRAW` at `0x80140B2C`, whose control dispatch table is at `0x80138948`, from `DIALOGUE_DRAW` at `0x8014C464`, whose table is at `0x80138A40`. A menu-label reader and a dialogue reader need not accept every code identically. [Pinned US text and UI notes][ui].

Red Herring's `extractor` selects an EMI text entry by its destination bytes for `0x80010000`, or an explicit directory index. Its IV path walks little-endian u16 pointer intervals. Repeated pointers become aliases in the editor's intermediate notation. The separate double-pointer parser constructs an outer u16 table and inner u16 tables with local origins. A bank therefore cannot always be treated as one flat table of absolute file pointers. [Extractor][extractor]; [nested-table writer][double].

## [40742] Selected encoded controls

These are IV mappings in Red Herring's extractor and parser. Operand lengths exclude the control byte. The bracketed macro names used by that editor are a text representation, not bytes from the original game.

| Byte | Following bytes | Interpretation in the inspected editor |
| --- | --- | --- |
| `00` | Context-dependent | Message end at a pointer boundary; earlier zero bytes receive separate handling |
| `01` | 0 | New line |
| `02` | 0 | New text box/page |
| `04` | 1 | Party-member substitution |
| `05` | 1 | Color selection |
| `06` | 0 | End color selection |
| `07` | 1 | Placeholder |
| `09` | 2 | Inventory/name substitution |
| `0C` | 1 | Box position and visibility |
| `10` | 1 | Typing mode |
| `15` | 1 | Symbol/button selection |
| `16` | 1 | Duration |
| `17` | 2 | Portrait fields; `FF FF` clears the portrait |
| `18`, `19` | 2 each | Reference controls, retained as separate macro types |

The selection branch recognizes the four-byte pattern `14 operand 0C packed-position/count`. This is a particular recognized form, not proof that every byte `14` starts the same structure. Ordinary printable bytes, special symbols and control operands also need separate handling. III's space and control mappings must not be substituted for IV's. [IV extraction branches][extractor]; [IV macro writer][parser].

## [40743] Pointer tables and sector padding in the editor

The ordinary IV `Processor` defaults to a 512-byte pointer-table area and writes little-endian u16 offsets relative to that text block. Its configurable pointer-table size is masked to sixteen bits. It returns the unrounded text length separately from a buffer padded with byte `0x5F` to a 2048-byte sector boundary.

Those are editor output rules. They do not establish that every original bank has a 512-byte table, that arbitrary growth is safe, or that sixteen-bit truncation is a valid overflow policy for a new writer. The [EMI directory](index.md#40702), available space, nested origins and consumers still matter. [Ordinary writer][parser]; [double-pointer writer][double].

## [40744] Source-visible round-trip gaps

Two concrete implementation details prevent a blanket lossless-round-trip claim at the inspected editor pin:

- The IV extractor's typing branch tests the control byte `0x10` modulo two instead of its following operand. It consequently emits the same typing mode for both operand parities.
- The IV parsers' unknown-byte macro applies `% 255`; an argument of `0xFF` consequently becomes `0x00` rather than remaining `0xFF`.

These observations concern the tool's source, not an original-game encoding restriction. No extracted dialogue was republished and no text bank was rebuilt or loaded. Exact Japanese character coverage, all control meanings and regional differences remain open. [Extractor][extractor]; [ordinary parser][parser]; [nested parser][double].

[File formats](index.md) | [Existing development tools](../tools/index.md) | [Master index](../master-index.md)

[ui]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/text-and-ui.md
[extractor]: https://github.com/glitch-in-the-herring/bof-text-editor/blob/7b8147b274a79e2f1038731c3cadc53d56337a2e/bof_text_editor/extractor.py
[parser]: https://github.com/glitch-in-the-herring/bof-text-editor/blob/7b8147b274a79e2f1038731c3cadc53d56337a2e/bof_text_editor/parser4.py
[double]: https://github.com/glitch-in-the-herring/bof-text-editor/blob/7b8147b274a79e2f1038731c3cadc53d56337a2e/bof_text_editor/parser4_double_pointer.py
