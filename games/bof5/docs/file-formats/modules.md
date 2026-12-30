# [50760] Module Images, Symbols and Registration

The Bozos' USA `SLUS-20499 v1.00` preparation code at `d96abd4` converts selected MWo3 entries into host recompiler inputs. The original module image, generated ELF metadata and runtime dispatch identity have different purposes. No original module, executable or generated game code was downloaded or processed here.

## [50761] Header fields and address origins

The selected little-endian header accesses are:

| Module offset | Interpretation in the Dragon Quarter preparation path |
| --- | --- |
| `+0x00` | `MWo3` signature |
| `+0x08` | u32 load address |
| `+0x0C` | u32 stored text size; wrapper adds `0x40` to obtain an image-relative endpoint |
| `+0x10` | u32 data size |
| `+0x14` | u32 BSS size |
| `+0x18` | u32 end address checked by the scanner |
| `+0x20..+0x3F` | Module name bytes |
| `+0x80` | Initial code/ELF entry position in the wrapper |

`find_modules` checks `end == load + 0x40 + stored_text + data_size`, then takes that header-derived image span. It separately advances EMI payloads using their stored sector counts. An EMI byte length, a padded sector span, a header-relative size and a RAM endpoint must not be treated as one value. [Scanner][prepare]; [wrapper origins][wrap].

## [50762] Generated sections and executable extents

`wrap` emits a little-endian ELF32 MIPS file, with entry `load + 0x80`. Its `.modhdr` covers the first `0x80` image bytes, `.text` begins at `+0x80`, and `.bss` is NOBITS storage after the selected file image. The program header distinguishes file size from file size plus BSS. ELF32 here describes the container; it does not rename the R5900 target architecture.

The text endpoint is not taken blindly from the stored size. `header_text_end` scans beyond an uncertain end for a return sequence, and `text_end` recognizes selected return tails and sixteen-byte adjusting-thunk forms. This is the wrapper's code/data classification method, not a complete disassembly or a guarantee that all executable bytes follow those patterns. [Section construction, `header_text_end` and `text_end`][wrap].

The normal preparation path copies ELF flags from the checked USA executable at ELF `+0x24`. The wrapper's standalone default is inherited from another target; that default does not establish another Dragon Quarter release's flags or compatibility. [`main` in preparation][prepare]; [standalone flags option][wrap].

## [50763] Constructor handling has an unresolved pipeline boundary

The generic wrapper has an optional `ctor_code_range` branch. It reads header `+0x18/+0x1C` as table start/end addresses and can split data into `.init` and `.ctors` when the pointers and bounds fit.

That conditional capability must be distinguished from the V scanner's selected input. Let N be its trimmed image size. Its accepted header relation gives `word18 - load = N`. A nonempty constructor range would require `word1C > word18`, while the helper also requires `word1C - load <= N`. Those conditions cannot both hold for that trimmed image.

This is a source-level disagreement between the generic helper's interpretation and the V scanner's trimming rule. It does not prove that retail Dragon Quarter has no constructors or identify the original meaning of every header word. Actual V constructor coverage and full header semantics remain unverified; `.ctors` support must not be advertised solely because the branch exists. [Scanner span][prepare]; [constructor guard and conditional sections][wrap].

## [50764] Retained symbols are selected metadata

`elf_symbols` reads sixteen-byte ELF32 symbol records. Preparation selects nonempty `STT_FUNC` entries associated with named `.bin` sections, subtracts the original section address and groups them by module stem. When multiple names share an offset, the larger recorded size is retained.

After wrapping, the tool includes a candidate only when its start lies in an executable output section and its reported tail matches selected return/jump forms. It then writes symbol/string tables for that generated ELF. These checks select named candidates; they do not compare every function body instruction or establish a decompilation matching percentage. The printed kept/available symbol counts measure that filter. [Symbol parsing and retention loop][prepare].

## [50765] Shared slots and active identities

The registration generator checks prepared load/end pairs against these ranges:

| Host registration slot | Module family in its comments |
| --- | --- |
| `0x01000000..0x010C0000` | Main battle/test modules |
| `0x010C0000..0x01140000` | Common and magic modules |
| `0x01140000..0x01150000` | Area modules |

These are generator slot bounds, not a universal MWo3 capacity rule. Preparation retains a 64-byte identity, while the wrapper maps a `0x80`-byte header. The generator uses that identity to select functions only while the corresponding bytes occupy the shared slot. It does not make two same-address modules one executable or turn symbol counts into gameplay coverage. [Identity extraction][prepare]; [slot checks and `registerModules` generation][generator].

The load address must be below the slot's upper bound; the generated module end may equal that bound. These checks do not cover every malformed image condition. [Generator predicates][generator].

## [50766] Wrapper provenance and remaining work

The V wrapper credits Onimusha_Recomp, whose wrapper credits VP2S_Recomp. The inspected Onimusha source explicitly distinguishes its `+0x40` text-size origin from VP2S's module-start origin. Sharing `MWo3` does not establish identical size conventions. Both inspected upstream licenses credit The Bozos and their respective contributors under MIT; linked game content remains outside those terms. [Onimusha wrapper][oni]; [VP2S wrapper][vp]; [Onimusha notice][oni-license]; [VP2S notice][vp-license].

Unresolved work includes original V constructor/header interpretation, complete relocation and initialization behavior, every executable extent, regional modules and full malformed-input handling. No new wrapper, loader or original-file converter is supplied by this guide.

[Archives and text](index.md) | [Native-port scope](../native-ports/index.md) | [Technical reference](../technical/index.md) | [Master index](../master-index.md)

[prepare]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_prepare.py
[wrap]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/wrap_elf.py
[generator]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_modules_gen.py
[oni]: https://github.com/TheBozos/Onimusha_Recomp/blob/0cd7aef45b246a3381f010c45834318cd49c4788/tools/wrap_elf.py
[vp]: https://github.com/TheBozos/VP2S_Recomp/blob/6beec53bef2f70c3693b6a0c7152744c519b7eeb/tools/wrap_elf.py
[oni-license]: https://github.com/TheBozos/Onimusha_Recomp/blob/0cd7aef45b246a3381f010c45834318cd49c4788/LICENSE
[vp-license]: https://github.com/TheBozos/VP2S_Recomp/blob/6beec53bef2f70c3693b6a0c7152744c519b7eeb/LICENSE
