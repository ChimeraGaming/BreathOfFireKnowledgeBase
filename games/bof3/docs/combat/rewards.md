# [31240] Experience and Battle Rewards

Victory has several separate steps: collect enemy rewards, divide EXP, update character EXP, show possible level gains, apply those gains, then pay Zenny and items. Keeping these steps separate explains rounding, Monopolize, Ivory Dice and several limits.

This page follows raulcorreia7 and contributors' source reconstruction for PlayStation USA `SLUS-00422` at commit `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. Function names and recovered structures are credited to that project. The calculations below are source observations and arithmetic examples, not retail tests. [Source project and license][project].

## [31241] Where the reward pool comes from

| Value | Source representation | Role |
| --- | --- | --- |
| Enemy Zenny | `EnemyBattler +0x84`, `u16` | Current reward attached to one enemy |
| Enemy EXP | `EnemyBattler +0x86`, `u16` | Current reward attached to one enemy |
| Outcome EXP | `BattleOutcome +0x08`, `u32` | Collected pool, later replaced by one recipient's share |
| Outcome Zenny | `BattleOutcome +0x0C`, `s32` | Collected currency reward |
| Character EXP | `Character.exp`, `u32` | Persistent total used for level thresholds |

These are structure offsets, not disc offsets. Battle initialization clears both outcome pools. `Battle_DefeatEnemy` adds the defeated enemy's current EXP and Zenny, marks it knocked out, clears its Zenny, rolls its drops and sets victory when the living-enemy counter reaches zero. Thus a starting bestiary row is not always the final reward: enemy events or item effects can change the live values first. Sources: [enemy fields][records], [outcome fields][outcome], [character record][character], [initialization][flow], [defeat routine][defeat]. See [enemy event reward changes](enemy-ai.md#31232) and [enemy drops](../enemies/index.md#31403).

## [31242] Who receives EXP

The count and payment routines use the same two checks for each slot below `g_Battle.party_count`:

1. `Battle_SlotIsBlocked` must return false. For player slots, it rejects an unoccupied slot or `STATUS_KO`.
2. Action flag `BATTLER_ACTION_SELECT_EXCLUDED` (`0x400`) must be clear.

The code does not iterate all character records or award an extra share to reserves. A recipient already at level 99 still passes these checks; neither counting nor payment excludes that level. Sources: [`Battle_CountExpShareMembers`][split], [`Battle_IsExpRecipient`, `Battle_GivePartyExp`][give], [`Battle_SlotIsBlocked`][blocked].

Payment resolves the battler's stored character ID through `Battle_GetCharacterSlot`. That helper maps a resolved slot of 7 to slot 0, linking the special Whelp slot to Ryu's ordinary record for this operation. This does not make every use of the Whelp record an alias for Ryu. [Source: resolver and payment caller][give].

## [31243] Monopolize changes eligibility

`Battle_CastMonopolize` sets `0x400` on every active party slot, then clears it for the selected player target. The EXP denominator and payment routine both consume that flag. It therefore selects the recipient before division; it does not multiply an already divided share. A later Monopolize call rewrites the same flags. [Source: effect][monopolize], [counting][split], [payment][give].

The selected character must still pass the knockout check. Under these predicates, if no slot remains eligible, the split routine sets the EXP pool to zero. This is a source consequence, not a tested recovery tactic.

The source expresses the selected target and party count through the retail `BattleSelectionState` view in matching builds and the direct `g_Battle` fields in native builds. The intended flag writes can be read in both branches; the different address views should not be mixed into one RAM layout. [Source: effect and its portability comment][monopolize].

## [31244] Division rounds upward

For a positive pool `P` and eligible count `N`, the split is integer `(P + N - 1) / N`, or `ceil(P / N)`. The outcome field then holds that one-character share. Every eligible character receives that amount. If either input is zero, the share becomes zero. [Source: `Battle_VictoryExpSplit`][split].

