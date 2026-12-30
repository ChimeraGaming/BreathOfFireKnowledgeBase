# [11320] Equipment and Derived Statistics

USA SNES target in rages4calm's source at 492eeecab2f93acaf41d04cde1f533c31d5c522a. The author identifies recalc and recalc_block as C copies of original routine $80:DDB8. The relationships below are attributed source models, with selected original instruction guards identified separately. They were not independently compared with a game image.

## [11321] Base bytes and derived fields are separate

The copies begin with five bytes in the live member block and produce these fields:

| Base byte | Derived destination | Source use |
| --- | --- | --- |
| +$57 | +$5D, u16 | ATK |
| +$58 | +$5F, u16 | DEF |
| +$59 | +$61, byte | INT |
| +$5A | +$62, byte | ACT |
| +$5C | +$63, byte | FATE |

Weight is separately stored at +$64. These offsets use the member-block base, not Fuindin's [record base at member+$40](../save-data/states.md#11923). Subtracting $40 is necessary before comparing relative field names between those readers. [C-copy contract][contract], [calculation and stores][recalc].

## [11322] Equipment power is not every equipment effect

The model adds a nonzero weapon's record +$0F to ATK. Shield, body armor and helmet power instead add to DEF. Item-specific comparisons then supply additional bonuses. The comparisons use full equipment words, including category and quantity bits, rather than an isolated low-byte item ID. [ATK model][attack], [other stats][recalc].

| Equipment word and source label | Modeled original bonus |
| --- | --- |
| $0127 Sash; $013C Ring | ATK +10 per accessory |
| $2114 SpineCL, body slot | ATK +10 |
| $2186 SkullRG | DEF +10 per accessory |
| $0131 Clog | ACT +10 per accessory |
| $2142 WindBR | ACT +20 per accessory |
| $2145 DarkBR | ACT +20 and FATE +20 per accessory |
| $210F PrisnCL, body slot | FATE +20 |
| $214C MagicRG; $218C SmartRG | INT +8 per accessory |

The accessory counter checks both +$44 and +$46, so two matching words can contribute twice in these copies. The original ATK/DEF cap operands are identified as 512 for the comparison and 511 for the replacement value. Byte-derived INT, ACT and FATE additions saturate at 255 in the model. Optional uncapping, Wisdom-ring changes and Aries-shield bonuses must remain separate. [Named comparisons][preview], [original cap sites][caps].

## [11323] Weight subtraction comes before accessory ACT bonuses

The model sums record +$0E from the weapon and three armor words, saturating accumulated weight at 255. It subtracts that weight from base ACT with a zero floor, then applies the accessory ACT bonuses. Accessories are not included in this four-slot weight loop. [Weight and ACT order][recalc].

For example, base ACT 5 with total weight 12 becomes zero before a modeled Clog adds 10. Subtracting weight after that bonus would instead give 3. This is an integer example of the cited operation order, not an observed battle. The [equipment classifier](index.md#11303) answers a different question: whether and where an item may be worn.

## [11324] Status overrides happen after ordinary bonuses

Both copies force FATE to 1 when member byte +$49 has bit $10 set. Their zombie branch uses bit $40 and phase byte $7E:5023:

| Phase predicate | Modeled ATK and DEF |
| --- | --- |
| Phase 2 through 4 | ATK 5, DEF 1 |
| Other byte values | Twice the equipment-adjusted base ATK, capped at the selected ATK limit; DEF 10 |

The original guard at $80:DFEF corroborates the byte load/test of +$49 bit $40 and its return when clear. It does not expose the complete later phase calculation; that table is the author's C-copy interpretation. The optional Kaiser replacement adds another branch and must be excluded when describing the original model. [Original guard][zombie-guard], [preview status rules][preview], [live-copy status rules][recalc].

The separately credited Japanese [攻略大作戦 reference][way78] gives simpler zombie values: ATK/DEF 1 in the morning or 10 at night. Exact regional input, clock-phase mapping and a runtime comparison are missing. The differing descriptions are retained without assigning them to a regional change. The complete producer of the FATE-forcing bit $10 remains untraced here.

## [11325] A derived byte uses separately truncated terms

After the live-copy stores, recalc_block writes member +$5B as:

```text
floor(INT / 2) + floor(INT / 4) + floor(ACT / 4)
```

INT and ACT here are the derived byte values. This differs from rounding a combined `0.75*INT + 0.25*ACT` once: INT 3 and ACT 0 produce 1 in this copy, while flooring the combined expression gives 2. No original reader of +$5B is identified by that store alone. 攻略大作戦 describes a special-defense rating using the approximate three-quarter/one-quarter relationship, but that description does not independently map the field or prove identical rounding. [Store][recalc], [separate player reference][way78].

Fuindin's separate BofCharacter reader names record-relative +$1B MAG. With its member+$40 record convention, this corresponds to member+$5B. That is another reader's label, not an independently traced original renderer. [Field definitions][fuindin].

## [11326] Recalculation timing and port refresh are different

rages4calm's original-routine annotation names equipment changes, battle end, inns and status cures as recalculation occasions, and identifies $90:F967 as the battle-end all-eight-member pass. The host copy walks blocks $1000 through $1460 with $A0 spacing. These are the author's source relationships, not eight persistent save records. [Original timing annotation][timing], [host loop][refresh].

The port additionally requests a refresh after option changes or load/rewind events, so carried derived values reflect the active rules. That refresh is host behavior. It does not establish that the original game runs the same event handlers or recalculates at every frame.

## [11327] Limits and related readers

The complete original $80:DDB8 instruction body, all callers, +$5B consumers, status timing and Japanese/GBA equivalents remain open. No original game, patch or port was run. The related [casting notes](../combat/status-and-casting.md#11253) still leave the earlier original AP-affordability branch unresolved.

[Equipment and items](index.md) | [Combat inputs](../combat/attack-effects.md#11241) | [State records](../save-data/states.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)

[contract]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L24
[preview]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L120
[attack]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L210
[recalc]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L226
[caps]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank00.cfg#L668
[zombie-guard]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank00.cfg#L699
[timing]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L189
[refresh]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L274
[way78]: https://way78.com/sfc/1993/bof1/battle.html
[fuindin]: https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/Game/BofCharacter.cs#L51
