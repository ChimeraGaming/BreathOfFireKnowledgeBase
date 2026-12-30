# [41960] Save Command and Autosave Boundaries

This page follows plaught-armor's existing USA PS1 port helpers at `8906ac0`. Saving anywhere and autosaving are port options. The [original builder](origins.md) is reused, but the scheduling, temporary state copies and card destination below belong to the port. No save or port was executed here. [`save.odin`][save].

## [41961] The menu hook is limited to two callers

The camp menu enables Save where `AREA_KIND` returns 1. The source identifies two return addresses in SGAMEN: `0x801AA40C` when confirming and `0x801AB668` when drawing the enabled/disabled command.

`map_kind` first calls the previous function. With the option enabled, it substitutes 1 only for these two callers; it preserves other callers and already-allowed results. This matters because [encounter eligibility](../maps/encounters.md#40962) also uses `AREA_KIND`. Globally forcing a map kind is not equivalent to this source-defined menu option. [`map_kind`][save].

## [41962] Autosave counts continuous control on a map

After the original field tick, the helper requires field mode, leader object `0x80116FB0` state byte `+4` equal to 1, and a non-`0xFFFF` field map. It records the current map and vblank counter when control begins, then requires at least 30 vblanks of continuous control before saving a map different from `saved_map`.

Losing control resets `control_on`; a changed map begins another settling interval. The comparison uses map ID, not section, distance or elapsed wall-clock seconds. While autosave is disabled, the current map is marked saved, so enabling it waits for a later map. [`field_tick`, `AUTOSAVE_SETTLE`][save].

## [41963] Failed writes affect retry behavior

`field_tick` assigns `saved_map` before calling `autosave`. The write helper reports a failed `card_write_file` and returns without clearing that value. Source-derived consequence: remaining on that same map does not immediately retry solely because the write failed. A later different map can trigger another attempt.

The destination is card slot 2, with the configured one-based save number converted to zero-based filename digits. This is the helper's policy, not a retail autosave feature or a promise that all card files are preserved under every failure. [`field_tick`, `autosave`][save].

## [41964] Building preserves selected state

`build_save` copies the SAVE overlay slot, game region and save-screen slot byte, then calls `SAVE_BUILD` at `0x801ACB44`. After supplying the icon and integrity byte, it copies the result out and restores those saved regions plus general registers, HI and LO.

This is the explicit restoration set. It does not establish a complete CPU/device checkpoint, transaction or independently proven absence of all side effects. [`build_save`][save].

## [41965] File and card origins still differ

The generated file has the [documented `0x180` header and game-region origin](origins.md#41921). Installing it into a card needs directory allocation and a block location, covered in [Raw Saves and PS1 Cards](cards.md). Neither path explains the older note's `+0x106` reference or establishes current Steam/GOG interoperability.

[Save Data](index.md) | [Existing ports](../native-ports/index.md) | [Master index](../master-index.md)

[save]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/save.odin
