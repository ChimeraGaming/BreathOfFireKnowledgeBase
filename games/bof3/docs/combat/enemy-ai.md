# [31220] Enemy Battle AI

Enemy decisions combine packed action choices, eight skill slots, target rules, four conditional event packets and, for scripted encounters, compiled callbacks. These are different parts of the battle system. An animation script is not the enemy's decision program.

Scope: US PlayStation `SLUS-00422`, source reconstruction by Raul Correia and contributors at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`, inspected on 2026-12-30. This page consolidates existing source and research. No original enemy data, game executable or battle trace was loaded, and no retail behavior was reproduced.

## [31221] Where a decision happens

| Stage | Inspected path |
| --- | --- |
| Prepare a normal round | `Battle_TurnSetupBegin` builds turn order, then runs state-based enemy events |
| Reach an enemy in turn order | `Battle_TurnNextPick` calls `Battle_ChooseEnemyAction(id - 3)` |
| Choose command and target | Packed action roll, permission flags, skill-slot roll and targeting helpers |
| Scripted encounter adjustment | Enemy callback receives `BOSS_SCRIPT_CHOOSE` before command commitment |
| Execute an ability | Target, silence and AP checks run separately in `Battle_SelectAbility` |
| Apply a hit to an enemy | Damage/queued hit, scripted hit callback, pending status, then hit-based event checks |
| Draw and animate | Enemy task modes and animation routines advance separately |

Sources: [command and turn setup][commands], [enemy selection and damage path][ai], [ability eligibility][commands]. Selection happens when that enemy's turn is reached; it is not a complete plan fixed when the player first opens the command menu.

## [31222] Relevant fields

The area record and live battler record have different layouts. These offsets are relative to their respective structures, not disc offsets.

| Area `Enemy` field | Area offset | Live `EnemyBattler` field | Live offset |
| --- | --- | --- | --- |
| Action-choice index | `0x0A` | `choice_ai` | `0x7E` |
| Permission/target flags | `0x0E` | `event_flags` | `0x80` |
| Initial skill slots | `0x18` | `skills[8]` | `0x8C` |
| Four event packets | `0x34` | Packet-trigger bits | `0xE1` |
| Area-local enemy row | Determined by encounter | `type` | `0xE0` |
| Compiled callback | Installed by encounter code | `script_handler` | `0xE4` |

The `0x88`-byte area row contains the event packets. The `0x118`-byte live row keeps current choices and trigger bits; it does not contain a second embedded copy of all four packets. `BATTLE_ENEMY_EVENTS` reads the area's packets using the live `type` index. Sources: [enemy record][enemy], [live record][records], [packet view][event-header], [loader][setup]. See [enemy identities](../enemies/index.md#31402).

## [31223] Packed action choices

`choice_ai` indexes a 36-byte table. One byte holds four two-bit choices. The selector is equivalent to:

```text
pair = rand() & 3
choice = (actionTable[choice_ai] >> (2 * pair)) & 3
```

The two-bit namespace is `0` attack, `1` defend, `2` escape and `3` ability. It differs from the resulting command namespace, where attack is `1` and ability is `4`. The first table bytes are `0x00`, `0x55`, `0xAA`, `0xFF`, giving four identical choices for each basic kind. Entry `4`, `0x40`, gives three attack slots and one defend slot before later checks. The `3/4` description assumes uniformly distributed masked draws. Sources: [action enum][battle-header], [packed table][setup], [`Battle_ChooseEnemyAction`][ai].

Defend, escape and ability choices each require their corresponding `event_flags` permission. A disabled choice becomes Attack rather than being rerolled. Defend also sets the defending damage flag. Consequently a listed choice mixture is not the final action distribution if permissions or overrides intervene.

## [31224] Skill slots and execution checks

An allowed ability choice selects `skills[rand() & 7]`. Repeated IDs in the eight slots give a move more selectable positions. This is slot sampling, not a search for the most effective or affordable move. [Source: selector][ai].

Execution has later checks. `Battle_SelectAbility` can cancel an invalid target, reject a silenceable ability while silenced, or report insufficient AP. This inspected path does not replace an unaffordable selection with a newly sampled skill. The later enemy action step pays the prepared AP cost and clears the queued command. Sources: [ability selection][commands], [`Battle_EnemyPayCommandAP`][ai].

The initial action-table draw still occurs before Influence or confused/charging overrides. A faithful account of the source's random-call order must retain that distinction, even when a later branch discards the rolled kind.

## [31225] Formation-weighted targets

Ordinary targeting can call `Battle_PickFormationTarget`. With three party members its source weights are:

| Formation | Slot 0 | Slot 1 | Slot 2 |
| --- | ---: | ---: | ---: |
| Normal | 6 | 6 | 4 |
| Attack | 10 | 3 | 3 |
| Defense | 6 | 5 | 5 |
| Chain | 8 | 5 | 3 |
| Magic | 6 | 6 | 4 |
| Refuge | 8 | 5 | 3 |

The routine sums only unblocked slots, draws modulo that sum, and selects by cumulative weight. With all three eligible, Attack formation's first slot carries `10/16` of the weight, not a guarantee of taking every attack. With an unavailable slot, the remaining weights are renormalized by the new sum. These are selection weights, not measured retail frequencies. Sources: [weight tables][battle-data], [target routine][ai], [formation indices][formation-header].

The separate two-member table contains only three rows: `9:7`, `12:4`, `8:8`. Do not extrapolate six two-member formation rows from the three-member table. The native-port guard handles invalid/empty cases separately; it is not proof of the retail branch's safety.

## [31226] Other target rules

For an ordinary attack, raw enemy flag `0x10` selects the unblocked party member with the lowest current HP. It compares absolute HP, not the percentage remaining. Ties keep the first slot encountered. Raw flag `0x01` instead uses another-enemy selection when more than one enemy remains, falling back to formation targeting when alone. These flags remain unnamed in the general enemy enum; the observed branches are more useful than an invented label. [Source: `Battle_PickEnemyTarget`][ai].

`Battle_PickRandomTarget`, despite its general name, collects eligible slots `3..10` excluding the supplied slot. It samples other enemies, not every battler on both sides. The lowest-HP helper used for enemy-support selection also scans enemy slots. Ability target flags determine self, side masks and party/enemy selection through additional branches. Sources: [random-target helper][random-target], [ability target routing][ai].

## [31227] Influence, confusion and charging

With Influence active and Intelligence below `2`, the action selector forces Attack. Confused enemies and enemies with the charging action flag also become attackers. Their ordinary confused-target helper chooses formation targeting when the three-bit roll is below `3` or the enemy is alone; otherwise it chooses another enemy. [Source: selection and confused targeting][ai].

`Battle_CheckInfluenceTarget` first rejects an absent Influence state, a blocked target or self-targeting. For an eligible enemy, Intelligence below `2`, confusion or charging can redirect the selector to the Influence target. Its return value tells the caller whether normal targeting should continue. Ability self/side branches require separate handling, so Influence must not be summarized as universal control of every enemy and move. [Source: Influence helper][influence].

## [31228] Conditional event packet

Each enemy has four fixed `0x10`-byte packets. This is a battle-record structure, not an opcode list for the [actor/setup interpreters](../scripting/index.md).

| Packet offset | Type | Use |
| --- | --- | --- |
| `0x00` | `u8` | Trigger condition |
| `0x01` | `u8` | Effect kind |
| `0x02` | `u8` | Selector or bit mask |
| `0x03` | `u8` | Effect value |
| `0x04` | `u8` | Replacement action-choice index |
| `0x05` | Byte | Padding |
| `0x06` | Little-endian `s16` | Message-panel ID |
| `0x08` | Eight bytes | Replacement skill slots |

`99` marks an unused condition. Applying any recognized effect also copies the packet's action-choice index and all eight skills, rescales stats and optionally queues its panel. Even the AI-only effect therefore changes behavior without changing HP or rewards. Sources: [layout/assertions][event-header], [application][event-effects].

## [31229] State-based conditions

`Battle_RunEnemyEvents` scans unblocked enemy slots and the four packets in ascending order. Selected directly inspected conditions are:

| Condition | Exact source test |
| --- | --- |
| Low HP / half HP | `hp <= max_hp / 4` / `hp <= max_hp / 2` |
| Low AP | `ap <= max_ap / 5` |
| Above half HP / AP | Strict `>` comparison against the corresponding maximum divided by 2 |
| Enemy in low-HP status | Any unblocked enemy has `STATUS_LOW_HP`, including the subject itself |
| Enemy down / last enemy | Initial enemy count exceeds living count / living count equals 1 |
| Particular rounds | Round equals 2 or 10; even/odd; divisible/not divisible by 3 |
| Outleveled | First party battler's level minus enemy level is at least 6 |
| One party member left | Living party count equals 1 |
| Other packets triggered | Every other packet is non-unused and its trigger bit is set |
| Type 39 | Global `enemy_event_selector == 1` |

The round counter is initialized to `1`; it is not an individual monster's number of actions. The outlevel test uses the first party battler, not an average or necessarily a character named Ryu. Sources: [conditions][events], [round initialization][flow], [round advancement][round-end].

## [31230] Hit-based conditions

`Battle_TriggerEnemyEvents` runs from the enemy damage path after its hit processing and pending-status merge. Conditions include an ability or normal attack with nonzero `hp_change`, particular element masks, blind/poison status, and first-row steal rate equal to zero. The ordinary element helper tests `hp_change != 0`, not `hp_change > 0`; its code does not simply mean positive damage. Normal-attack element detection accepts party weapon elements and excludes the Death mask. Sources: [hit conditions and element helper][events], [damage caller][ai].

Fire, Frost, Electric and normal-attack conditions have separate repeatable variants. The ordinary once-only variants consult the packet's trigger bit before applying. The source condition named `LETHAL_HIT` directly compares current `hp <= hp_change`; preserve that actual expression and its caller timing rather than assuming the enum name explains every threshold case.

## [31231] Priority, rearming and cumulative changes

State-based packets apply when a condition is true and its bit is clear. When the condition becomes false, its bit is cleared, allowing a later false-to-true transition to reapply it. Clearing the bit does not restore the previous action table, skills, rewards or stats. [Source: update macro and bit helpers][events].

Several packets can apply in one scan. Every applied packet performs its own side effects; later applied packets overwrite the current action-choice index and eight skills written by earlier ones. Thus this is not a single "choose the highest condition" switch. Packet ordering and accumulated changes both matter. The same four-bit storage also records once-only hit packets, while repeatable hit packets bypass that once-only check. Sources: [scan order][events], [application order][event-effects].

## [31232] Event effects and numeric limits

| Effect kind | Additional work before replacing choices/skills |
| --- | --- |
| AI only | No additional mutation |
| Actions | Replace `event_flags` from the selector |
| Status | Run cure/add-status helpers using the selector |
| Stats | Scale selected fields through `Battle_ScaleEnemyStat` |
| Resistances | Assign selected resistance slots through `Battle_SetEnemyResistance` |
| Item rates | Selector bit 1 writes first drop rate; bit 0 writes second |
| Rewards | Selector bit 1 scales EXP; bit 0 scales Zenny |
| Battle flag | Store selector in global `enemy_event_selector` |

For HP/AP the ordinary scale is integer `current * value / 10`, capped at the base maximum. Power, Defense, Agility and Intelligence scale their base values similarly and cap at `999`. Reward scaling uses `current * value / 10`, capped at `65535`. Repeating an effect compounds the current value; it is not always a fresh calculation from the original area record. [Source: event application and scaling][event-effects].

The level branch contains an extra multiplication by `value`: do not apply the ordinary stat equation to it. The resistance selector has eight positions and skips the Status slot, reaching Death in its final position. That differs from the nine-byte resistance array. Sources: [scaling branch][event-effects], [resistance selector/consumer][event-resistance].

## [31233] Rounds and failed escape

The round-end routine can return into an EX-turn path before incrementing the full-round counter. On the ordinary advance it increments `g_BattleRound` and updates countdowns. A condition such as round `2` must be related to that counter and its actual caller, not to each attack animation. [Source: `Battle_RoundEndStartRound`][round-end].

Normal turn setup calls the state-event scan. `Battle_FailEscape` instead builds turn order, cancels party turns and sets the phase directly to `BATTLE_MODE_TURNS`, bypassing that setup call on the shown route. This documents a source path relevant to the historical failed-escape AI research. It is not an independently reproduced exploit or proof of every boss's behavior. Sources: [normal setup][commands], [failed-escape route][escape].

second_advent's Enemy Database and escape-glitch thread are prior research leads on this subject. Direct requests encountered access barriers in this pass; their full text was not reviewed or copied. The candidate ledger records that distinction. [Database listing](https://gamefaqs.gamespot.com/ps/196817-breath-of-fire-iii/faqs/57525), [original discussion](https://gamefaqs.gamespot.com/boards/196817-breath-of-fire-iii/50909810).

## [31234] Scripted callbacks and presentation

`BATTLE_IS_SCRIPTED` means the encounter index is not the random-encounter value. It does not mean every actor has a unique decision algorithm. The enemy callback receives three distinct hook modes:

| Hook | Value | Caller |
| --- | ---: | --- |
| Choose | 0 | After generic target choice, before command commitment |
| Hit | 1 | After ordinary damage or queued-hit processing |
| Tick | 2 | During frame updates after the enemy's initialization mode |

The battle-wide `boss_event_hook` has another event namespace for action start, turn end and other encounter phases. It must not be decoded using these three enemy hook values. Sources: [hook declarations][hooks], [per-frame and choose/hit callers][ai], [battle update][flow].

The enemy task's twelve modes cover initialization, entrance, stance, idle, starting action, strike, hit, cast, action, escape, no-op and reaction. `Battle_RequestEnemyScript` chooses a facing-dependent animation record and uses its high bit for mirroring. Those animation indices are not action-choice-table indices or event-condition bytes. Sources: [mode declarations][records], [script request and dispatch][ai], [animation formats](../scripting/index.md#32003).

## [31235] Nue: a compiled retreat rule

The Mount Glaus Nue handler installs `Boss_CheckRetreatHP` for the hit callback. It calculates `remaining = hp - hp_change` at that callback, compares it with `max_hp >> 2`, and on reaching the threshold sets boss flag bit 0 and stores HP `65535`. The choose callback later sees that sentinel and forces action type `3`, Escape. A custom escape-mode handler performs the retreat and victory transition. Sources: [Nue functions and dispatch tables][nue], [generic hook timing][ai].

This example intentionally retains the callback's calculation rather than substituting a general "boss flees at 25%" formula. The cave Nue has a different mode/ending setup and empty choose/hit/tick callbacks in the inspected table. Its shared name does not imply the same retreat rule.

## [31236] Empty callbacks still belong to an encounter

The inspected Scylla/Charybdis choose, hit and tick callback bodies are empty, and its mode table mostly uses generic battle handlers. Other code still installs the encounter ending and scenario transition. An empty callback does not mean the enemy has no table-driven AI or no encounter logic. [Source: boss030 handlers][scylla].

Ammonite's initialization can reload the area row for `ENEMY_ID_AMMONITE_ALT` when a scene flag is set. Its three installed callback bodies are empty in this source. The starting row selection and surrounding encounter logic still need to be considered before interpreting a bestiary entry. [Source: Ammonite initialization and tables][ammonite].

## [31237] Other research and version boundaries

The pinned technical wiki supplies live-record and dispatcher research. Its older `choice_ai` row says no reader was found; the inspected decompilation now has a direct consumer in `Battle_ChooseEnemyAction`. A dated documentation snapshot and a later source observation can therefore differ without establishing a game-version change. Sources: [wiki snapshot][wiki-battle], [consumer][ai].

kerokline's [BE5 research notes][port-notes] document native-port enemy-condition helpers, their host addresses, harness claims and scope. Those are upstream observations, not tests run by this knowledge base. Native widened records and host addresses must not replace the PlayStation offsets above. The notes also distinguish fuzz-only paths from exercised live routes; a reported comparison count is not coverage of every original encounter.

Native-only guards in the decompilation handle cases such as empty target candidate lists. They must remain separate from statements about retail bounds, termination or supported expansions. The contributor code license does not license original game data or other projects' code. [Credits and license boundaries](../credits/index.md).

## [31238] Open questions

The following still need release-scoped evidence: complete monster packet values and their area variants, target-flag edge cases, actual RNG sequences, callback behavior across every boss, event timing for each ability and item path, modified/reloaded battler trigger bits, and PSP/PAL/Japanese comparisons. No general battle-AI opcode interpreter or new tool is supplied here.

The formulas and layouts are static source observations. Findings `AI-001` onward identify exact files/functions and limits in the [research register](../research/index.md#32502).

[Combat](index.md) | [Enemies](../enemies/index.md) | [Scripting](../scripting/index.md) | [Engine](../engine/index.md) | [Master index](../master-index.md)

[commands]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c
[ai]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_enemy_ai.c
[enemy]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/enemy.h
[records]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h
[setup]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_enemy_setup.c
[battle-header]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle.h
[battle-data]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_data.c#L643-L661
[formation-header]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_15.h
[random-target]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/Battle_PickRandomTarget.h
[influence]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c#L89-L148
[event-header]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_15.h#L273-L385
[events]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_enemy_events.c
[event-effects]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_enemy_event_effects.c
[event-resistance]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_enemy_records.c#L4-L33
[flow]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_flow.c
[round-end]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L287-L335
[escape]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L2023-L2049
[hooks]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/handlers.h
[nue]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/boss/boss002/16/boss002_16.c
[scylla]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/boss/boss030/16/boss030_16.c
[ammonite]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/boss/boss038/16/black_ship_ammonite.c
[wiki-battle]: https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/data/battle.md
[port-notes]: https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/docs/battle_e5.md
