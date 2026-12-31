# [50700] Archives, Modules and Text

These layouts follow the existing Dragon Quarter source readers by The Bozos. They are not copied from Breath of Fire III's EMI format. Shared extensions do not establish identical records.

## [50701] EMI archive header

The inspected readers take a little-endian entry count at file offset `0x00` and the first payload position at `0x04`. The eight bytes beginning at `0x08` are described as an archive name. Directory entries begin at `0x10` and have a `0x10`-byte stride. [Preparation reader][prepare]; [text reader][text].

| Offset within entry | Width | Reader interpretation |
| --- | --- | --- |
| `+0x00` | `u32` | Payload byte length |
| `+0x04` | `u16` | Stored sector count |
| `+0x06` | `u16` | Kind/flags, interpreted by the consumer |
| `+0x08` | `u32` | Destination/load address |
| `+0x0C` | `u32` | Not interpreted by the inspected text reader |

The text reader advances to the next payload by `sector_count * 0x800`, while returning only the declared byte length. Its `<IIII` read combines the sector count and flags into one word; the preparation reader separates them with `<IHHI`. Ignoring that split would mistake flags for more sectors. A four-field prose summary does not settle the final word's meaning. [Both reader implementations][text]; [module scan][prepare].

## [50702] MWo3 overlay representation

The module scanner recognizes `MWo3` at a payload start and reads load address, text size, data size and BSS size from the module header. Its header name occupies `0x20..0x3F`. The scanner's retained identity is `0x40` bytes, while the wrapper maps a `0x80`-byte module prefix before executable code.

The wrapper adds `0x40` to the stored text-size field to obtain its image-relative text endpoint. It places the initial executable entry at load address plus `0x80` and can extend uncertain text boundaries. Its conditional constructor branch has an unresolved relationship to V's scanner trimming; the [module reference](modules.md) explains that limitation and the symbol/registration pipeline. These conventions belong to this reader and module variant. [Scanner][prepare]; [wrapper and provenance][wrap].

## [50703] Text blocks and messages

The USA text exporter identifies common text at destination `0x01150000`, extra banks at `0x01160000`, and scene text at `0x01EAD000`. The common block holds bank-table pointers; message tables use little-endian `u16` offsets relative to their table. The first offset also gives the table's byte length.

Messages end at a zero byte interpreted with control-code operand lengths. Control parameters cannot be treated as independent terminators. Enemy names are separate: the reader takes 24 name bytes from each `0xF8`-byte enemy record at the named enemy and boss destinations. [Text-export implementation][text].

## [50704] European languages and pictured text

The source comments identify European entry flags `0x0200` English, `0x0300` German, `0x0400` French, `0x0600` Spanish and `0x0700` Italian. The importer's language dictionary selects only the four non-English languages for export to the USA text-bank IDs. Its character handling uses Latin-1 with a special `0xB1` mapping to `œ`; this is not plain UTF-8 or unmodified Latin-1 throughout.

Some captions and ending subtitles are stored as pictures. A message-table exporter does not cover every visible word. The importer delegates those to a separate picture path. No original dialogue, font sheet or caption image is redistributed here. [European importer][importer]; [DHverso's documented translation scope][translation].

## [50705] Unresolved layouts

The [message/control reference](text.md) adds exact recognized operand lengths and a documented compressed-entry staging path. [GS transfers and texture state](gs-textures.md) describe loaded-image handling rather than a complete archive image format. The LZ77 bitstream variant, complete entry-flag meanings, model and animation records, collision, navigation, effects and audio-bank layouts remain incomplete. The inspected code readers are evidence for their own paths, not proof that every malformed or unfamiliar archive is safely accepted.

[Resource loading and cache state](loading-state.md) separates shared staging storage, the retained spell-archive number, an added invalidation hook and reported transfer chunks.

[prepare]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_prepare.py
[wrap]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/wrap_elf.py
[text]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_text_export.py
[importer]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_text_import.py
[translation]: https://github.com/dhverso/breath-of-fire-5-ps2-ptbr/blob/10cd5eace391b411114832bf423156620c9ee9e8/README.md
