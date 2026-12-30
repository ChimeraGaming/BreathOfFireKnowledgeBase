# [31251] Healing, Revival and HP Changes

Healing amount, revival and the final HP write are separate operations. These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`, Red Herring's earlier research and the credited community references below. No retail battle or other release was tested.

[Signed changes](#31252) | [Healing formula](#31253) | [Fixed recovery](#31254) | [Revival](#31255) | [HP limits](#31256) | [Other consumers](#31257) | [Guts](#31258) | [Sources](#31259)

## [31252] Pending changes and current HP differ

`BattleTurn.hp_change` and `ap_change` are signed 16-bit values: positive removes points, negative restores them. Current HP/AP are separate unsigned 16-bit fields. A pending number can differ from the actual change after capping. [Turn declaration][turn], [character fields][character].

| US battle record | HP change | AP change | Stride |
| --- | --- | --- | --- |
| Party | `+0x11C` | `+0x11E` | `0x140` |
| Enemy | `+0xF8` | `+0xFA` | `0x118` |

The turn subrecord begins at party `+0x118` or enemy `+0xF4`; changes are at its `+4/+6`. These are original-layout RAM offsets, not save offsets or native host strides. Red Herring's [HP/AP note][hpNote] identifies the same fields. [Party layout][partyLayout], [enemy layout][enemyLayout].

Hit callers clear pending changes before dispatch. Attack calls `Battle_ApplyDamage`; Ability and Item call `Battle_ApplyQueuedHit`. The latter selects an effect through the ability-ID table or item-category/ID tables. [Party caller][party], [enemy caller][enemy], [dispatch][queued].

## [31253] Healing uses the recipient's Holy resistance

`Battle_CalcHeal` reads prepared caster Intelligence from `g_BattleCalcStats[1]`, ability Power and the **recipient's** Holy byte. It does not read target Intelligence or call random variance. Meditation can modify the prepared caster value first. For ordinary representable inputs: [Calculator][calc], [Meditation caller][queued], [earlier formula][formula].

```text
base = Power * (prepared caster Intelligence + 100)
scaled = truncate_toward_zero(base * Holy factor / 10000)
pending HP change = signed16(-scaled)
```

| Holy byte | Signed factor | Effect for positive base |
| --- | ---: | --- |
| 0 | -300 | Damage at three times normal healing scale |
| 1 | -200 | Damage at twice normal scale |
| 2 | -100 | Damage at normal scale |
| 3 | 0 | No HP change |
| 4 | 50 | Half healing |
| 5 | 100 | Normal healing |
| 6 | 200 | Twice healing |
| 7 | 400 | Four times healing |

`g_BattleHealRates` is labeled overlay RAM `0x800B497C`. Its negative factors are not failure sentinels. This differs from the [Holy hit-rate table](status-application.md#31212). The signed-16 return cast precedes the later queued clamp, so overflowing edited values need separate analysis. [Table][table], [calculator][calc].

| US ability | ID | Power | AP |
| --- | ---: | ---: | ---: |
| Heal | 70 | 20 | 4 |
| Rejuvenate | 71 | 40 | 7 |
| Restore | 72 | 120 | 12 |
| Vitalize | 73 | 40 | 20 |
| Vigor | 74 | 120 | 50 |

These and their Skill copies select effect `0x07`, `Battle_ApplyHeal`. Intelligence 264 and Holy byte 5 give the three single-target amounts 72, 145 and 436 before HP caps. These are truncated arithmetic examples. [Rows][rows], [ability mapping][mapping], [effect dispatch][effects].

## [31254] Fixed recovery has other handlers

| Item category 0 | ID | Battle effect |
| --- | ---: | --- |
| Healing Herb | 3 | 40 HP |
| Vitamin | 4 | 100 HP |
| MultiVitamin | 5 | Request maximum-HP recovery |
| Ammonia | 14 | One-HP revival handler |
| Moon Tears | 15 | Cure ailment mask, then request maximum-HP recovery |

These effects do not call the Intelligence/Holy calculator. **Ability** 33, also named Healing Herb, instead uses that calculator with Power 40. Keep the namespaces distinct. [Item rows][items], [fixed handlers][fixed], [category effect tables][effects], [ability 33][herb], [ability mapping][mapping].

Rest requests 5 HP and 1 AP. Snooze attempts Sleep, then requests 20 HP and 4 AP regardless of whether a new Sleep bit was accepted. Cure ability 168 uses the healing formula with Power 120 and separately cures the ailment mask. Moon Tears uses `Battle_FullRestore`, a cure followed by the full-HP handler. The ailment mask excludes KO; these cure calls are not themselves revival. [Rest][rest], [Snooze][snooze], [Cure handler][cure], [Cure row][cureRow], [full restore][full], [mask][mask].

## [31255] Revival checks KO separately

| Effect | Dispatch examples | Inspected handler |
| --- | --- | --- |
| `0x11` | Ammonia item 14 | Requires KO; requests 1 HP, clears KO and increments that side's living count |
| `0x1C` | Raise Dead 76, Benediction 169, Ouroboros weapon-as-item 40 | Requires a party target, nonzero `rand() & 3` and KO; clears KO and increments party living count |
| `0x1D` | Resurrect 77 | Requires a party target with KO; requests 10,000 HP, clears KO and increments party living count |

The quarter-HP handler rolls before checking KO, even for a living party target. Three of four mask results pass its chance gate, the nominal 75% check rather than a measured frequency. Its nested enemy arm does not establish enemy revival because of the outer party guard. [One HP][one], [quarter/full handlers][quarter], [dispatch tables][effects], [ability mapping][mapping], [Ouroboros ID][weaponIds], [random macro][random].

Quarter revival writes `(-maximum_HP) >> 2`. The matching arithmetic shift requests `ceil(maximum_HP/4)`: maximum HP 101 requests 26. Resurrect's `-10000` later clamps to `-9999`, so its name does not promise unlimited recovery for edited maximum HP. RRPG describes the Japanese spells as approximately quarter-HP and full revival, without establishing executable equivalence. [Handlers][quarter], [clamp][queued], [RRPG recovery list][rrpg].

KO and living counts change before the common HP write. A generic negative HP change does not itself clear KO or repair living counts. Target selection and effect eligibility remain separate checks. [One-HP handler][one], [processing order][queued].

## [31256] Effects run before immunity and HP limits

After the effect, `Battle_ApplyQueuedHit` zeros pending HP/AP when the target has `BATTLER_DAMAGE_IMMUNE`; it does not roll back earlier status/counter writes. It then bounds pending values to `-9999..9999`. [Complete order][queued].

| Pending HP change | Generic write |
| --- | --- |
| Positive, below current HP | Subtract it |
| Positive, at least current HP | Set HP to zero; party Guts eligibility is separate |
| Negative, resulting HP below maximum | Add recovery |
| Negative, resulting HP at or above maximum | Set HP to maximum, set HP-max indicator and clear HP-landed |

Equality takes the maximum branch. The pending number is not rewritten to the actual gain. Enemy current HP `0xFFFF` skips this generic HP block; that is a particular sentinel, not a universal maximum or invulnerability rule for every callback. [HP branches][queued], [enemy hooks](enemy-ai.md#31234).

## [31257] Attack and round-end paths differ

`Battle_ApplyDamage` calls the physical calculator and writes HP directly, with analogous saturation and Guts-margin checks. It does not use the queued ability/item dispatch. The hit caller subsequently derives KO state and schedules display. [Attack writer][attack], [party completion][party].

Round-end recovery accumulates a pending change and schedules `Battle_PartyApplyHPChange`. That consumer has its own KO/cap logic and does not call the queued path or contain its 9,999 clamp or Guts test. The [recovery table](index.md#31206) lists selected producers, not one universal HP writer. Enemy scripted hit hooks also retain their own scope. [Round-end producer][round], [HP phase][phase], [enemy hooks][enemy].

## [31258] Guts compares lethal damage with current willpower

Both Attack and queued HP writers test the following after lethal positive damage:

```text
damage - pre-hit current HP < current willpower
```

Neither the Weretiger nor active dragon flag may be set. Passing marks `BATTLER_DAMAGE_WILLPOWER_SURVIVED`; HP initially becomes zero. These margin tests contain no random call, although randomized damage can change their result. [Attack][attack], [queued writer][queued], [form flags](../dragons/restoration.md#31548).

With HP 50 and willpower 3, damage 50-52 passes and 53 fails. This is arithmetic, not an attack distribution. Clankgun72 attributes this formula to **second_advent** in post 1; second_advent's post 3 also explains downward rounding of halved current willpower. [Original discussion][guts].

The knockout dispatcher handles this flag before dragon/equipment recovery and the ordinary living-count decrement. Its survival phase restores 1 HP, clears KO, halves the **current** willpower byte and clears the flag. Normal member write-back saves that current value. Other result/reset callers remain separate. [Dispatcher][ko], [survival phase][survive], [member write-back][save].

Soul Gem and Manly Clothes use a different phase: consume the equipment, clear KO, restore maximum HP and set current willpower from derived `stats.willpower`. That differs from Guts halving current willpower. Dragon knockout follows [form restoration](../dragons/restoration.md#31543). [Equipment branches][ko], [recovery phase][gear].

## [31259] Earlier research and open questions

Red Herring's [healing formula][formula], [resistance notes][resistance], [HP/AP fields][hpNote], [Rest][restNote] and [Snooze][snoozeNote] predate this guide. The Snooze note's spell-ID header is inconsistent: the US table identifies Snooze as 152 (`0x98`), while Rest is 117 (`0x75`). [US IDs][ids].

These are pinned USA source observations. [Resting and field recovery](../characters/field-recovery.md) follows selected camp/inn, menu-healing and current-willpower consumers. Complete targeting, unusual combined effects, edited values, callback overrides, every willpower-restoration caller, native host layouts and regional/PSP behavior remain open. No retail frequency or complete healing database is claimed.

[Combat](index.md) | [Character recovery](../characters/index.md#31105) | [Status checks](status-application.md) | [Form restoration](../dragons/restoration.md) | [Master index](../master-index.md)

[turn]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/state.h#L68-L85
[character]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h#L267-L282
[partyLayout]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/state.h#L269-L314
[enemyLayout]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h#L389-L449
[party]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L469-L574
[enemy]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_enemy_ai.c#L705-L778
[queued]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L8-L143
[effects]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L560-L720
[calc]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2557-L2578
[table]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L3078-L3079
[rows]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1870-L1885
[mapping]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L2149-L2163
[items]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L868-L915
[herb]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1799-L1800
[rest]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1275-L1282
[snooze]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1383-L1388
[cure]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1782-L1785
[full]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1443-L1446
[mask]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h#L48-L51
[one]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L343-L367
[quarter]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L510-L558
[random]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/common/util.h
[attack]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1714-L1768
[round]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L794-L866
[phase]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L1056-L1107
[ko]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L728-L787
[survive]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L892-L929
[gear]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L948-L991
[save]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L2388-L2403
[ids]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/ability.h
[formula]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Battle/Formulae/Healing%20Formula.md
[resistance]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Battle/Resistance.md
[hpNote]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Battle/HP-AP%20Change.md
[restNote]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Spells/Healing%20Spells/Rest.md
[snoozeNote]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Spells/Healing%20Spells/Snooze.md
[guts]: https://gamefaqs.gamespot.com/boards/196817-breath-of-fire-iii/73551708
[rrpg]: https://rrpg.jp/breath_of_fire_3/magic.html
[fixed]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L258-L305
[cureRow]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L2063-L2066
[weaponIds]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h#L440-L446
