# [41980] Raw Saves and PS1 Cards

plaught-armor's `save-to-mcd` source at `8906ac0` installs one IV raw save into a PS1 card image. The table below distinguishes its input, allocation and checks from a native save/load test. General card fields are cross-checked against Martin Korth's PSX-SPX documentation and contributors, stable pin `6d7d1bc`. No card was created or modified. [Converter source][converter], [card specification][spec].

## [41981] A raw save fits inside a larger block

| Representation | Source-defined extent |
| --- | --- |
| IV raw file | `0x1880` bytes |
| Allocated card data block | `0x2000` bytes |
| Complete raw card | `0x20000` bytes |
| Card directory frame | `0x80` bytes |

The converter records a one-block file size of `0x2000`, copies the raw file at the selected block's start and zero-fills its remaining `0x780` bytes. Thus a directory length of `0x2000` and a useful IV raw input of `0x1880` are different, compatible statements within this tool. [`save_to_mcd_main`][converter].

## [41982] Name selection is not block numbering

Accepted user save numbers are 1-15. They form `BASLUS-01324BOF4%02dUS` using number minus one. The converter first searches directory frames 1-15 for an exact first-block state `0x51` and matching name; that entry must report exactly one `0x2000`-byte block. Otherwise it chooses the first entry whose state masked with `0xF0` equals `0xA0`.

A chosen save number can therefore occupy a different card block number. The name's USA convention and the source comment about Windows `BOF4-NN.DAT` are not proof of every PC revision, storefront or regional filename. [`free_block`, `dir_name`, file comments][converter].

## [41983] Two integrity layers have different spans

The raw IV XOR byte is [complete-file `+0x184F`](index.md#41904). Separately, `seal` writes a card frame's byte `+0x7F` as XOR of that frame's first `0x7F` bytes. Directory fields include state at `+0`, allocated size at `+4`, next-block link at `+8` and filename at `+0x0A`; `0xFFFF` marks the last/only block.

PSX-SPX describes a card header beginning `MC`, directory frames in block zero and fifteen data blocks. This general filesystem layer does not establish IV's payload layout or regional compatibility. [`seal`, `put_dir`][converter], [Memory Card Data Format][spec].

## [41984] Input checks are narrower than full validation

The converter checks raw length and IV XOR, then card length and `MC` prefix. It does not first verify every directory checksum, multi-block chain or broken-sector record. Its first-free-entry policy is a tool implementation, not a format rule that every valid card should be rewritten this way.

It writes a `.tmp` path before renaming it to the destination. Source ordering alone does not establish crash recovery, atomic replacement on every host or malformed-card safety. No round trip was tested. [`save_to_mcd_main`, `free_block`][converter].

## [41985] A separate browser editor has a narrower claim

[John's Save Editors][john] advertises a PC IV editor for currency and selected stats of the first three characters. Its page reports a PC-save check by the author, while PS1 card-image input remains untested there. It does not identify the PC storefront/revision.

The [About page][john-about] says saves are processed on the site's server and retains all rights to its site and field maps. No file was uploaded or edited for this guide, and no implementation repository or reuse license was established. Keep this claim separate from the inspected converter and other [save editors](../tools/index.md#42204).

[Save operations](operations.md) | [Payload origins](origins.md) | [Master index](../master-index.md)

[converter]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/tools/save_to_mcd.odin
[spec]: https://github.com/psx-spx/psx-spx.github.io/blob/6d7d1bc106a7e0b616b0330fe58401ab1ba57f0f/docs/controllersandmemorycards.md#memory-card-data-format
[john]: https://johnssaveeditors.com/games/breath-of-fire-iv/
[john-about]: https://johnssaveeditors.com/about.html
