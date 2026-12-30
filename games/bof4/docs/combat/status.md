# [41240] Poison, Regeneration and Status Rates

These notes consolidate Red Herring's annotated instructions and plaught-armor's source. The RAM locators belong to the documented PlayStation layout; only plaught-armor's source explicitly scopes its executable to US `SLUS_013.24`. No regional equivalence or independent battle test is claimed.

## [41241] Field poison and the quarter-HP flag

Red Herring reports field poison every five steps and annotates the damage path at RAM `0x801D74E4`, called from `0x801DA2A4`. For an ordinarily living character, its amount is one HP except that current HP of one produces zero damage. The shown fragment does not include enough caller guards to generalize that rule to a zero-HP record.

After the subtraction, the instructions compare the new HP against `maxHP >> 2`. They set status bit `0x4000` at character-record `+0x12` when `newHP <= floor(maxHP / 4)`. Equality is included by the shown branch, although the note's prose describes the threshold more loosely. This identifies an instruction condition, not every later use of that status bit. [Red Herring's poison analysis][poison].

## [41242] Battle poison rounds before shifting

The annotated battle path at RAM `0x801DA7F8` computes:

    poison_amount = (currentHP + 8) >> 4

For nonnegative HP, that is division by sixteen with an added rounding term. It is not simply `floor(currentHP / 16)` or an exact real-valued 6.25 percent. For example, current HP 8 gives one damage under the printed expression; unrounded division would give zero. The note also locates this fragment at `BTLMOVE` file offset `0x127F8`. That mapping belongs to that overlay, not every file containing the same RAM address. [Annotated battle instructions][poison].

## [41243] Equipment regeneration

Red Herring's end-of-turn note identifies the routine at RAM `0x801DA8B8` and these fixed equipment effects:

| Equipment | HP recovery per turn in the note | Check / amount instruction addresses |
| --- | --- | --- |
| Life Armor | 100 | `0x801DA944` / `0x801DA960` |
| Cupid's Lyre | 50 | `0x801DA98C` / `0x801DA9A8` |
| Ivory Bangle | 150 | `0x801DA9D4` / `0x801DA9F0` |

The note represents healing through negative pending HP changes. It separately describes enemy innate regeneration as 50 percent of HP without establishing whether its basis is current or maximum HP. Stacking, overheal clamping and every enemy's assignment are not established by this selected fragment. The opening file-offset text is inconsistent with nearby locators, so only its RAM addresses are used here. [Original regeneration note][regen].

## [41244] Native-port status multiplier boundaries

plaught-armor identifies original `RESIST_CHECK(kind, grade)` at US RAM `0x801D378C` and `STATUS_SET` at `0x801DA4F4`. The optional status-rate hook in `port/src/qol/status.odin` provides a readable host-side calculation, with explicit checks for automatic success or resistance before its percentage roll. It uses caster and target stats, grade and target resistance levels, and separate ordinary/death rate tables.

At the default configured multiplier of one, the hook calls the original routine instead of running that replacement calculation. Its replacement formula is therefore evidence of the port author's implementation, not a demonstrated instruction-for-instruction specification of the retail routine. The port's optional status-proof cheat is likewise a host feature. [Status hook and source commentary][status].

[Combat](index.md) | [Guard and KO recovery](recovery.md) | [Enemy decision data](decisions.md) | [Save character records](../save-data/index.md#41902) | [Master index](../master-index.md)

[poison]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Status%20Effects/Poison.md
[regen]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/End-of-Turn%20Regeneration.md
[status]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/status.odin
