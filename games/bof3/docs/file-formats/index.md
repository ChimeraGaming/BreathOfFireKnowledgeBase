# [30700] File Formats

This chapter records file layouts with a named game release and precise source locations. A CPU load address, an archive-relative byte offset, and a disc sector are different values.

## [30701] Format index

| Format or data block | Documentation | Current scope |
| --- | --- | --- |
| EMI archive header, directory and payload boundaries | [EMI containers](emi.md) | PlayStation USA `SLUS-00422`; source-defined structure and upstream retail observations |
| Area map bundle, terrain, descriptors and record regions | [Area representation](../maps/representation.md) | Source-defined layout at runtime destination `0x80104000` |
| Area actor and animation tables | [Actors and scripts](../maps/representation.md#30911) | Separate blocks in the area archive; animation streams are distinct from event logic |
| Message slots, nested banks and encoding differences | [Message banks](text.md) | Source-defined table preservation, destination limits and tool-specific markup |
| Type-1 EMI and packed-image streams | [Compression](compression.md) | Distinct LZ77 and LZSS consumers, output lengths and source/model boundaries |

The [resource directory](../resources/index.md) identifies existing parsers and editors. Their source availability, reuse license, documented coverage and executed tests are separate questions. The [tool comparison](../tools/comparison.md) explains the overlap between Studio, the command-line tools and PixelNavigator.

No game payload is distributed with these descriptions. Input preservation and range validation are relevant comparison criteria for existing tools. Format observations from one release must not be silently applied to another localization or to PSP.
