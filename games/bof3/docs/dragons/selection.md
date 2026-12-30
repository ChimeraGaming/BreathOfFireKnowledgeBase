# [31520] Gene Selection and Fusion

These notes follow Raúl Correia (raulcorreia7) and contributors' USA PlayStation `SLUS-00422` source reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. Names, recovered tables and functions belong to that project. This is source review, without a retail, PSP or regional comparison. [Project and license][project].

## [31521] AP costs and maintenance

The US `g_GeneAPCosts` entries agree with the 18 costs in the [gene reference](index.md#31502). `Battle_SetGeneCount` adds the selected entries; the two following zero bytes are outside the selectable gene IDs. [Cost table][costtable], [summation][costs].

At round end, `Battle_StepBattlers` skips maintenance when `BATTLER_ACTION_DRAGON_FORM_NEW` is set and clears that flag. On later eligible steps it charges:

```text
maintenance = (initial_cost + 1) >> 1
```

For a nonnegative cost this rounds half upward: Flame costs 5 initially and 3 per maintenance step; Fusion costs 16 and 8. The checked branch queues reversion when current AP is **less than** maintenance. An equal balance is paid and becomes zero in this routine. Action locks and later state handling still apply; this is not a claim that every possible zero-AP state persists. [Round-end consumer][upkeep].

## [31522] Recipe order and fallback

Recipe slots are membership tests: every required gene must occur among the selected genes, while `FF` accepts any remaining slot. Selection order therefore does not change this test. The first matching row wins. For example, Infinity + Failure reaches Failure Kaiser before the broader Infinity row; Infinity + Trance + Radiance reaches True Kaiser first. [Picker and membership helper][picker], [recipe rows][recipes].

Fusion occupies a special point between Failure and Tiamat. Its selector requires the Fusion gene and `living_party_count == 3`. A successful result selects a hybrid stat row. A zero result continues to the later recipes; `FF` returns to ordinary affinity selection. A failed Fusion attempt does not automatically force the ordinary Whelp when another selected gene changes the affinities. [Fusion gate and recipe picker][picker].

Predetermined stat-row indices and displayed form IDs differ. `Battle_EnterDragonForm` applies the returned stat row, then sets the form ID to `row + 4`. Hybrid rows extend beyond the eleven recipe rows. `DragonForm`'s generic Hybrid label alone is not a complete list of these results. [Form entry][entry], [Fusion selector][fusion], [definitions][header].

## [31523] Which party selects each hybrid

The selector collects the other occupied, non-KO player slots and tests their character IDs. It tries both orders. These are party combinations, not a comparison of the companions' stats. Character IDs distinguish young/adult Nina, but both take the same branches. [Fusion selector][fusion], [slot eligibility][blocked], [character IDs][characters].

| Hybrid | Other two members | Extra gene for enhanced row | Stat row, base/enhanced | Form ID, base/enhanced |
| --- | --- | --- | --- | --- |
| Nina | Nina + Garr or Peco | Eldritch | `0B / 0C` | `0F / 10` |
| Peco | Peco + Garr or Rei | Shadow | `0D / 0E` | `11 / 12` |
| Rei | Rei + Nina or Momo | Force | `11 / 12` | `15 / 16` |
| Momo | Momo + Nina or Peco | ??? | `13 / 14` | `17 / 18` |

Numbers are hexadecimal. Garr + Rei and Garr + Momo explicitly return zero, allowing later recipe checks. There is no Garr-shaped hybrid in this selector. The enhanced rows also set the selected palette byte to 1. [Exact branches][fusion]. RRPG independently describes the same party combinations using Japanese form names; its guide is a player reference rather than evidence of byte-identical regional code. [RRPG][rrpg].

## [31524] Ordinary affinity processing

When no predetermined result is selected, `Battle_RebuildFormAffinities` uses fourteen signed accumulators: five elements, five stats and four form columns. It first sums all selected rows **except Thorn, Reverse and Mutant**, then applies these operations in separate passes:

| Gene | Operation |
| --- | --- |
| Reverse | Negates columns 0 through 9; leaves form columns 10 through 13 unchanged |
| Thorn | Doubles all fourteen columns |
| Mutant | For a zero column, changes it by +1 or -1 only when `RANDOM_MOD(10) == 0`; for a nonzero column, one random-bit branch decides whether a second random bit changes it by +1 or -1 |

This operation order follows the code, regardless of menu order. Mutant is not a single random choice of a finished dragon. Its random calls occur separately for each column. [Accumulator and transformation loops][affinity], [column definitions][header].

The ordinary base-form decision then checks Behemoth affinity `> 0`, Warrior affinity `> 0`, Dragon affinity `>= 2`, otherwise Whelp, in that order. As a source-derived example, Flame + Thorn doubles Flame's Dragon affinity from 1 to 2 and reaches the ordinary Dragon branch. [Selection and gene rows][affinity], [tables][tables].

## [31525] Multipliers, HP and abilities

For each stat, affinity is clamped to `-2..2` and selects a bonus of `-5, -2, 0, 3, 6`. These are ten-percentage-point units added to the base-form multiplier. The following ordinary-form bases become percentages by multiplying by 10:

| Base form | HP | Power | Defense | Agility | Intelligence |
| --- | ---: | ---: | ---: | ---: | ---: |
| Whelp | 12 | 13 | 12 | 12 | 10 |
| Dragon | 18 | 15 | 15 | 12 | 10 |
| Warrior | 15 | 20 | 12 | 15 | 10 |
| Behemoth | 30 | 20 | 20 | 8 | 10 |

For example, Whelp's base Power is 130%; a Power affinity of +1 adds 30 percentage points, giving 160%. HP scaling uses the saved character's base maximum HP and then subtracts `(scaled_HP * fatigue + 5) / 10`. It sets the transformation's current HP to that reduced maximum. Power, Defense, Agility and Intelligence use the battler's base values. The scaling helpers cap the first category at 9999 and the other stats at 999. [Consumers][affinity], [tables][tables], [integer scaling helpers][scaling].

Predetermined forms instead take fixed multiplier/resistance and ability rows through `Battle_ApplyFormStats`; they do not also run the ordinary affinity builder. The ordinary ability builder appends applicable combo rows, removes duplicates and leaves one slot for Restore Form (`D9`). Resistance entries remain table indices, not direct percentages. [Fixed-row application and ability builder][abilities], [combat resistance scope](../combat/index.md#31204).

## [31526] Remaining questions

Selected [restoration and action-state callers](restoration.md) now cover manual return, AP shortage, knockout, battle endings and large-form party restoration. Every scripted exit, hidden or otherwise unreachable table rows, all resistance consumers and regional/PSP equivalence still need further evidence. No game data, compressed assets or transformation was loaded for these notes.

[Dragon reference](index.md) | [Combat](../combat/index.md) | [Characters](../characters/index.md) | [Master index](../master-index.md)

[project]: https://github.com/raulcorreia7/bof3-decomp/tree/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b
[header]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/gene.h
[costs]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1691-L1703
[costtable]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1772-L1774
[upkeep]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L874-L925
[entry]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L997-L1060
[picker]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1071-L1130
[recipes]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1815-L1829
[fusion]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1596-L1677
[blocked]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1488-L1516
[characters]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h#L128-L140
[rrpg]: https://rrpg.jp/breath_of_fire_3/dragon.html
[affinity]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1137-L1320
[tables]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1830-L1865
[scaling]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L2657-L2679
[abilities]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1423-L1589
