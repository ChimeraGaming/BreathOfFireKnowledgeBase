# [31290] Reprisals, Counter and the turn queue

A reprisal is an immediate reply to an eligible attack. It is handled separately from the Agility-based [EX-turn system](turn-order.md). These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`; they do not establish Japanese, PAL or PSP equivalence or measured retail frequencies.

[Eligible actions](#31291) | [Party checks](#31292) | [Enemy checks](#31293) | [Execution](#31294) | [Counter skill](#31295) | [Rate bounds](#31296) | [Script and native differences](#31297) | [Sources and gaps](#31298)

## [31291] Which actions can provoke a reply

The party and enemy damage-ending handlers consider an ordinary Attack, or an ability with the attack-pose mask `0x0800`. The ability also needs its All-target flag clear. Both side-selection bits in `target_selector & 0xC0` must be clear. An item action does not enter these generic branches. The pose bit is an ability flag, not proof that every action using a physical damage formula qualifies. [Party caller][party], [enemy caller][enemy], [flag definitions][records].

The ability branch calls the reprisal helper before testing the All-target flag. This order matters when following random consumption: the helper can roll before the final caller rejects the reply. Neither caller nor chance helper explicitly requires a positive `hp_change` or a landed-hit flag here. That absence does not by itself prove that every missed animation reaches this handler. [Callers][party], [party helper][party-test], [enemy helper][enemy-test].

## [31292] Party reprisal checks

`Battle_CanPartyReprisal` rejects the following before consulting the chance byte:

| Check | Result |
| --- | --- |
| A reply is already pending | Clears that pending bit and returns false if called in this state |
| Target is Examining | No reprisal |
| Current attacker is a party member | No party-on-party reprisal |
| Target has Paralysis, Confusion, Sleep, Egg or KO | No reprisal |
| Incoming ability is Timed Blow | No reprisal |
| Battle action lock is active without the target's suppression-exempt flag | No reprisal |

After these gates, the Counter damage flag returns true directly. Otherwise the check is `random(0..99) < current reprisal_chance`. It uses the target's current battle stat, not its Agility and not the chance of its originally selected command succeeding. [Exact helper][party-test].

Examining and Defending are different flags. This helper explicitly rejects Examining; it has no corresponding Defending rejection. Selecting Counter also does not bypass the earlier status, Timed Blow or action-lock gates. [Examine confirmation][examine], [helper][party-test].

## [31293] Enemy reprisal checks

The generic enemy helper has different rules. It requires a party attacker and the enemy event flag `ENEMY_EVENT_REPRISAL`, value `0x02`. Paralysis, Confusion, Sleep and KO block it. Timed Blow and the action-lock/exemption check also apply. Egg is not listed in this enemy helper's status mask. [Enemy helper][enemy-test], [event flag][enemy-header].

With the event flag enabled, the Counter damage flag guarantees passing this helper; otherwise it checks `random(0..99) < 70`. It does not read `enemy.stats.reprisal_chance`. The stat-rebuilding code still calculates that field, but changing it alone would not change this generic consumer's fixed threshold. Compiled encounter logic can have other reactions. [Chance consumer][enemy-test], [stat rebuilding][rescale], [enemy event callbacks](enemy-ai.md#31234).

## [31294] How the reply runs without an EX turn

The damage-ending caller sets battle flag `REPRISAL_PENDING` (`0x0040`). Once the preceding action has finished and pending actor work is clear, `Battle_TurnEnd` swaps the active and target actor blocks. It forces action type Attack, copies the new attacker's stats into calculation slot `[1]`, and queues either the Reprisal or Counter message. It resumes turn step `0`, sub-step `1`. [Turn closing routine][turn-end], [message names][messages].

The dispatcher maps that sub-step to `Battle_TurnNextStart`, skipping `Battle_TurnNextPick`. Consequently this path does not take another entry from `turn_order` or increment its cursor. The reply is an inserted action within the current flow, not another Agility ranking or an EX command choice. The attack action then starts the actor's ordinary attack mode. [Dispatch tables][dispatch], [normal pick and attack setup][commands].

When the reply's target finishes its damage reaction, an existing pending bit is changed to `REPRISAL_DONE` (`0x1000`) instead of starting another reprisal check. The turn-ending routine later clears Done. This is the generic chain-stopping mechanism. The target's KO branches can instead clear Pending. [Party reaction][party], [enemy reaction][enemy], [turn end][turn-end].

## [31295] Counter is a temporary flag, not a new chance value

Counter is ability ID `26` (`0x1A`), with AP cost zero. Its effect lookup is `0x6B`, selecting `Battle_GrantReprisal`. That handler sets damage flag `0x8000` on the active user; it does not write 100 into the reprisal stat. The reply message uses Counter rather than Reprisal when this flag is set. [Ability row][counter-row], [effect lookup][effect-ids], [effect dispatch][effect-dispatch], [effect handler][counter], [message selection][turn-end].

`Battle_ClearTurnRecords` zeroes all party/enemy damage flags and resets their commands to Examine. It runs when the next command phase starts and on the ordinary return-to-commands path. Counter's lifetime therefore belongs to this command-state lifecycle, rather than a permanent stat increase. Sanctuary also explicitly clears this flag alongside damage immunity. These statements describe the shown callers, not every possible boss rewrite. [Reset routine][clear], [command start][command-start], [return path][return], [Sanctuary][sanctuary].

RRPG's Japanese [skill reference](https://rrpg.jp/breath_of_fire_3/skill.html) describes Counter as guaranteeing replies to direct attacks during its use turn. The US source narrows that description with the earlier eligibility checks; agreement does not prove regional code identity.

## [31296] Formation boosts and rate bounds

Attack formation's leader bonus is already described in [formations](index.md#31202). Its reprisal component adds the current base chance to itself through `Char_AddPercent`; it is not a flat extra 100 percentage points. For example, an ordinary input of 50 becomes 100. The later `Battle_ScaleRate` calculation clamps its result to `0..100`, and the party chance consumer has no separate 90% or 95% cap. A passed chance still needs the caller and status gates above. [Formation writer][formation], [percentage helper][percent], [rate rescaling][rate], [chance consumer][party-test].

`Char_AddPercent` uses byte addition and a signed-byte test before its upper clamp. These details should be retained for edited or unusual inputs; the 50-to-100 example is not a general saturating-add specification for all byte values. [Exact helper][percent].

In [Peco reprisal counter rate Artemis cap](https://gamefaqs.gamespot.com/boards/196817-breath-of-fire-iii/79169883), crono_b reports the behavior and Blackest_Knight attributes it to Attack formation doubling the base rate. That explanation predates this guide. The checked source supports the doubling operation; no Peco test or item requirement was independently reproduced here.

## [31297] Scripted and native boundaries

The generic reply normally becomes an Attack, but a boss restart hook runs afterward. In `boss001_13.c`, a pending reply aimed at party slot 0 sets a boss flag at Restart Begin. Restart End then replaces the action with Whelp Breath aimed at the enemy side. Related inspected hooks in `boss004_13.h` and `boss007_16.c` use the same replacement pattern. A generic reprisal trace therefore cannot establish every story encounter's final action. [First hook][story], [shared miner hook][story-miner], [later hook][story-later].

The matching swap copies two `0x10`-byte `BattleActorSlot` spans, including screen coordinates and actor/action pointers. The native branch swaps the fields explicitly because host pointer alignment changes the layout. Native field swapping is not a new PlayStation structure size. Likewise, `Battle_TurnNextPick` has native bounds handling that differs from its matching empty-slot check. [Record layout][swap], [swap implementation][swap-host], [turn picker][commands].

## [31298] Sources and remaining checks

Raúl Correia and the decompilation contributors supply the named functions, layouts and inspected matching/native branches. Red Herring's pinned [turn research](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Battle/Turns.md) documents the ordinary queue separately. RRPG, crono_b and Blackest_Knight are credited for the player descriptions above; GameFAQs is the discussion host.

Still open: complete miss/multihit reaction traces, every scripted override, interaction with unusual simultaneous statuses, original random sequences, and retail regional/PSP comparisons. An enemy's scripted spell response is also different from the generic reprisal attack described here. No original game files, saves or battle runtime were used.

[Combat](index.md) | [Status and hit checks](status-application.md) | [Enemy AI and reactions](enemy-ai.md) | [EX turns](index.md#31201) | [Master index](../master-index.md)

[party]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L587-L627
[enemy]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_enemy_ai.c#L802-L843
[records]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h#L787-L808
[party-test]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L2235-L2270
[enemy-test]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_enemy_ai.c#L847-L871
[examine]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L638-L651
[enemy-header]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/enemy.h#L264-L275
[rescale]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c#L386-L413
[turn-end]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L159-L208
[messages]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_data.c#L358-L373
[dispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_data.c#L58-L82
[commands]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c#L399-L538
[counter-row]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1786-L1787
[effect-ids]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L2149-L2163
[effect-dispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L591-L721
[counter]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1937-L1947
[clear]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1469-L1485
[command-start]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c#L11-L23
[return]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L950-L997
[sanctuary]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2039-L2055
[formation]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c#L734-L744
[percent]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_modifiers.c#L248-L267
[rate]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L2680-L2690
[story]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/boss/boss001/13/boss001_13.c#L184-L204
[story-miner]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/boss/boss004/13/boss004_13.h#L38-L53
[story-later]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/boss/boss007/16/boss007_16.c#L72-L140
[swap]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h#L124-L138
[swap-host]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h#L991-L1019
