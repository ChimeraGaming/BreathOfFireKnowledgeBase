# [1900] Save Data

This chapter describes the inspected US PlayStation source layout. A game payload, one save-file frame, an allocated memory-card block export and a whole memory-card image are different inputs. Do not apply an offset from one to another without resolving that container.

## [1901] Layouts and sizes

| Representation | Source size | What it means here |
| --- | ---: | --- |
| `SaveData` payload | `0x10B0` bytes | Persistent game-state structure |
| Single save-file frame | `0x12B0` bytes | Source frame with the payload beginning at `0x200` |
| Resident save work image | `0x1E00` bytes | Work buffer; not interchangeable with either file length above |
| Whole card or emulator wrapper | Not parsed by this project | Requires directory/block or wrapper interpretation first |

The single frame starts with an `SC` header. This header is not proof of game identity, region or executable revision. Its presence and a matching length are structural checks only. Sources: [save constants and assertions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save.h), [SaveData fields](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h), [frame header writer](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/09/save_card.c).

## [1902] Checksums

The inspected writer sums the `0x10B0` payload bytes with its checksum halfword treated as zero, then stores the low 16 bits. The checksum halfword is at payload `0x70`, equivalent to `0x270` in the single frame. The load path performs its own agreement check. Sources: [save writer](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_save_slots.c), [load validation](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_load_game.c).

Checksum agreement is not authentication or proof that the game's state is valid. The local inspector reports agreement and retains unusual values. It never rewrites the checksum or original file.

## [1903] Village state

The shared battle counter is at payload `0x754`. Village timers begin at `0xCD0`, jobs at `0xCF0`, room storage at `0xED0`, and saved names at `0xF10`. These are byte offsets within the payload, not memory-card offsets or RAM addresses. The [village state reference](../fairy-village/state.md) gives field types, strides, source-name conflicts and exact consumers.

The 60 possible job/name rows differ from normal active population. Food stock must not be read as population simply because a header field is named `fairy_count`.

## [1904] Read-only tools

Use the [village state inspector](../tools/village-inspector.md) to examine a declared payload or single frame in the browser or through Node.js. The browser does not upload selected bytes. The CLI creates a new metadata report only when requested; existing output files cannot be overwritten.

The [resource directory](../resources/index.md) also documents an existing save editor and historical tools. Their container support, licenses and exact release coverage differ. Source recognition of a serial is not proof of every revision's compatibility.

## [1905] Remaining checks

No original saves were supplied for this work. Synthetic fixtures test parser behavior, not original-game save/load or compatibility with arbitrary `.mcr`, `.vmp`, `.psv` and emulator exports. Nickname encoding, full inventory/character interpretation, whole-card allocation, regional differences and PSP formats require separate evidence and fixtures.

Preserve originals. Do not publish private saves or proprietary game data as documentation fixtures. See [version coverage](../releases/index.md), [source findings](../research/index.md#2502), and [limitations](../limitations/index.md).
