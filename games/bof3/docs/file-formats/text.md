# [30740] Message Banks and Text Editing

Scope: USA PlayStation text readers and editing source at the pins linked below. Brisma's tool also advertises PSP support, but that is not evidence that every regional table, font or executable string shares the USA layout. No dialogue dump, original font or game file is included.

## [30741] Slots, distinct messages and end pointers

The [basic table layout](../scripting/index.md#32008) uses little-endian `u16` offsets. BOF3 Tools keeps two lists: distinct message spans in offset order, and a slot map identifying which span each message ID uses. Its parser sorts and deduplicates offsets before deciding the span boundaries. A span ends at the next distinct offset, not at the first zero byte. [Offset reader and builder][offsets].

For example, the illustrative bytes `05 00 41 00` contain a zero color operand, the letter A and a later end code. Splitting at every `00` would lose that structure. [Control-byte codec][codec].

The parser requires the first message to begin at the directory's byte length. A slot pointing exactly to the payload end becomes `None`; it is not an extra empty message. The builder writes that slot as the final end offset and rejects a table whose end exceeds 65,535 bytes.

The exporter checks that rebuilding produces the original payload before exporting. It records every slot reaching a message and uses the first slot in its `message[N]` label. An export's row number, message ID and byte offset are therefore different values. These are the existing tool's checks, not a round-trip run performed here. [Message export/import][messages].

## [30742] More than one bank

Brisma's `count_multi_text` recognizes an initial little-endian word of 8 as its two-bank case. `dump_text` then treats the first two `u32` values as bank starts; each bank has its own `u16` message directory. Other input takes the single-bank path. Its reinserter writes the outer bank offsets and aligns intermediate banks to four bytes. This is the tool's supported recognition rule, not a complete discovery algorithm for every executable or text resource. [Brisma's implementation][brisma].

The same code distinguishes zero placeholders after a decreasing-pointer tail from empty decoded strings. Replacing either with a newly appended ordinary string changes its directory behavior. BOF3 Tools' slot-map model and Brisma's JSON form are not interchangeable file formats.

## [30743] Storage limits depend on the destination

BOF3 Tools' generic offset builder has the `u16` ceiling above. Its area-message builder applies a tighter `0xA000`-byte ceiling: the table loads at `0x80010000`, before the resource table at `0x8001A000`. [Area-message limit][messages].

Brisma's packing code separately lists known neighboring addresses, including a `0x6000` interval for battle text at `0x8001A000`. Unknown destinations return no known ceiling from that helper. An unchanged archive length or valid pointer width alone does not establish enough free RAM for longer translated text. [Destination helper and packer][brisma].

## [30744] Markup names are tool-specific

All three inspected codecs agree on several common bytes, but their exported labels differ:

| Byte | BOF3 Tools markup | Brisma markup | Consumer detail |
| --- | --- | --- | --- |
| `0x02` | `PAGE` | `CLEAR` | Field message script enters its page state |
| `0x03` | `GOTO` | `PLAYER` | Field script inserts the current leader's name |
| `0x07` plus operand | `VAR` | `ITEM` | Field script selects a 32-byte text-variable row |
| `0x0D`, `0x0E` | `NOP0D`, `NOP0E` | Labels differ | Message drawing sets/clears its animated-stream flag |
| `0x10`, `0x11` | `STYLE10`, `WAIT` | `FAST`, `END_FAST` | Field script toggles its no-input-wait flag |

The table compares source-defined labels; it does not define one universal markup language. In particular, an editor's `ITEM` label does not make every `0x07` operand a direct item-table index. The game-side reader uses a variable-string slot. [Tools codec][codec]; [Brisma codec][brisma]; [field script and drawing consumers][runtime].

`0x14` also enters a choice state and reads more control information from the following bytes. A codec's one-byte operand tag does not fully explain the choice state's layout. Preserve the surrounding bank, control bytes and reader context.

## [30745] Punctuation and preservation differences

Red Herring's earlier III punctuation maps label `0x8D` as ampersand and `0x90` as a quote. The later tools codec uses fullwidth comma for `0x8D` and `BACKSPACE` for `0x90`. These labels need font and consumer context; they are not proof of a regional executable change. [Red Herring's extractor][herring]; [later codec][codec].

In `UI_MessageDrawScript`, `0x90` moves X back one glyph width only when X equals the line's starting X. The routine then still draws that byte and advances X normally. It does not simply erase an earlier character. This can explain a placement effect alongside a character interpretation, without establishing the appearance of every localized font cell. [Message drawer][runtime].

The tools codec retains unknown bytes as `RAW` tags and treats message, name and ordinary ASCII modes separately. Name fields still have their own padding and width rules; see the [village nickname writers](../fairy-village/jobs-and-names.md#31863). A decoded preview can lose distinctions that matter when writing the original bytes back.

## [30746] Existing tools and remaining work

Red Herring's **Breath of Fire Text Editor** has separate III and IV processing paths. Its III extractor searches for the text-load destination `0x80010000` unless an entry index is supplied. The MIT-licensed source credits Red Herring. The selected table and encoding still need the correct game/version context. [Extractor][herring]; [project and license](https://github.com/glitch-in-the-herring/bof-text-editor/tree/7b8147b274a79e2f1038731c3cadc53d56337a2e).

Remaining gaps include all nested-bank variants, localized glyph meanings, every choice/formatting operand and retail edit compatibility. Existing codec checks describe their implementations; no translated game, edited bank or external application was run here.

[File formats](index.md) | [Text rendering](../assets/index.md#31008) | [Tools](../tools/index.md)

[offsets]: https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/text/offsets.rs
[messages]: https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-formats/src/message/table.rs
[codec]: https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/bof3-emi/src/text/codec.rs
[brisma]: https://github.com/brisma/bof3-translation-tool/blob/52aaa92255d4e25f61e8bcff5bdf83ff444305c5/bof3tool.py
[herring]: https://github.com/glitch-in-the-herring/bof-text-editor/blob/7b8147b274a79e2f1038731c3cadc53d56337a2e/bof_text_editor/extractor.py
[runtime]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/ui/message/ui_message.c
