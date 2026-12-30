# [31210] Status application and hit checks

A successful resistance roll does not guarantee that an ailment is added. The selected ability, existing status, equipment and handler conditions are separate checks. These notes follow Raúl Correia and contributors' US PlayStation reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. They are source observations, without retail or PSP testing.

[Hit formula](#31211) | [Tables](#31212) | [Blockers](#31213) | [Queued actions](#31214) | [Special handlers](#31215) | [Physical accuracy](#31216) | [Version boundaries](#31217) | [Sources and gaps](#31218)

## [31211] Intelligence and the resistance roll

`Battle_PickAbility` uses the current ability's element mask and the target's resistance row. For ordinary nonnegative Intelligence values, let `A` be prepared attacker Intelligence and `D` prepared target Intelligence:

```text
attacker_mod = min(100, floor(A / 5) + 50)
target_mod = max(50, 125 - floor(D / 5))
threshold = floor(attacker_mod * target_mod * rate / 10000)
success when random(0..99) < threshold
```

The helper returns zero on success. Rate `-1` bypasses the roll and returns zero directly; it is a sentinel, not a negative probability. Thresholds at least 100 always pass this roll, while zero always fails. With `A=75`, `D=500` and rate 75, the threshold is 24. This is arithmetic, not a measured frequency. Sources: [`Battle_RollHitForSelection` and constants](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_15.h), [`Battle_PickAbility` and explicit-mask variants](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2807-L2869), [`RANDOM_PERCENT`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/common/util.h).

These are battle work values. Action setup copies attacker stats to `g_BattleCalcStats[1]`; the party/enemy hit paths copy target stats to `[0]`. `Battle_ApplyQueuedHit` can consume Meditation and multiply the prepared attacker Intelligence before the effect runs. Displayed Intelligence alone therefore does not establish every input. Sources: [attacker setup](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c#L434-L457), [party target setup](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L471-L505), [enemy target setup](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_enemy_ai.c#L709-L732), [Meditation](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L8-L45).

## [31212] Which resistance table is read

| Resistance byte | Psionic, Status or Death hit rate | Kyrie Holy hit rate |
| ---: | ---: | ---: |
| 0 | -1, bypass roll | -1, bypass roll |
| 1 | 150 | 200 |
| 2 | 100 | 100 |
| 3 | 75 | 50 |
| 4 | 50 | 25 |
| 5 | 25 | 0 |
| 6 | 0 | 0 |
| 7 | 0 | 0 |

These eight-entry signed 16-bit tables are `g_BattleElementHitRates` at `0x800B494C` and `g_BattleHolyHitRates` at `0x800B496C`. The addresses identify overlay RAM, not portable disc offsets. Neighboring damage and healing tables have different consumers. [Rate tables](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L3066-L3080).

`Battle_GetElementResistance` tests Psionic, then Status, then Death, overwriting the value each time. Death wins if all three are present. This consumer does not sum their rates. If none is selected it returns `-1`, even when another element is present. Kyrie's separate consumer reads Holy when that bit is selected. [Resistance selectors](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2468-L2551).

The ordinary helper reads a 16-bit mask starting at ability offset `0x10`, the `element` byte. In this little-endian layout the next byte's low flag supplies Death (`0x100`). Reading only the element byte would miss Death's check: its row has element byte zero and `ABILITY_ELEMENT_DEATH` in the following byte. [Ability layout](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/ability.h), [Death and Kyrie rows](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1940-L1947).

## [31213] Existing status and equipment blockers

After a passed roll, `Battle_AddStatus` applies these checks. An already present copy of the requested condition is not added again.

| Requested condition | Existing conditions that block it | Additional check or replacement |
| --- | --- | --- |
| Sleep | Egg, Sleep | Dream Ring blocks it; clears Blind, Silence and Confusion |
| Confusion | Egg, Sleep, Confusion, Paralysis | Balance Ring blocks it |
| Blind | Egg, Blind, Paralysis | Bat Amulet or UV Glasses blocks it |
| Silence | Egg, Silence, Paralysis | No direct equipment-ID check in this branch |
| Paralysis | Egg, Paralysis | Clears Blind, Silence and Confusion |
| Egg | Egg | Cures mask `0x007E` before adding Egg |
| Poison | Poison | No other status blocker in this branch |

The direct IDs are Dream Ring 6, Balance Ring 8, Bat Amulet 9 and UV Glasses `0x2B`. These checks are separate from changing a resistance byte. This table describes these branches, not an attainable equipment counter for every condition. Sources: [`Battle_AddStatus`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2590-L2669), [equipment IDs](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h), [status bits](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h).

`Battle_InflictStatus` and `Battle_TryAddStatus` report whether the resistance check passed, not whether a new bit was added. A passed Sleep roll can still be blocked by Dream Ring. [Wrappers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2938-L2956).

## [31214] Pending status and interrupted actions

Sleep, Paralysis and Egg restore a queued item and cancel the target's turn. Confusion restores a queued item, resets its sway value and changes the command to Examine while clearing particular action/damage flags; its branch does not call `Battle_CancelTurn`. These are different state changes despite the common loss of player control. [`Battle_AddStatus`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2611-L2656).

The routine accumulates accepted bits in `g_Battle.pending_status`, merges them into live status and refreshes the palette fade. Party and enemy hit paths clear the pending word on entry and again after merging it. Within one `Battle_AddStatus` call, blocker checks use its initial status snapshot. The single-condition table does not establish a universal priority for arbitrary combined masks. [Party hit lifecycle](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L471-L542), [enemy hit lifecycle](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_enemy_ai.c#L709-L763).

## [31215] Selected special handlers

| Handler | Additional rule in the inspected source |
| --- | --- |
| ThundrStrike | Electric physical damage first; attempts Paralysis when the signed result is nonzero and less than pre-hit HP |
| Frost Strike | Frost physical damage first; attempts Sleep with the same nonzero/nonlethal comparison, unless the pre-hit status was already Sleep |
| Blind and Bone Dart | Half the weapon-element physical result; attempt Blind or Confusion only when the halved result is nonzero |
| Venom | Separately attempts Confusion, Poison and Blind, in that order |
| Ink blindness | Forces Status mask `0x80` for the roll rather than the current ability's mask |
| Momo's status shells | Ordinary attack handler checks character index 5, the weapon and nonzero damage; uses `Battle_RollStatusHit` for Sleep, Blind or Confusion |
| Paralyzer | Half weapon-element physical damage; when nonzero, calls the ordinary ability check and then `Battle_TryAddStatus` |

Sources: [selected handlers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c), [half-damage helper](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_15.h#L1075-L1086), [shells](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1770-L1784).

Paralyzer's row 139 has no Psionic, Status or Death bit. Both ordinary checks therefore take the sentinel-success path without a resistance roll. This explains its Status-resistance bypass; it still requires nonzero halved damage and passes through existing-status blockers. It is not two independent Status rolls. [Handler](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2296-L2315), [row 139](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L2008-L2009).

Instant-death and Kyrie handlers instead write current HP into pending damage after their respective passed check. They do not add a conventional ailment bit through `Battle_AddStatus`. Later HP processing still applies limits and immunity. [Death](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1550-L1568), [Kyrie](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2105-L2117), [queued HP processing](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L46-L118).

## [31216] Physical hit checks are separate

The physical path does not use the Intelligence formula above. Its normal party-target helper tests Blind with `rand() & 2`, then passes damage only when `target evasion < random(0..99)`. Equality fails. For a normal enemy target, the helper tests Blind, the party attacker's Always Hits flag, an enemy evade-event bit with another `rand() & 2`, then the party attacker's `random(0..99) < accuracy`. An enemy attacker skips that final party-accuracy check. [Physical hit helpers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1909-L1984).

Both helpers return immediately for the battle critical flag, before Blind. Separately, `Battle_CalcDamage` bypasses these normal hit helpers when the target's saved status contains Paralysis, Confusion or Sleep; it cures Confusion/Sleep and has minimum-damage handling. Neither Always Hits nor Blind overrides every case. [Status reactions and physical dispatch](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1844-L1906).

## [31217] Original and native code boundaries

Matching accessory checks read bytes `+0x86/+0x87` from `g_Game.current`; the helmet comparison reads `+0x84`. Native branches use typed equipment members instead. These expressions do not establish a retail equipment bug: the original layout and active target work pointer matter. [Equipment helpers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L2671-L2701), [byte comparison](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_15.h#L1125-L1137), [native comparison](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/port.h#L311-L313).

Ovum's matching condition reads the indexed party action flags when checking queued/active dragon form. Its native expression short-circuits this party access for an enemy index. This records a source difference; no out-of-range retail scenario or crash was reproduced. [`Battle_CastOvum`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1529-L1547).

## [31218] Earlier research and remaining gaps

The Intelligence formula predates this guide. In [I'm coming back!, post 23](https://gamefaqs.gamespot.com/boards/196817-breath-of-fire-iii/54307727?page=2), second_advent describes tracing the game with pSX and gives the caps and strict success comparison. Red Herring's pinned [General Success Rate Formula](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Spells/General%20Success%20Rate%20Formula.md) and [resistance notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Battle/Resistance.md) document the same system. The source trace above connects that research to named consumers and later status gates.

ChrisTurk's [Elemental shots, post 5](https://gamefaqs.gamespot.com/boards/196817-breath-of-fire-iii/59578915) reports Paralyzer bypassing Status resistance. The pinned handler and row narrow the reason. That post's surrounding tentative resistance-number description is not used as the table authority here.

Still open: complete ability/item dispatch coverage, unusual combined masks, enemy-specific status-event reactions, exact random sequences and measured frequencies. Japanese, PAL and PSP equivalence remains unestablished. These notes do not claim a universal accuracy or ailment formula.

[Combat](index.md#31205) | [Enemy records](../enemies/index.md#31409) | [Transformations and restoration](../dragons/restoration.md) | [Master index](../master-index.md)
