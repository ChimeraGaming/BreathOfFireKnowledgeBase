# [31200] Combat

Agility, formation, equipment and status can change a fight as much as the displayed Power value. This chapter explains useful rules and their implementation in the US PlayStation source reconstruction at `b88c9bb`. The calculations are source observations; retail and PSP behavior have not been tested here.

<!-- illustration:bof3-gameplay-00040 -->
![Ryu, Teepo and Rei face a Ripper. The command cross, HP bars and numeric AP readouts show the active battle party.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgB_gwW2muwQ4gK4n_V-JTX-8wt-Mjsjmammyg66q5cTZ2zqQQOvF3-WUcdS9E-wpql7Ipy65XA2lStCj0I2UbqrWNNlt0WNIaHu5aIYlfhfO_fDfAQ5lM7CBdH3Br-H6u3Y4vrfSO78_FUQ_d0Ta9XUBSQtiEMg6w4jclPEWD32u7yusBLAMbA3D6X/s1440/ULES00193_00040.jpg)

*Ryu, Teepo and Rei face a Ripper. The command cross, HP bars and numeric AP readouts show the active battle party.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-part-2.html).
<!-- /illustration:bof3-gameplay-00040 -->

<!-- illustration:bof3-botaoka-nue-battle -->
![リュウ (Ryu), ティーポ (Teepo) and レイ (Rei) face ぬえ (Nue). The same command cross has 攻撃 selected.](https://assets.st-note.com/img/1770534543-15r4KvHDoZf9acpYSONLVFnC.png?width=1200)

*リュウ (Ryu), ティーポ (Teepo) and レイ (Rei) face ぬえ (Nue). The same command cross has 攻撃 selected.*

Japanese PlayStation version. Capcom (game imagery); ぼたおか (PS1版【ブレスオブファイアIII】振り返るプレイ日記1). [Source](https://note.com/quirky_mimosa779/n/nca9926c3a42a).
<!-- /illustration:bof3-botaoka-nue-battle -->

Read [enemy battle AI](enemy-ai.md) for action selection, targeting, conditional events, counters and compiled encounter callbacks.

Read [experience and battle rewards](rewards.md) for EXP rounding and eligibility, Monopolize, Ivory Dice, level-up previews and Midas Stone.

Read [encounters and escape](encounters-and-escape.md) for movement counters, battle placement, escape attempts and the original/native speed-read difference.

Read [reprisals and Counter](reprisals.md) for reply eligibility, party/enemy chance rules, temporary Counter state and turn-queue scheduling.

Read [action order and EX-turn state](turn-order.md) for command priorities, enemy roll tables, equal-score ordering, queue consumers and the third-position EX flag bug.

Read [healing, revival and HP changes](healing-and-hp.md) for Holy-based recovery, fixed items, revival handlers, HP limits and Guts.

All spells in Japanese and English are on the page for [magic](spells.md).

## [31201] Turn order and EX turns

An Agility lead helps, but ordinary action order is not a simple comparison of the status-screen values. `Battle_BuildTurnOrder` adds command-dependent, level-scaled priority to party Agility. Enemy ranking adds a level-indexed random table value. It then sorts the resulting ranks from high to low. [Source: turn-order routines](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c).

The player EX-turn eligibility check uses the eligible opponents' Agility differently. Let `A` be their integer average and `M` their maximum. A party member's current Agility `G` must satisfy both:

```text
G >= 2 * A
G >= M
```

Equality qualifies. The opposing population uses `Battle_IsBattlerAble`, whose occupied/active and status checks differ from the recipient's lock/surprise checks in `Battle_CanBattlerAct`. See [EX population and recipient eligibility](turn-order.md#31277). This is not a comparison against twice every individual enemy's Agility. Sources: `Battle_FlagPreemptiveTurns`, `Battle_IsPartyAgilityHigh` and `Battle_IsBattlerAble` in the [same source file](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c).

| Hypothetical eligible enemy Agility values | Integer average | Maximum | Required party Agility |
| --- | ---: | ---: | ---: |
| 20, 40 | 30 | 40 | 60 |
| 0, 0, 90 | 30 | 90 | 90 |

These examples illustrate the arithmetic, not particular encounters. Weapon and armor weight can reduce current Agility. Chain formation can pass the leader's Agility to the other positions. See [characters and equipment](../characters/index.md#31103).

EX actions belong to the same full round for ongoing effects. The separate round-end path handles poison, recovery and dragon AP upkeep; they are not charged once per individual EX action. [RRPG's EX-turn explanation](https://rrpg.jp/breath_of_fire_3/basic.html), [round-end state machine](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c).

## [31202] Formations

The table follows the inspected US routines. Percentage descriptions below summarize integer shifts: adding half uses `floor(value/2)`, and subtracting a quarter uses `floor(value/4)`.

<!-- illustration:bof3-gameplay-00050 -->
![The Form menu lists Normal, Attack and Defense layouts beside the portraits of Rei, Teepo and Ryu.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh3smustCuBRTupi3QNzjgwCQ9WukuChbb0UdZQEcqqRLWEjQJRj5UjYqtsjG-xoQ8Xq8RCeumDlOL2VTGHQIGcrCsha0Wf9fpx2s5luvFJk_3JLicenGGK9mbcNyuxe6SYtxbCNEQizS2K-pIkf6j8LBTwNBgR5Mfl_ZTnamsgU70RXEKIVzjZXiFs/s1440/ULES00193_00050.jpg)

*The Form menu lists Normal, Attack and Defense layouts beside the portraits of Rei, Teepo and Ryu.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-part-2.html).
<!-- /illustration:bof3-gameplay-00050 -->

| Formation | Source-observed effect |
| --- | --- |
| ウォーカバウト (Normal) | No change in the checked formation-stat routine |
| ワントップ (Attack) | Leader's Power gains half; Defense loses a quarter; its existing base reprisal chance is added through `Char_AddPercent` |
| スクラム (Defense) | Acting party members lose a quarter of base Agility; incoming damage is reduced by a quarter in the checked physical and ordinary ability-damage paths |
| チェーン (Chain) | Party members copy the leader's base Agility and lose half their own base Defense |
| ワイズ (Magic) | Rear position gains half its base Intelligence; the two front positions each lose a quarter |
| エンハンス (Refuge) | One HP of round-end recovery for eligible party members |

The formation routine changes battle-copy base stats; it does not permanently rewrite a character's level growth. The stat helper bounds ordinary stat changes to `0..999`. Sources: [`Battle_ApplyFormationStats`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c), [battle stat rebuilding](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c), [`Char_AddStat`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_modifiers.c).

The Japanese names come from the pictures of the formations in an [article by 风之谷的Seca](https://www.bilibili.com/opus/232650385492113841). It advises チェーン (Chain) behind レイ (Rei) late in the game: the slow members then act as early as he does, and the enemies can fall before they move. It counts the loss of defense there as a quarter, while the program takes half of the base value.

Defense formation's benefit is a damage adjustment in these paths, rather than an added Defense stat in `Battle_ApplyFormationStats`. Refuge is handled by [round-end recovery](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c). Special fixed-damage or HP-based actions require their own handlers to be checked.

Bais, Lee and Wynn supply the additional formations. The [master rewards section](../masters/index.md#31603) records the teacher assignments and the conflicting PAL guide labels.

## [31203] Physical damage

For a party attacker, the ordinary base-damage branch starts with:

```text
base = max(0, attacker Power - target Defense) + random_bit
```

`random_bit` is 0 or 1. The base then passes through scaling, variance and elemental handling. Enemy attacks against the party use an additional level-related term and a different effective Defense:

```text
party_average = floor(sum(party Defense) / party_count)
effective_defense = floor((party_average + target Defense) / 2)
```

The helper sums the `party_count` rows; it does not independently filter them for consciousness. Improving another party member's Defense can therefore affect this input as well as that character's own protection. These equations describe stages, not the complete final damage formula. Sources: `Battle_RollBaseDamage`, `Battle_CalcPartyDefense` and `Battle_ScaleDamage` in [battle_result.c](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c).

The critical branch is also more specific than simply doubling displayed damage. At that stage it calculates `2*d + integer(unreduced_roll/4)`, where `d` is the current damage and the second roll reruns base damage while skipping Defense subtraction. Later adjustments still apply. In `Battle_CalcDamage`, the final signed result is bounded to `-9999..9999`; a negative result can heal. Weapon families, target status, hit checks, guarding and immunity all have separate branches in that routine. [Physical damage and HP application](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c).

Use the [equipment chapter entry](../master-index.md#31300) for weapon research and [enemy chapter entry](../master-index.md#31400) for encounter-specific records. A weapon's Power by itself does not establish expected damage against every enemy.

## [31204] Ability damage and Intelligence

`Battle_RollActionDamage` uses the prepared caster and target Intelligence values. For ordinary nonnegative inputs, its initial stages are:

```text
d = base_value * (caster_Int + 100)
m = max(50, 100 - floor(target_Int / 5))
d = floor(d * m / 100)
```

The routine then applies an elemental table factor when appropriate, selects one of eight random damage-rate entries, and divides by `10000`. These intermediate units must be retained when implementing the calculation. Do not treat the initial `d` as the HP damage displayed by the game. Signed division after an absorbing element follows the source's integer behavior. [Source: `Battle_RollActionDamage`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c).

In this stage, target Intelligence reduces the multiplier to a floor of 50. Defense formation then subtracts a quarter of positive damage to a party target. The damage-halving flag and immunity are handled afterward. Healing has its own `Battle_CalcHeal` routine, and many special abilities use different handlers. A calculator must identify its ability path before applying this equation.

The source distinguishes elemental damage rates from ailment/death hit rates. A resistance byte is a table index, not a percentage printed directly in the record. Some mixed-element damage routines sum rates; the [ailment selector](status-application.md#31212) instead chooses one of Psionic, Status and Death. See [character records](../characters/index.md#31106), [dragon genes](../dragons/index.md) and the [ability implementation](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c).

## [31205] Status and recovery

Read [status application and hit checks](status-application.md) for Intelligence-based success, resistance tables, equipment blockers, interrupted actions, Paralyzer and physical accuracy.

| Condition | Source behavior useful to check |
| --- | --- |
| Poison | Round-end damage uses current HP, not maximum HP |
| Sleep or confusion | The ordinary physical-damage path attempts to cure it when hit |
| Paralysis | Blocks relevant actions; status application can cancel a queued turn |
| Silence | Blocks abilities marked silenceable; it does not disable every ability |
| Knockout | HP reaches zero; post-battle recovery and fatigue are separate steps |

Status application considers existing conditions and equipment protection. It is not enough for an action to carry an ailment bit. Sources: [`Battle_AddStatus`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c), [`Char_CanUseAbility`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_can_use_ability.c), [`Battle_CalcDamage` and persistence](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c).

The normal result paths cure statuses using `STATUS_CURE_MASK`. Poison and confusion are excluded from that mask, together with knockout; low-HP state also has its own write-back handling. Do not assume every condition disappears when combat ends. The [character header](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h) and `Battle_SaveMemberStats` show the distinct masks.

## [31206] End-of-round effects

| Effect | Checked calculation |
| --- | --- |
| Poison loss | `floor((current HP + 5) / 10)` |
| Peco's recovery | `floor((maximum HP + 10) / 20)` |
| Refuge recovery | 1 HP |
| Life Armor recovery | 1 HP |
| Cupid's Lyre recovery | 1 HP per equipped accessory slot |

Poison is scheduled before the ordinary recovery pass. The recovery pass combines its applicable HP changes; it does not blindly refill HP once for each row in this table. Action locks, knockout handling, maximum HP and equipment-specific branches still matter. Sources: `Battle_RoundEndStatuses`, `Battle_ApplyPartyPoison` and `Battle_ApplyTurnDamage` in [battle_round_end.c](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c), [`Battle_SetPoisonDamage`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c).

Dragon AP maintenance is a later round-end step. [Accession](../dragons/index.md#31501) documents its separate cost scope. Restoring HP is also different from removing the [fatigue reduction](../characters/index.md#31105) that can remain after a knockout.

## [31207] Learning from enemies

The [learning reference](learning.md) follows the standard/Peco divisors, the single selected learner, later writes and Skill Ink exchanges.

<!-- illustration:bof3-rpgfan-skill-learned -->
![The Japanese message says that Ryu has learned ねらい撃ち during a battle with アサシン.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-051.jpg)

*The Japanese message says that Ryu has learned ねらい撃ち during a battle with アサシン.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-skill-learned -->

<!-- illustration:bof3-english-skill-learned -->
![The message says that Teepo learned Influence during a battle with Goblins and a BossGbln.](https://lparchive.org/Breath-of-Fire-III/Update%2005/10-SLUS_004.22_26122012_144923_0473.jpg)

*The message says that Teepo learned Influence during a battle with Goblins and a BossGbln.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2005/).
<!-- /illustration:bof3-english-skill-learned -->

Use Examine deliberately on the enemy that performs the wanted move, leave a free Skill slot, and allow for the learning roll. Examining a different enemy does not satisfy the checked user's condition. The [character skill section](../characters/index.md#31104) explains shared learning flags and list capacity. [Masters](../masters/index.md) offer another route to many skills.

RRPG's [learning reference](https://rrpg.jp/breath_of_fire_3/learn.html) records move-specific enemy conditions and identifies some opportunities restricted to bosses. Its Japanese names need to be matched to the chosen localization before treating a guide row as an exact US enemy identifier.

[Characters](../characters/index.md) | [Masters](../masters/index.md) | [Dragon transformations](../dragons/index.md) | [Master index](../master-index.md)
