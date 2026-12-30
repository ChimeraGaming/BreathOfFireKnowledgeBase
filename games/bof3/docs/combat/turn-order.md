# [31273] Action order and EX-turn state

Entering commands, executing actions and qualifying for an EX turn use different checks. These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. Red Herring's earlier disassembly notes supply a separate reference and credit N.o.G for reporting the Chain-formation EX bug. No retail run or Japanese, PAL or PSP equivalence is established here.

[Party priorities](#31274) | [Enemy rolls and ties](#31275) | [Queue execution](#31276) | [EX scheduling](#31277) | [Third-position flag bug](#31278) | [Boundaries and sources](#31279)

## [31274] Command entry and party action priorities

`Battle_BuildCommandOrder` sorts commandable party members by current Agility alone. `Battle_StartCommands` uses that list for entering commands. Later, `Battle_TurnSetupBegin` calls `Battle_BuildTurnOrder`, which ranks actions using the selected command as well as Agility. The first person asked for a command therefore need not be the first to execute it. [Command list][command-order], [start and setup callers][command-start], [setup][setup].

For a party member, the action score is:

```text
score = current Agility + floor(action weight * level multiplier / 100)
```

| Selected command | Action weight |
| --- | ---: |
| Ability whose complete type byte is `0x00` (Heal) | 4 |
| Ability whose complete type byte is `0x01` (Assist) or `0x03` (Skill) | 2 |
| Item command | 1 |
| Other commands or ability type bytes | 0 |

The switch reads the entire byte, not just the category's low two bits. Learning difficulty occupies its high nibble, so a learnable Heal/Assist/Skill with a nonzero difficulty does not receive that category bonus in this routine. The item branch tests the command type; it does not restrict the bonus to healing items. [Ranking code][rank], [packed ability type][ability-type].

| Party level | Multiplier | Heal bonus | Assist/Skill bonus | Item bonus |
| --- | ---: | ---: | ---: | ---: |
| 0-7 | 100 | 4 | 2 | 1 |
| 8-15 | 125 | 5 | 2 | 1 |
| 16-31 | 150 | 6 | 3 | 1 |
| 32-47 | 200 | 8 | 4 | 2 |
| 48-98 | 250 | 10 | 5 | 2 |

These are integer bonuses, not percentages added to Agility. Level 99 needs the separate boundary note below. Red Herring's [Turns note][notes] explains the priority formula but omits the item case from its summary. As a player reference, みるきぃ's PlayStation route recommends the Heal spell over an Herb for Teepo because of action correction values. That route does not establish a US executable mapping. [Thresholds and multipliers][tables], [original route, McNeil Manor/Trust encounter][rta].

## [31275] Enemy rolls and equal scores

An eligible enemy's score is its current Agility plus one signed byte from a level-dependent 16-entry row. The index is `RANDOM_MASK(0xF)`. There is no corresponding random addition in the checked party-ranking branch. [Enemy scoring][rank], [roll rows][tables].

| Enemy level | Signed adjustments, with repeated-entry counts in parentheses |
| --- | --- |
| 0-15 | `+4`, `+2` (3), `0` (6), `-1` (3), `-2` (2), `-4` |
| 16-35 | `+6`, `+3` (3), `0` (6), `-2` (3), `-3` (2), `-6` |
| 36-63 | `+8`, `+4` (3), `0` (6), `-3` (3), `-4` (2), `-8` |
| 64-98 | `+10`, `+5` (3), `0` (6), `-4` (3), `-5` (2), `-10` |

The counts describe table entries, not independently measured random frequencies. They are not a uniform choice among six adjustment values. Values outside these level bands need their actual table index checked. [Tables][tables], [threshold search][threshold].

The builder inserts eligible party slots `0..2`, then enemy slots `3..10`, and sorts signed scores from high to low. A direct comparison swaps only when the later score is greater. This does **not** make the overall sort stable: a later larger score can move an earlier tied entry behind another tied entry. For example, input `A:10, B:10, C:20` becomes `C:20, B:10, A:10`. This is an arithmetic illustration of the loop, not a reproduced encounter. There is no random tie-break call in this sort, and tied party members are not guaranteed to retain formation order. [Complete sort][rank], [signed rank fields][rank-record].

## [31276] Building and consuming the queue

| US source field | Representation and role |
| --- | --- |
| `g_BattleTurnRanks`, labeled RAM `0x801EB550` | Scratch rows: signed 16-bit score at `+0`, unsigned 16-bit battler index at `+2`; each row is 4 bytes |
| `BattleState.turn_order`, structure offset `+0x2C` | Eleven byte-sized battler IDs; unused entries become `0xFF` |
| `turn_cursor`, `+0x42` | Next queue entry to consume |
| `turn_count`, `+0x43` | Number of ranked entries |

The builder copies only the sorted IDs into `turn_order` and resets the cursor to zero. These are RAM/structure locators, not disc offsets. [Rank declaration][rank-record], [state fields][state], [queue construction][rank].

`Battle_TurnNextPick` consumes the saved order. It commits the party command or chooses the enemy action at that point, then copies the active battler's current stats into the calculation work record and advances the cursor. The queue stores an ordering decision, not a frozen copy of every action's stats. This consumer does not rerank the queue whenever Agility changes. Rebuilding at setup, [failed escape](encounters-and-escape.md#31271), cancelling a battler and immediate [reprisals](reprisals.md#31294) are distinct paths. [Consumer][pick], [cancellation and insertion][cancel], [failed-escape caller][failed-escape].

In the matching branch, the explicit queue-entry skip checks `0xFF`. The nonmatching branch rejects any ID outside the eleven-slot range, and its cursor guard is also enabled through `BreakIfOob`. That broader validation is native/nonmatching behavior; `BreakIfOob` is a no-op with `MATCHING=1`. [Conditional consumer][pick], [bounds definitions][bounds], [branch definitions][port].

## [31277] EX qualification and the round transition

The [basic EX threshold](index.md#31201) uses the eligible opposing side's integer average and maximum Agility. `Battle_IsBattlerAble` builds that opposing population from occupied/active records without Paralysis, Sleep, Petrification or KO; the party mask additionally excludes Egg. The recipient also has to pass `Battle_CanBattlerAct`, which separately checks the action lock/exemption and surprise state, with the same side-specific status masks. The population check itself has no action-lock or surprise test. Confusion is not among these particular exclusion masks. [Threshold population and recipients][ex], [ability-to-act check][able].

EX qualification sets action flag `0x8000`. While `preemptive_turn_active` is nonzero, both command-list and action-list builders require that bit as an additional filter. The flag is eligibility state for the extra pass, not an extra entry inserted immediately after that battler's ordinary action. [Flag declaration][flags], [command filtering][command-order], [action filtering][rank].

`Battle_RoundEndStartRound` checks for another pass only when the preemptive-state byte and action lock are zero. In its ordinary non-surprise party-EX branch it sets the state to `1`, advances the substep and returns before incrementing `g_BattleRound` or ticking the countdowns. On a later visit with the state already nonzero, it skips qualification, clears flags, resets the state and advances the full-round counter/countdowns. Poison, recovery and dragon AP maintenance have their own subsequent round-end steps. [Transition][round], [end-of-round effects](index.md#31206).

RRPG likewise places the extra pass before poison, automatic recovery and dragon upkeep. や's preserved route notes distinguish EX qualification from ordinary action precedence, while leaving multiple-enemy rounding unresolved. Those player references do not replace the versioned source checks. [RRPG basic rules][rrpg], [や's EX-turn section][yakkyun].

## [31278] Third-position EX flag bug

Red Herring documents that the third party position's EX flag can survive after its Agility falls below the threshold. The pinned clearing loop corroborates the cause: it visits party indices `0` and `1`, stopping before `2`. Its enemy loop visits battler IDs `3..9`, leaving ID `10` outside this loop as well. The enemy omission is a source boundary, not evidence of a reproduced enemy exploit. [Original bug note][bug], [clearing loops][round].

The stale third-position bit alone does not start an extra pass. Another party member must still qualify legitimately so that EX mode becomes active; the action-list filter can then admit the third position's retained bit, subject to its other action checks. Red Herring distinguishes this gameplay effect from the flag merely remaining visible in RAM and credits **N.o.G** for the Chain-formation report. [Reported cases and cause][bug], [qualification][ex], [queue filter][rank].

In that reported Chain case, changing equipment lowers the leader's base-derived Agility shared with the other positions, then Speed raises the leader's current Agility above the threshold without copying that buff to the others. The leader qualifies, the second position does not, and the third position keeps the stale flag. This is the original author's report and the inspected source relationship; the steps have not been repeated here. [Red Herring's report][bug], [formation and stat rebuilding](index.md#31202).

## [31279] Boundaries and remaining questions

The threshold search returns the first index whose table byte is **strictly greater** than the level. Both six-byte side rows end with repeated `99` entries. At level 99 or above, none qualifies: `Battle_FindLevelThreshold` returns `6` in the matching branch and `5` in the nonmatching branch through `PORT(-1u)`. The declared party multiplier array has six elements, with element `5` equal to zero; its matching index `6` is outside that array. Do not extend the ordinary `250` multiplier band through level 99 or treat the native zero as a verified original load. Original adjacent-memory behavior needs a separate check. The enemy roll array has only four rows, so neither fallback establishes a normal enemy roll at that boundary. [Search][threshold], [array declarations][tables], [PORT expansion][match].

There is a second source limit: `Battle_FlagPreemptiveTurns` sets party and enemy eligibility bits, but its return accumulator is incremented only when at least one party member qualifies. As written at this pin it returns `0` or `1`; the caller nevertheless has branches for `2` and `3`. The existence of those branches does not prove they are reached, or establish a complete retail enemy-EX state machine. The caller's surprise-specific branches also need their own comparison before generalizing the ordinary transition above. [Complete qualifier][ex], [caller][round].

Red Herring's short EX summary says strict comparisons and the opposing minimum; the checked C helpers instead accept equality and use the opposing maximum. Its disassembly remains useful evidence and is credited separately. No regional cause for that wording difference is established. Retail tie cases, level-99 loads, enemy EX activation and cross-release behavior remain open. [Earlier note][notes], [threshold helpers][ex].

[Combat](index.md) | [Reprisals](reprisals.md) | [Characters and equipment](../characters/index.md) | [Master index](../master-index.md)

[command-order]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1147-L1203
[command-start]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c#L11-L23
[setup]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c#L303-L344
[rank]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1214-L1305
[ability-type]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/ability.h#L14-L18
[tables]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_data.c#L297-L316
[threshold]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1447-L1464
[rank-record]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_03.h#L216-L222
[state]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h
[pick]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c#L405-L488
[cancel]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L2175-L2200
[failed-escape]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L2023-L2049
[bounds]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/bounds.h
[port]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/port.h
[ex]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1312-L1445
[able]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1657-L1689
[flags]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h#L499-L524
[round]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L288-L335
[match]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/match/match.h#L60-L87
[notes]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Battle/Turns.md
[bug]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Technical/Bugs/Permanent%20Extra%20Turn.md
[rrpg]: https://rrpg.jp/breath_of_fire_3/basic.html
[rta]: https://gmokiba.amebaownd.com/pages/1974236/page_201806022106
[yakkyun]: https://note.com/yakkyun893/n/ncb28701f5928
