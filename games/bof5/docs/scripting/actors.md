# [52040] Enemy Records, Status Copies and Battle Units

The Bozos' USA text runtime links three different enemy representations while translating names. Its comments and `enemyName` reader provide selected offsets for `SLUS-20499 v1.00`; they do not define every actor field or a complete battle engine.

## [52041] Three record types

| Representation | Size | USA EE origin / selected fields |
| --- | --- | --- |
| Loaded common enemy definitions | `0xF8` bytes | 97 records at `0x0116A000`; first 24 bytes hold the name |
| Loaded boss definitions | `0xF8` bytes | 40 records at `0x01FE1000`; first 24 bytes hold the name |
| Live enemy status pool (`Em_status_w`) | `0x118` bytes | Base `0x007CF9C0`; reader considers 20 records |
| Enemy battle-unit pool (`Bem_w`) | `0x220` bytes | Base `0x0054F3A0`; reader considers 10 records; status pointer at `+0x16C`, u8 definition number at `+0x176` |

The constants describe distinct pools and record types. Twenty status records do not establish twenty active enemies; ten unit records do not establish a party size. The eight-bit definition number is not a pointer. The source associates original `Emdat_ptr_get` with EE `0x01058B70`. [Record comments and constants][text].

The [party AP reader](../combat/ap-and-turns.md#51242) names a separate `0x1C0`-byte party-unit pool. Do not extend this enemy reader's `0x220` stride to all battle units.

## [52042] Recovering the definition behind a copied name

`enemyName` first normalizes an EE pointer with mask `0x01FFFFFF`. If it points exactly to the start of a status record in the inspected pool, the reader searches battle units for a matching status pointer. The byte at EE `0x00550EE8` chooses the common or boss definition table.

It then accepts the unit's definition number only when it is within that table and the definition's first 24 bytes still match the copied status name. A unit left over from an earlier battle is not enough evidence on its own. When that association fails, the translation path retains the original name rather than assigning a guessed enemy identity. [`enemyName`][text].

## [52043] Name consumers and remaining fields

The source identifies `Get_iname_str` at EE `0x001682B0` for name lookup, `Str_n_copy` at `0x00137360` for copying a name into message storage, and `Winprint_str` at `0x001375E0` for the battle panel's copied name. The port hooks those consumers to provide a translated string.

This is useful evidence for identity and copy lifetime, not a full definition of AI, position, target state, collision, inventory or serialization. A `0x118` live status stride also does not by itself connect this enemy pool to the raw-save character records that happen to use that stride. No such equivalence is inferred. [Consumer comments and name reader][text]; [separate save coordinates](../save-data/index.md#51904).

[Events and runtime state](index.md) | [Motion consumers](../graphics/motion.md) | [Android snapshot reader](../maps/tracking.md) | [Message banks](../file-formats/text.md) | [Master index](../master-index.md)

[text]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_text.cpp
