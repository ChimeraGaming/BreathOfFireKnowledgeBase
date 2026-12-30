# [11900] Save Data

Lucasifium's Universal Save Editor has distinct SNES and GBA tables. The following is a source interpretation of those tables and their parser, not a tested save-compatibility claim.

[Scope](#11901) | [Layouts](#11902) | [Checksums](#11903) | [Gaps](#11904) | [Save states and live party records](states.md)

## [11901] Source and scope

Pinned sources: [SNES table](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire.txt), [GBA table](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables/breath_of_fire_gba.txt), [table parser](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/tables.rs). Its [SNES](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/data/games/breath-of-fire-snes-emulator-saves.toml) and [GBA](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/data/games/breath-of-fire-gba-emulator-saves.toml) screens expose three slots with gold and character statistics.

The format declarations do not identify regions or executable revisions. They target plain battery-save data, not arbitrary emulator save states. File lengths below are accepted editor inputs, not independently measured cartridge capacities.

## [11902] Separate layouts

All listed offsets are hexadecimal and relative to a slot unless stated otherwise. Values are little-endian: neither game table enables the parser's `!big` mode.

| Field | SNES table | GBA table |
| --- | --- | --- |
| Accepted whole-file sizes | `0x2000` | `0x8000` or `0x10000` |
| Slot spacing and count | `0xA00`, three slots | `0xA00`, three slots |
| Recognition text | `CAPCOM!!` at +`0x02` | `CAPCOM` at +`0x29E` |
| Gold | +`0x20`, unsigned 24-bit | +`0x20`, unsigned 32-bit |
| First character | +`0x1C0` | +`0x24` |
| Character stride | `0x40` | `0x3C` |
| Second copy | +`0x500`, length `0x500` | Same declaration |

Both tables enumerate eight character positions. Within each record, level is an unsigned byte at +`0x0A`; HP/max HP/AP/max AP are unsigned 16-bit values at +`0x0C/0x0E/0x10/0x12`; experience is unsigned 24-bit at +`0x14`.

Those HP/AP names reproduce the table labels. A separate state reader assigns maximum/current in the reverse order, with corroborating live-reader evidence. The [field-label comparison](states.md#11924) preserves that unresolved persistent-layout conflict; it must not be silently treated as a regional difference.

## [11903] Checksums and copies

The parser treats the range end as exclusive.

| Table | Stored sum | Bytes included |
| --- | --- | --- |
| SNES | unsigned 16-bit at slot +0 | `[0x02, 0x500)` |
| GBA | unsigned 32-bit at slot +0 | `[0x04, 0x4FB)` |

These are byte sums. The parser writes the result at the declared width. Its `!copy` rule preserves an initially matching duplicate after an edit; this does not establish the retail engine's recovery priority when copies disagree. A slot must pass recognition and checksum checks to be treated as populated by this consumer.

## [11904] Remaining save questions

Those editor tables leave inventory, quest bits, map state and most record fields undescribed. The [live inventory readers](../items/index.md#11301) and [event-flag groups](../scripting/index.md#12002) use separate RAM locations; no direct save-file mapping is inferred from them. Fuindin's [state-reader research](states.md) adds live/persistent record matching and a reported dragon mask. Regional compatibility, blank-save variants and inconsistent-copy behavior remain untested. StanHash's European GBA [`SRAM_V111` routines](https://github.com/StanHash/bof_old/blob/600557b156ab34ecdd998de96742546a632a70e8/src/agbsram.c) establish a bytewise storage interface, but do not independently verify this editor's layout.

[Version cautions](../versions/index.md) | [Technical specifications](../technical/index.md) | [Tools](../tools/index.md) | [Master index](../master-index.md)