| Collected EXP | Eligible characters | EXP per character | Total credited before individual caps |
| ---: | ---: | ---: | ---: |
| 10 | 3 | 4 | 12 |
| 10 | 2 | 5 | 10 |
| 10 | 1 | 10 | 10 |

These examples follow the integer expression. The remainder is not assigned to one preferred party slot.

The screen normally pays EXP in steps: one point below a share of 30, otherwise integer `share / 30`. Holding input while the archive loader is ready pays the remainder at once. Both paths call `Battle_GivePartyExp`; the animation speed does not introduce another division. Character EXP saturates at `9,999,999` for ordinary nonnegative rewards. Sources: [panel and payout states][exp-payout], [persistent addition][give].

## [31245] Ivory Dice changes the enemy record

Ivory Dice is item ID `33` (`0x21`). Its category-effect lookup is `0x5F`, which selects `Battle_DoubleRewards`. `Battle_ApplyQueuedHit` chooses this lookup for an item action. The effect doubles the selected enemy's current Zenny and EXP independently and caps each at `65,535`. Sources: [item identifier][item], [effect lookup tables][item-lookups], [dispatch][item-dispatch], [doubling routine][double].

It changes neither character EXP directly nor the accumulated outcome pool. The changed enemy values enter the pool when the enemy's defeat handler runs. The doubling routine has no three-use counter: repeated calls keep doubling until the two halfwords reach their respective caps. Targeting, item availability and action execution are separate checks.

The `65,535` ceiling belongs to each enemy reward halfword in this effect. It must not be presented as the demonstrated maximum EXP for an entire battle: the outcome pool is 32-bit and the ordinary defeat path adds successive enemies to it. A maximum obtainable retail reward across every encounter has not been established here. [Sources: effect][double], [collection][defeat], [outcome field][outcome].

## [31246] EXP thresholds and multiple levels

`Char_ApplyLevelUps` starts at level 1 and adds growth-row EXP values for rows `1..98`. It advances while the character's total covers the cumulative sum. Equality reaches the next level. The EXP values are increments between thresholds, not independent cumulative totals. A single payout can therefore cross several rows, up to level 99. [Source: level application][apply].

For example, Ryu's first three increments are `10`, `20`, `30`. Their cumulative thresholds are `10` for level 2, `30` for level 3 and `60` for level 4. These numbers come from the pinned Ryu table, not from an assumed formula shared by every character. [Source: Ryu rows][growth].

