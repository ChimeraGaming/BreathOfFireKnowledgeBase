# [41900] Save Data

Existing IV save readers agree on several useful fields. The layout below describes a complete individual save, including its header. It is not an offset map for an entire memory card.

Contents: [containers](#41901), [character records](#41902), [inventory](#41903), [checksum](#41904), [reader limits](#41905), [unresolved offsets](#41906).

## [41901] Individual saves and memory cards

| Representation | Size or identifier in inspected source | Evidence |
| --- | --- | --- |
| Individual IV save | 0x1880 bytes, including 0x180-byte header | Odin notes and Universal Save Editor |
| Individual PS1 block | 0x2000 bytes accepted by the Rust IV module | Universal Save Editor |
| Whole card used by Odin port | Raw 128 KiB .mcd; two separate slot files | Odin notes |
| Windows save filename | BOF4-<NN>.DAT | Rust game definition and Odin notes |
| US card filename | BASLUS-01324BOF4<NN>US; NN is save number minus one | Odin notes |

A whole card includes its own directory and block allocation. It cannot be treated as the same bytes as an individual save starting at offset zero. Emulator states and port checkpoints are also distinct from ordinary game saves.

Sources: [plaught-armor's save notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md), [Lucasifium's IV module](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/bof4.rs) and [PC game definition](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/data/games/breath-of-fire-iv.toml). The shared layout is documented by existing projects; every original PC/GOG/Steam revision has not been independently tested.

## [41902] Character record layout

Both [Red Herring's reader](https://github.com/glitch-in-the-herring/bof4-save-editor/blob/456c6d67a1aa887f214eb9ccff58ab0ae3ce0155/src/utils/loaders/loadCharacters.ts) and [Universal Save Editor](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/bof4.rs) use seven records starting at complete-save +0x180, each 0x98 bytes long. For record index i, its start is 0x180 + i * 0x98. Seven stored records do not mean seven active party slots.

The selected fields below are relative to one record. Multibyte values in the inspected Rust parser are little-endian.

| Record offset | Width | Interpretation in readers |
| --- | --- | --- |
| +0x00 | Six bytes read | Character name bytes |
| +0x0A | u8 | Level |
| +0x0C | u32 | Experience |
| +0x14 | u32 | Current HP |
| +0x18 | u32 | Current AP |
| +0x38 | u32 | Current maximum HP |
| +0x3C | u32 | Current maximum AP |
| +0x5C | u32 | Base/true maximum HP |
| +0x60 | u32 | Base/true maximum AP |
| +0x64 | u16 | CP |
| +0x66 | u16 | Power |
| +0x68 | u16 | Defense |
| +0x6A | u16 | Agility |
| +0x6C | u16 | Wisdom |

This is a selected field map, not a claim that the other bytes are unused. Red Herring's source also exposes equipment, spells, learned skills, master and resistance fields. Follow the original source for those definitions rather than applying an invented universal character structure.

A u16 or u32 storage width does not determine the engine's valid stat cap. Universal Save Editor's editing ranges are UI policy. Its ASCII-name check also does not document Japanese name encoding.

The [growth reference](../combat/rewards.md#41296) separately identifies US level-up consumers and their documented row fields and caps.

## [41903] Currency and inventory

The [Rust module](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/bof4.rs) reads Zenny as a little-endian u32 at complete-save +0x5B4. Four categories start at +0x5CC and use a 0x200-byte stride: items, weapons, armor and accessories. It exposes 128 pairs of one-byte item ID and one-byte quantity in each category.

The exposed pair data covers 0x100 bytes of each stride. Red Herring's [active/inactive inventory note](inventory.md) assigns the second half to the inactive inventory and agrees with the documented save-builder correspondence. The catalog arrays in a tool describe its supported names and choices, not proof that every numerical ID is valid in every game release.

No complete item table was copied. Original name/layout research is credited to Red Herring in the [upstream third-party notices](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/THIRD_PARTY_NOTICES.md).

## [41904] Save integrity byte

Both the [Red Herring checksum function](https://github.com/glitch-in-the-herring/bof4-save-editor/blob/456c6d67a1aa887f214eb9ccff58ab0ae3ce0155/src/utils/memcard.ts) and [Lucasifium's sum function](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/bof4.rs) use XOR of bytes from +0x0000 through +0x184E inclusive. The result is stored at +0x184F:

    stored_check_byte = XOR(save bytes before 0x184F)

This is an error-detection byte, not cryptographic authentication. The last part of a 0x1880-byte file lies after this covered range; the formula does not establish meanings or integrity checks for those remaining bytes.

This guide documents the existing algorithm. No save was repaired, changed or loaded into the game. Use an [existing editor](../tools/index.md#42204) with a preserved original and verify its exact input support.

## [41905] Reader behavior and compatibility

Universal Save Editor's IV detection checks accepted length, the SC prefix, the XOR byte, seven printable nonempty names and levels from 1 to 99. These are that reader's detection conditions, not proof that every other file is invalid game data. Its format module takes one save/block; whole-card support is separate container handling. [Source: looks and name](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/bof4.rs).

Red Herring's main-branch card code recognizes MC and includes US/PAL identifier strings. The inspected check compares each character against the corresponding character of either string; it does not require one complete identifier match. Source existence therefore does not establish strict card validation, full regional compatibility or a safe round-trip. [Source: memcard.ts](https://github.com/glitch-in-the-herring/bof4-save-editor/blob/456c6d67a1aa887f214eb9ccff58ab0ae3ce0155/src/utils/memcard.ts).

Tony Hedstrom's [PC save-editor listing](https://codehut.gshi.org/BoF4PC.html) separately states that Steam in-game testing remains outstanding. Avoid transferring successful-looking parser fields to a claim that any editor is verified on all current Windows releases.

## [41906] Unresolved offsets and state fields

The [game-builder follow-up](origins.md) now identifies the original save-building entry point and derives several RAM/file correspondences. It supports the complete-file origin while retaining the older note's unexplained offset.

Red Herring's [Field Party Data note](https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Field%20Party%20Data.md) gives a RAM base of 0x8011A94C and a save reference of +0x106. The complete-file readers above use +0x180. The reference origin or possible note error is unresolved, so these values are retained separately. File offsets must not be turned into RAM addresses by assuming an unverified constant.

plaught-armor's [disc-file notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md) additionally identify resume fields at complete-save +0x180 +0xE75 (section byte), +0xE76 (u16 map ID), and +0xE78 (two u16 tile coordinates). These are documentary source findings, not an independently tested warp format. Story flags, all checks, text encodings and revision differences still need their original call sites or controlled observations.

Related: [save command and autosave](operations.md), [raw saves and PS1 cards](cards.md), [game versions](../releases/index.md), [file formats](../file-formats/index.md), [research findings](../research/index.md#42502).

[Return to the master index](../master-index.md)
