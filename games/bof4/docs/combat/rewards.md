# [41290] Rewards, Steal and Drops

Red Herring's annotated steal note and plaught-armor's US `SLUS_013.24` research describe different stages: enemy definitions, an item roll, reward totals, allocation and level growth. A successful numerical roll does not by itself establish that an eligible item exists or all acquisition checks passed.

Red Herring's note does not separately identify a revision; its locators and claims retain that limitation.

## [41291] Enemy definitions and reward totals

plaught-armor describes the battle-file entry loaded at `0x801F5800` as `0xA0` bytes of formations followed by `0x108`-byte enemy definitions. Selected definition fields are u16 Zenny at `+0x10`, u16 EXP at `+0x12` and u32 HP at `+0x28`. This definition stride differs from the [live enemy combatant](decisions.md#41221).

<!-- illustration:bof4-rpgfan-enemy-data -->
![The Japanese data display shows めだまグミ with 150/150 HP. 6z and two items are listed under Treasure. The text: "It belongs to the goo family and has cute eyes. It has no grit, and it rests if you leave it alone."](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0223.gif)

*The Japanese data display shows めだまグミ with 150/150 HP. 6z and two items are listed under Treasure. The text: "It belongs to the goo family and has cute eyes. It has no grit, and it rests if you leave it alone."*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-enemy-data -->

<!-- illustration:bof4-english-enemy-data -->
![The English data display for Eye Goo says that it is lazy and often uses Rest. Its other details are still unknown.](https://lparchive.org/Breath-of-Fire-IV/Update%2003/3-Breath_of_Fire_IV_00134.jpg)

*The English data display for Eye Goo says that it is lazy and often uses Rest. Its other details are still unknown.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2003/).
<!-- /illustration:bof4-english-enemy-data -->

A won battle leaves u32 EXP at `0x8011DF48` and u32 Zenny at `0x8011DF4C`. Those are totals, rather than the amount already credited to each character or the saved party balance. [Battle rewards and formation loading][battle].

## [41292] Shared probability table

Red Herring locates the shared steal/drop table at RAM `0x801E526C`, `BTLMOVE.EMI +0x1D26C`. Its entries are u16; a value of 256 therefore must not be truncated to a byte.

| Index | P value |
| --- | --- |
| 0 | 0 |
| 1 | 2 |
| 2 | 4 |
| 3 | 16 |
| 4 | 32 |
| 5 | 64 |
| 6 | 128 |
| 7 | 256 |

The jump from 4 to 16 is part of the documented table. An index is not itself a percentage, and a shared P value does not give the same steal and drop chance. [Original table and annotated u16 access][loot].

## [41293] Steal arithmetic and boundary corrections

For attacker minus defender agility `D`, the annotated instructions give:

```text
F = 0                       when D < -30
F = floor((D + 40) / 10)     when -30 <= D < 41
F = 8                       when D >= 41
alpha[0..8] = [5, 6, 7, 8, 8, 9, 10, 11, 12]
beta[0..2]  = [0, 2, 4]
threshold = (alpha[F] + beta[C]) * P[rate_index]
annotated success test: remainder_2048 < threshold
```

`C` is the documented same-type combo count minus one when that count is nonzero, otherwise zero. Only the listed beta entries are established here; no formula for further indices is assumed.

The note's printed piecewise inequalities omit equality at -30 and 41, but the shown `slti` branches include them as above. One divide annotation says 100; its formula and multiply/shift sequence give division by 10 in the evaluated nonnegative range. The steal fragment starts at RAM `0x801DBC38`, file `BTLMOVE.EMI +0x13C38`. These are overlay-specific locators. [Annotated comparisons and arithmetic][loot].

This is instruction analysis supplied by the original researcher, not a locally observed success rate. The generator's distribution, all eligibility checks and behavior outside the documented combo indices remain open.

## [41294] Drop formula and conflicting historical report

Red Herring documents the drop test as a 0..255 roll compared with P, succeeding below P. That section provides a formula and percentage table rather than an annotated drop-consumer trace. Under the stated roll range, P=256 covers every possible remainder; it does not remove item-eligibility conditions. [Drop section][loot].

Alltra's historical reply, credited to ForteGSOmega, instead gives a 0..4095 steal roll with an inclusive comparison and Charm changing rate indices. The linked original topic and next page were inaccessible. The disagreement with the annotated 2048 path remains unresolved. [Preserved reply][discussion].

No regional explanation, Charm implementation or complete relationship between an enemy's steal item and drop item is inferred from these sources.

## [41295] Payout and the port multiplier

The US notes identify `BTLEND_INIT` at `0x801CCA50` in overlay `0x35`, loaded at `0x801CC800`. It waits for screen state `0x8011C99E == 4`, then performs its reward work. The notes describe rounded-up halving under flag `0x08` at `0x8011DEE6`, followed by level-dependent distribution among standing members through `0x801CDDB0` into pending u32 amounts at `0x801C8390`.

Later states count pending EXP into character `+0x0C` and Zenny into `0x8011AD80` through `0x80195358`. The battle records are copied back before counting. Exact allocation weights are not reconstructed here. [Original payout sequence][battle].

The optional `rewards.odin` hook scales both totals immediately before that screen-idle call to the original initializer. It rounds with `+0.5` and applies its shared `9,999,999` ceiling. The source identifies that ceiling as the character EXP cap; applying it to both scaled totals does not independently establish the native currency cap. [Hook and `scale_reward`][hook].

## [41296] Growth rows and level-up consumers

The US notes place growth data at `0x8019BBF8` in the GAME overlay: 800 bytes per character, 100 eight-byte rows.

| Row byte | Documented field |
| --- | --- |
| `+0` | u16 level-step EXP divided by two; `0xFFFF` at row 99 |
| `+2` | HP gain |
| `+3` | High nibble AP gain; low nibble gain for character field `+0x64` |
| `+4` | High nibble Power, low nibble Defense |
| `+5` | High nibble Agility, low nibble Wisdom |
| `+6` | Learned spell ID, zero for none |
| `+7` | Conditional second spell for Ershin |

Threshold helper `0x801956EC` sums rows 1 through the current level, doubled. Level-up helper `0x80196EB8` applies the current row before raising the level, adds signed master bonuses from `0x8019DE28` and clamps negative gains to zero. The notes describe HP cap 9999 and AP/stat caps 999, followed by stat rebuild `0x801961B4`. This is a source-defined progression path, not a complete master or character-growth calculator. [Level-up growth and record fields][battle].

[Master state and counters](../masters/index.md) separately tracks apprenticeship, visit progress and requirement readers.

Original item acquisition flags, Charm's caller, complete EXP weights, exceptional growth cases and regional equivalents still need their original consumers or controlled observations. No reward, item, character or save was modified here.

[Combat](index.md) | [Combo counters](combos.md) | [Skill learning](learning.md) | [Save fields](../save-data/index.md) | [Master index](../master-index.md)

[loot]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Steal%20and%20Drop.md
[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
[hook]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/rewards.odin
[discussion]: https://gamefaqs.gamespot.com/boards/196818-breath-of-fire-iv/56040099