The victory panel checks potential levels before committing them. `Battle_EndVictoryScreen` later calls `Char_ApplyLevelUps` for party records with pending gains. That routine applies every crossed growth row, using the currently stored six master modifiers and attempting both ability bytes per row. The growth and ability rules are explained in [Characters](../characters/index.md#31103); changing a master later does not rerun these already applied rows. Sources: [victory caller][finish], [level application][apply].

## [31247] The level-up preview is a separate calculation

`Battle_GetLevelUpGain` previews level count or one of six statistics. For a statistic, it sums the natural gains and master modifiers across all pending levels, then returns zero if the total is negative. The committing routine instead floors each individual level's adjusted gain at zero, and caps the resulting permanent statistic at 999. The preview does not subtract the existing statistic from that cap. Sources: [preview][preview], [application][apply].

Consequently, the preview formula is not a reliable substitute for the write-back formula at negative per-level gains or the stat cap. A concrete source arithmetic case is Ryu gaining levels 2 through 4 with Bunyan's AP modifier `-2` throughout: natural AP gains `0, 1, 3` become `-2, -1, 1`. The preview returns zero for their negative sum; the committing loop adds `0 + 0 + 1`. This calculation does not establish that this exact state was reached in a retail playthrough. Sources: [Ryu rows][growth], [Bunyan modifier][master-table], [two routines][preview].

The panel's two ability labels use the row indexed by the old level. The committing loop attempts both ability fields at every crossed row. A multi-level result panel is therefore not a complete spell-gain catalogue. Sources: [`Battle_OpenLevelUpPanel`][level-panel], [`Battle_DrawLevelUpRows`][preview], [`Char_ApplyLevelUps`][apply].

## [31248] Midas Stone and Zenny

Before displaying currency, `Battle_EndVictoryScreen` asks whether any unblocked battle-party member has a Midas Stone in either accessory slot. A match returns a Boolean, so several stones do not stack. The reward becomes `Z + floor(Z / 2)`. For example, 5 Zenny becomes 7. A knocked-out carrier does not pass the helper's slot check. Monopolize's `0x400` flag is not part of this Midas check. Sources: [finishing step and accessory scan][finish], [blocked-slot definition][blocked].

Zenny is then paid through `Party_AddZenny(amount, 0)`, either in steps or as a remaining lump sum. Held currency is capped at `9,999,999`. The zero second argument also adds the requested amount to `g_TotalZennyEarned`, before the held-money cap is checked. That earned counter therefore records requested payout, which can exceed the amount that fits in the wallet. The helper does not apply the wallet's cap to the earned counter. Sources: [payout][zenny-payout], [currency helper][zenny].

## [31249] Scripted endings can replace the normal path

The ordinary defeated-enemy sum is not a universal rule for every scripted encounter. In boss overlay 013, `Boss_ChooseRescueEnding` replaces outcome EXP with the sum of enemy slots 3 and 4 before calling `Battle_EndVictory`. Boss overlay 033 also has an ending branch that adds current-enemy EXP directly. These are concrete caller exceptions, not evidence that every retreat or story fight pays rewards. Sources: [overlay 013][rescue], [overlay 033][retreat].

The general result loader selects victory/defeat overlays for random battles, then calls the ending-selection hook. A scripted ending needs its own callback traced before applying the ordinary payout description. [Source: `Battle_LoadEndOverlay`][ending].

## [31250] Version and safety boundaries

The [item acquisition reference](../items/steal-and-drops.md) traces drop-list storage, sorting, display and the later unchecked inventory grant separately from the EXP and Zenny payouts above.

This page does not establish PAL, Japanese or PSP equivalence, a complete EXP table, every scripted payout, or measured RNG frequencies. No game image, save or executable was run. Original source observations remain attributed to the linked researchers.

Native safeguards are separate from the matching path. For example, `Battle_RollEnemyDrops` calls `Port_ClampU8`, which is a no-op under `MATCHING=1`; `PORT_EXPR` selects the direct retail rate-table index there and a bounded reader in the native branch. Those native checks must not be described as retail reward-list validation. Sources: [drop routine][defeat], [portability definitions][port]. Drop chances and inventory limits are covered in [Enemies](../enemies/index.md#31403) and [Equipment and Items](../items/index.md).

[Combat](index.md) | [Characters](../characters/index.md) | [Masters](../masters/index.md) | [Master index](../master-index.md)

[project]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/LICENSE
[records]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h#L374-L392
[outcome]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h#L737-L754
[character]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h
[flow]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_flow.c#L90-L104
[defeat]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_enemy_events.c#L16-L69
[split]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_victory.c#L18-L47
[give]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L2277-L2332
[blocked]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1488-L1511
[monopolize]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2123-L2145
[exp-payout]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_victory.c#L50-L94
[item]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h#L337-L348
[item-dispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L8-L47
[item-lookups]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L561-L719
[double]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1641-L1669
[apply]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_apply_level_ups.c
[growth]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L2185-L2191
[finish]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_victory.c#L191-L267
[preview]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_levelup.c
[master-table]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c#L764-L781
[level-panel]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_victory.c#L146-L183
[zenny-payout]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_victory.c#L280-L293
[zenny]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/party/party_zenny.c#L22-L40
[rescue]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/boss/boss013/16/boss013_16.c#L317-L322
[retreat]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/boss/boss033/16/boss033_16.c#L88-L111
[ending]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L76-L143
[port]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/port.h#L17-L105
