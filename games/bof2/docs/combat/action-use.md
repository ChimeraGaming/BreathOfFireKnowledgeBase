# [21250] Battle Spell Costs and Item Reservations

Selected original USA SNES consumers from rages4calm's disassembly at `4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe`. Work offsets below are relative to the actor selected in Y unless stated otherwise. A menu check, a reserved item and an applied effect are different stages.

Contents: [replacement gate](#21251), [AP subtraction](#21252), [effect setup](#21253), [reservation](#21254), [refund decision](#21255), [cleanup](#21256), [effect selection](#21257), [limits](#21258).

## [21251] Execution can replace the selected spell

`code_020A45` copies actor `+$6F` to work byte `$43` and actor `+$6E` to `$42` before an indexed dispatch. The spell entry `code_020A7F` indexes the chosen sixteen-byte spell row through `code_0242A1`. [Entry and dispatch](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1519).

If row byte `+$0E & $7F` is zero and actor byte `+$6C & $20` is nonzero, execution substitutes spell ID `$3B`, indexes its row and skips the AP-subtraction block. If either condition is absent, it proceeds to the cost path. No complete status-bit naming scheme or global exemption table is inferred from this one gate. [Exact replacement branch](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1558).

This is later execution evidence. The [menu's castability checks](spell-records.md#21263) do not establish that a previously selected spell will still execute unchanged.

## [21252] Ordinary AP cost is a word, with a special maximum value

At `loc_020A9E`, the accumulator becomes sixteen-bit. The routine loads maximum AP at `+$4E`. If that word equals `$FFFF`, it branches directly to the current-AP store and writes `$FFFF` to `+$4C`; it does not simply preserve the previous current value. [Original subtraction and store](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1573).

Otherwise, it subtracts the spell row's sixteen-bit cost at `+8` from current AP. A result whose sign bit is set causes substitution of spell ID `$09` and a zero current-AP result. The new ID is indexed before later effect setup. The precise source operation is:

    if max_AP == 65535:
        current_AP = 65535
    else:
        remainder = (current_AP - stored_cost) modulo 65536
        if remainder has bit 15 set:
            selected_spell = 9
            remainder = 0
        current_AP = remainder

The test uses the sign bit, not the subtraction's unsigned borrow. This distinction matters for abnormal words outside ordinary stat ranges. It also does not mean every special effect pays this cost: [dragon handlers](magic-damage.md#21286) have their own AP clearing. KWhazit's spell research separately identifies ID `$09` as the internal insufficient-AP effect. [Original branch](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1573), [KWhazit's ordered spell list](https://kwhazit.ucoz.net/trans/BoF2/magic.html).

## [21253] Effect setup uses the resulting row

At `loc_020AC5`, byte `+$0C` of the resulting spell row is copied to work `$4A`. Row `+$0D` bit 0 together with global `$0098` bit `$20` can set `$0E65 = 1`. Later, row `+$0B` bit 7 sets work `$2D` bit `$10`. [Setup sequence](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1593).

Thus a failure replacement can change the metadata passed onward, not just the displayed name. These stores alone do not establish every effect, visual flag meaning or final HP result. The same entry calls `code_02C36D` with A = `$0E` and sets the returned work block's `+$2B` byte to 6; the item path below sets that byte to 10. These are local setup values, not a complete battle-state enumeration.

## [21254] An item is reserved before its effect

`code_0241A1` records the selected bag-byte offset from work `$0E/$0F` into actor `+$89/$8A`, then decrements the bag entry's high byte at WRAM `$7E:5061 + offset`. This occurs before the later item-use entry. [Reservation writer](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L9560).

The [packed inventory format](../items/index.md#21301) places quantity in that byte's low nibble. This instruction decrements the whole byte; normal selection validity and count handling must therefore stay separate from interpreting arbitrary malformed entries. The recorded value is a bag offset, not an item ID or absolute address.

## [21255] The later item path decides whether to restore the count

`code_020AFD` reads the reserved offset as a sixteen-bit value. A set sign bit skips its bag access. For an accepted offset, it examines `$7E:5061 + offset`:

| Condition | Count handling at this entry |
| --- | --- |
| High byte has either bit in `$30` set | Increment the high byte, restoring the reservation |
| Both bits clear | Read item-row byte `+$0E` and call `code_0064A6` |
| That helper returns zero | Increment the high byte |
| That helper returns nonzero | Leave the earlier decrement in place |

Both paths then set actor reservation word `+$89` to `$FFFF`. A decrement followed by an increment is therefore not two uses; it can represent reservation followed by retention. [Original item-use branches](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1623).

This gives item-row byte `+$0E` a probability-control role on this path, rather than a universal meaning of damage power. The [chance helper](../maps/encounter-steps.md#20943) accepts values with either top bit set immediately; lower values select bit rows. Interpreting N below 64 as N/64 requires the stated uniform-draw assumption. The actual random distribution and all item rows were not measured here.

## [21256] Other cleanup paths can return a reservation

At `loc_020400`, actor action byte `+$6E == $06` is cleared, and a nonnegative reserved offset causes one high-byte increment followed by setting the reservation to `$FFFF`. This is a separate restoration path from item execution. [Selected-actor cleanup](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L615).

At `loc_020C97`, another cleanup loop visits the four work blocks `$1000, $10A0, $1140, $11E0`. For a nonzero block-start byte and a reservation unequal to `$FFFF`, it restores one high-byte count and clears that reservation. It then calls `code_03B613`, the bag cleanup that removes zero-count entries. [Four-block loop and bag cleanup](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1865), [inventory cleanup](../items/index.md#21301).

The sign test in the selected-actor path and equality test in the four-block loop are different predicates. Neither establishes safe behavior for an arbitrary invalid offset. [Additional callers](action-outcomes.md) now distinguish backtracking, next-round setup, whole-round handling and outcome continuations without assigning every visible result.

## [21257] Item effect selection is another step

After clearing the reservation, `code_020AFD` uses work item ID `$43` to select effect value `$4A`. IDs `$5C-$B2` use item-row `+$0F & $1F`; IDs at least `$B3` leave the initially cleared value on this branch. Below `$5C`, ordinary IDs use the same low-five-bit lookup, with two explicit exceptions:

| Item ID | Selected value |
| --- | --- |
| `$35` | `Random() & 3` selects one of 1, 4, 8, 2, in that table order |
| `$3C` | `$40` |

These are IDs and selector values in this consumer, not item names or independently measured probabilities. A uniform two-bit draw would give four equal choices for `$35`; uniformity was not tested. [Original selector and four-byte table](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1643).

## [21258] Remaining questions

Complete action dispatch, status names/producers, every reservation caller, item-specific break rates, full selector-to-effect mappings and field/GBA/regional equivalents remain open. Ordinary cost deduction, special-effect AP drains and displayed cost are documented separately. No original game, save or upstream runtime was used.

The original disassembly and its findings are credited to rages4calm and contributors. KWhazit's complementary spell research explicitly credits Ben Siron's technical background; selected original Handbook sections are now readable through a [separately credited preservation](action-outcomes.md#21216), but are not substituted for an instruction trace.

[Combat index](index.md) | [Spell records](spell-records.md) | [Magic and dragon AP](magic-damage.md) | [Recovery](recovery.md) | [Items](../items/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
