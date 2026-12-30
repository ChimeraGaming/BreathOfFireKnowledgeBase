# [51940] Memory Cards, ECC and Save Payloads

Dragon Quarter save offsets need a named byte origin. A raw PS2 memory-card image, a directory entry, a file extracted from that directory and a live EE structure are different representations. The Bozos' existing `ps2mc.py` helper documents one container implementation; Lucasifium's table documents a separate raw payload.

## [51941] Physical card pages

The inspected helper uses 512 data bytes plus 16 spare bytes per physical page, a 528-byte stride. `Card.page(n)` returns only the data portion. A logical save-file offset therefore cannot be converted to a physical image offset by adding a constant: spare areas, FAT chains and directory allocation intervene.

The constructor recognizes the `Sony PS2 Memory Card Format ` prefix and reads little-endian superblock fields with `<4H6I` at page-data `+0x28`. It obtains cluster size from page length times pages per cluster, then follows the indirect FAT tables and allocated chains. These are the helper's supported formatted-card conventions, not proof that it safely accepts every malformed or differently formatted card. [`Card`, `page`, `fat_location` and `chain`][card].

## [51942] ECC protects the page layer

`page_ecc` computes three parity bytes for each 128-byte quarter of a data page. The four groups produce twelve ECC bytes; the helper adds four zero spare bytes to fill the sixteen-byte spare area. `write_page` writes both data and the regenerated spare bytes.

Its `check` command compares stored twelve-byte ECC areas with recomputed values, skipping areas that are entirely `FF` or entirely zero. It reports differences; this branch does not repair them. This is page error detection/correction metadata, not a Dragon Quarter payload checksum or cryptographic authentication. [`ecc128`, `page_ecc`, `write_page` and `check`][card].

## [51943] Extracted files have another origin

The helper's `extract` branch traverses a named save directory and copies its file data according to each entry's recorded length. It also emits raw directory-entry dumps. Directory metadata and spare ECC bytes are not the same thing as the [raw `0x7F20`-byte payload](index.md#51901) recognized by Lucasifium's table.

That table declares no game-specific checksum rule. Card ECC does not settle whether the game has an additional payload check, which fields it covers, or how a complete directory is validated. Exact regional file sets, payload-to-`Save_work` serialization and original save/load comparisons remain unresolved. [Container helper][card]; [raw-save table][table]; [table parser][reader].

## [51944] Provenance and use limits

The helper's opening notice credits `TLOTR_TTA_Recomp`'s `build/scratch` as its origin and identifies its directory-timestamp adaptation in the Dragon Quarter repository. It is a generic PS2-card helper used by The Bozos, not an original Dragon Quarter card-format discovery or a replacement for game-specific save research. No card, private save or game executable was processed for this documentation. [Original notice][card].

[Save data](index.md) | [Runtime state](../scripting/index.md) | [Master index](../master-index.md)

[card]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/pcsx2/ps2mc.py
[table]: https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_dragon_quarter.txt
[reader]: https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables.rs
