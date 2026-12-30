# [41230] Healing Amounts and Dragon State

Red Herring's USA PlayStation notes at `f66873128e54f778d429f16bf950e93d4c0e6964` preserve selected healing instructions and spell profiles. Field HP writes, battle pending changes and dragon-state bits are different consumers. No battle, game file or source implementation was run.

## [41231] Field healing adds a base amount after division

The fragment at RAM `0x801AB228` reads spell power `P` from byte `+3` of its current record and the caster's Wisdom from unsigned halfword `+0x48` of the selected character record. For ordinary nonnegative values without multiplication overflow, its amount is:

    healing amount = 10 * P + floor(10 * P * Wisdom / 100)

Power 20 and Wisdom 50 therefore produce 300 before later target constraints. This is a derived example. The shown sequence does not read the battle target's holy-resistance byte. [Field instructions][healing], [resistance distinction][resistance].

Helper `0x801AB4AC` reads target HP at `+0x14` and effective maximum HP at `+0x38`. It has a branch for equality, then a displayed addition/store and call to `0x801AB0CC`. Intervening instructions and the latter helper's body are omitted. This does not establish the full-HP return value, final clamp or every field-heal eligibility check.

## [41232] Battle profiles keep power and sequela separate

The note describes four-byte profiles with multiplier at `+0` and power at `+2`. These are spell-overlay records, not the field record's `+3` power. Selected profiles have four consecutive rows with multipliers `100,110,130,25`. [Layout][profile], [entries][heal][rejuvenate][restore][rest].

| Profile | Power | First profile RAM | `BIN/BMAGIC/MAGIC044.EMI` offset |
| --- | ---: | --- | --- |
| Heal | 20 | `0x801EA0E8` | `0x170E8` |
| Rejuvenate | 40 | `0x801EA0F8` | `0x170F8` |
| Restore | 120 | `0x801EA108` | `0x17108` |
| Rest, HP part | 5 | `0x801EA118` | `0x17118` |
| Rest, AP part | 1 | `0x801EA128` | `0x17128` |

Each following row is four bytes later. Rest's separate AP profile does not prove that every later AP consumer matches HP handling. The third sequela's 25 is retained rather than replaced with an assumed increasing bonus.

The general profile note suggests any negative signed power may mean full healing. The displayed battle entry instead reads an **unsigned** byte and compares it with exactly `0xFF`. That comparison does not prove equivalent behavior for `0x80..0xFE`; the full-heal branch body is omitted. [Profile interpretation][profile], [entry at `0x801D9D2C`][healing].

## [41233] Battle healing has staged resistance readers

The ordinary path builds power times ten, applies the holy in-a-row factor `100 + 20 * level`, then the caster's `100 + Wisdom` term with division by 100. The displayed selector keeps level zero for a zero stored counter, otherwise taking counter minus one. Later readers use target magic-resistance byte `+0x28` and holy-resistance byte `+0x2E` in the selected work record. These are not persistent character-status offsets. [Battle instructions][healing], [combo context](combos.md#41281).

The magic factor table at RAM `0x801E5140` uses `lbu`; the holy factor table at `0x801E5148` uses index times two and `lh`. Signed holy factors can reverse the pending change's sign. The separate resistance note lists holy healing grades 0/1 as negative factors, grade 2 as zero, grade 5 as 100 and grade 7 as 300. Ordinary damage resistance uses another table. [Readers][healing], [tables][resistance].

Both resistance readers have special grade-1 branches whose bodies are absent. Together with the omitted full-heal path, this prevents an unconditional formula for every spell and target.

## [41234] Negative pending changes need signed rounding

At `0x801D4758` the calculation negates its result. Later instructions read the profile's sequela multiplier, multiply the pending change and divide by 100 with high-product shifts and sign correction before storing at change-work `+0x0C`. For representable intermediates, this signed division truncates toward zero. [Final stages][healing].

A pending value of -3 and multiplier 110 therefore produce -3 at that division, rather than mathematical floor's -4. This illustrates instruction arithmetic only. The note's floor notation and short Python sketch are not a complete equivalent: the sketch also omits displayed in-a-row scaling, final sequela and negative-change convention. Earlier signed products and missing branches need full callers. A pending-change store is not the final HP write.

## [41235] The provisional healing-state byte uses masks

The author's provisional "healability" byte is combatant `+0x1A3`, name-relative `+0x107` or modified-stat-relative `+0x6F`. Transformation fragment `0x801E7200` reads it, ORs with 3 and stores it. This sets two bits while preserving others; it does not assign the entire byte to 3. [Original state note][state].

The fragment at `0x801D3014` ANDs with `0xFD`, clearing bit 1, and stores at `+0x1A3` in the branch delay slot. Reversion fragment `0x801C08B0` clears bit 0 with `0xFE`. Values 3 then 1 assume other bits were initially clear. The note also identifies a mask `0x11` permission test without displaying its complete caller.

These `MAGIC211.EMI` transformation and battle-world reversion locations are overlay-specific, not save offsets or every healing restriction. Full eligibility readers, full-heal handling, final HP/AP clamps, crop timing, armor-trigger scheduling and regional/PC equivalents remain open.

[Combat](index.md) | [Status and regeneration](status.md) | [Guard and KO recovery](recovery.md) | [Armor consumers](../items/armor-consumers.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[healing]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/Healing%20Spells/Healing%20Spells.md
[profile]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/Healing%20Spells/Heal%20Data.md
[heal]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/Healing%20Spells/Heal.md
[rejuvenate]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/Healing%20Spells/Rejuvenate.md
[restore]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/Healing%20Spells/Restore.md
[rest]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/Healing%20Spells/Rest.md
[resistance]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Resistance.md
[state]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Healability.md
