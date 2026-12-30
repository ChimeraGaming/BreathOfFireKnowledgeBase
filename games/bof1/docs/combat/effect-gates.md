# [11260] Selected Spell and Equipment Gates

These USA SNES observations use rages4calm's original-instruction guards and annotations at `492eeecab2f93acaf41d04cde1f533c31d5c522a`. They narrow particular effect consumers without treating the optional Definitive replacements as original rules. No game image or action was tested.

Contents: [undead gate](#11261), [robe gates](#11262), [result flag](#11263), [ATK-up](#11264), [AP boundary](#11265), [limits](#11266).

## [11261] One shared gate accepts target type 7

At CPU `$84:D13E`, the guarded byte instructions read target `Y+$54`, compare it with 7 and branch to `$84:D147` when unequal. Equality falls through to the branch at `$84:D145`. rages4calm identifies this as the undead gate shared by Banish, Expel and Kyrie. It tests a live target type, not a bit in the spell's name or an arbitrary enemy-record element column. [Original guard][guards], [BofDeUndead contract][undead].

The neighboring guard starts at `$84:D136`: it loads X with 250, then branches from `$84:D139` to that same test. The source identifies the entry as HolyLite. Its optional replacement instead sends HolyLite to the general spell path at `$84:D1A8`. Removing the undead gate is therefore a change. The fragment does not establish the complete original damage or miss routine. [HolyLite guard and replacement boundary][guards], [entry annotation][undead].

## [11262] Two robe tests read a byte of the armor field

| Original entry | Guarded comparison | Unequal continuation |
| --- | --- | --- |
| `$84:D296` | Target byte `Y+$6C == $29` | `$84:D2BE` |
| `$84:D2CD` | Target byte `Y+$6C == $16` | `$84:D2EE` |

rages4calm identifies the first comparison with the original absorbing robe and the second with the original halving robe. These are byte comparisons of the armor field. They are not full equipment-word checks, accessory-slot tests or a universal armor-resistance table. [Exact bytes][robe-guards], [original contracts][robes].

The optional Ivory replacements inspect accessory bytes at `+$44` and `+$46` instead, routing a matching altered charm to `$84:D2D4`. That replacement must not be used to infer an original charm effect. The full absorbing branch and every later element adjustment remain outside these guarded excerpts.

## [11263] The original magic-result tail clears a separate flag

The guard beginning at `$84:D51D` stores X to `$0F14`, stores X to `$0F3A`, clears byte `$0F17` at `$84:D523`, and returns. The optional `BofDeKeepFlag` skips that clear so its replacement element step can retain a flag. [Guarded tail][tail], [replacement explanation][keep].

This establishes the original clear at this boundary. The replacement's meanings of 1 for nullification and 2 for absorption are not, by themselves, an original-game enumeration for every writer of `$0F17`. Likewise, a result store is not the final target HP write. Compare the [physical-result boundary](attack-effects.md#11241).

## [11264] Original ATK-up inputs are flat amounts

The original-code annotations identify `$84:D0CF` supplying 20 for an item effect and `$84:D0D6` supplying 50 for Might, with the shared tail at `$84:D0E1`. Its guard reads target `Y+$49`, tests `$40` and skips to `$84:D104` when set, before reading `Y+$74`. The author identifies the excluded state as zombie and describes the original ATK-up as once per battle. [Guard][might-guard], [entry contract][might], [checked original cap discussion][bugs].

The same original findings give a 511 derived-ATK cap and a highest flat increase of 50, hence 561 before other changes such as zombie conversion. The optional balance implementation uses percentages of ATK, a changed cap and different zombie eligibility. Those are separate rules, not a way to calculate original item or Might power. Full once-only bit producers and all combinations of the two effects still need their own callers.

## [11265] AP readers still do not settle affordability

The field-cast cost guard at `$94:F6D5` loads from CPU `$8B:9009 + X`; the battle-cast guard at `$84:D784` loads from the same table origin before storing a work byte. These corroborate two cost readers, while [11253](status-and-casting.md#11253) documents a later word subtraction. Neither excerpt contains the complete earlier sufficient-AP decision. [Field guard][field], [battle guard][robe-guards].

The optional discount and Ryu field-spell implementation supply their own checks and zeroing. They do not resolve whether an arbitrary underfunded original action can reach the subtraction. No saturation, wraparound exploit or regional difference is claimed from the isolated store.

## [11266] Remaining effect questions

The complete absorbing-robe body, element-to-HP application, all status and once-per-battle producers, original affordability callers and Japanese/GBA equivalents remain open. The guards describe expected original instructions in the port's source configuration; no supplied image was compared with them. Names and original-code interpretations remain credited to rages4calm.

[Combat](index.md) | [Magic records](magic.md) | [Status and casting](status-and-casting.md) | [Items](../items/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[guards]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L900
[undead]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L378
[robe-guards]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L922
[robes]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L566
[tail]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L916
[keep]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L424
[might-guard]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L919
[might]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L431
[bugs]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/BUGFIXES.md#fixes
[field]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank14.cfg#L106
