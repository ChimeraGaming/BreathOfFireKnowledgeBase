# [41260] Learning Enemy Skills

Red Herring's annotated learning instructions and plaught-armor's US PlayStation research describe the roll, its record fields and the shared skill pool. They also disagree about a full learner's slots. The arithmetic below preserves those boundaries rather than treating the optional port enhancement as retail behavior.

<!-- illustration:bof4-original-enemy-skill-learning -->
![An Eye Goo uses Rest in the opening route. The guide discusses enemy-skill learning here.](https://www.rpgsoluce.com/soluces/ps1/bof4/images/02.jpg)

*An Eye Goo uses Rest in the opening route. The guide discusses enemy-skill learning here.*

RPG Soluce PAL guide image; exact capture revision unverified. Capcom: game imagery. Delldongo and Tennee: credited guide creators. RPG Soluce: publication; Ikoula: hosting credit. Individual capturer unstated. [Source](https://www.rpgsoluce.com/soluces/ps1/bof4/cheminement/chapitre-1.htm).
<!-- /illustration:bof4-original-enemy-skill-learning -->

<!-- illustration:bof4-pu2014-shadow-walk -->
![The name シャドウウォーク appears in a battle with ぐんたいコウモリ (Army Bat). The source uses this fight to learn the skill.](https://stat.ameba.jp/user_images/20161230/02/pu2014/9f/b5/j/o0620041313833146762.jpg)

*The name シャドウウォーク appears in a battle with ぐんたいコウモリ (Army Bat). The source uses this fight to learn the skill.*

Japanese version; release not stated. Capcom (game imagery); pu2014 (BOF4\_03\_第一章). [Source](https://ameblo.jp/pu2014/entry-12233170170.html).
<!-- /illustration:bof4-pu2014-shadow-walk -->

## [41261] Learnability and candidate records

In plaught-armor's US `SLUS_013.24` notes, a skill action calls `LEARN_CHECK` at RAM `0x801D8208` in the round overlay. Skill records begin at `0x8019ADD0`, with twelve bytes per ID. The low nibble of record byte `+2` gives learning level: zero is not learnable; levels one through eight select a difficulty divisor.

<!-- illustration:bof4-rpgfan-scias-learns -->
![The Japanese message says that サイアス (Scias) has learned みだれ撃ち.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0181.gif)

*The Japanese message says that サイアス (Scias) has learned みだれ撃ち.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-scias-learns -->

<!-- illustration:bof4-lp-nina-learns-snooze -->
![The message says that Nina learned Snooze during a battle.](https://lparchive.org/Breath-of-Fire-IV/Update%2013/8-Breath_of_Fire_IV_00672.jpg)

*The message says that Nina learned Snooze during a battle.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2013/).
<!-- /illustration:bof4-lp-nina-learns-snooze -->

The original path considers guarding party members in party order. Its return values are documented as zero for a non-learnable skill, one for a successful acquisition and `255` when nobody learns it. The learned action need not be an ordinary Attack: the action record distinguishes kind 1 Attack from kind 4 skill. [Battle notes, Enemy-skill learning][battle]; [skill-table note][skills].

Selected fields below are relative to a party combatant, whose copied character record begins at combatant `+0x9C`. These are live battle coordinates, not complete-save offsets.

| Combatant field | Type / purpose in the source |
| --- | --- |
| `+0xA4` | u8 character ID |
| `+0xB8` | u16 term called alpha by Red Herring and gauge by plaught-armor |
| `+0xD8` | u32 maximum AP |
| `+0xF2` | u8 learning stat |
| `+0x120` | u8 boost/master state checked against 4 |
| `+0x139` | u8 command; 2 is Guard |

Red Herring identifies state 4 with the Abbess; the shown instructions also require character ID below seven before adding its bonus. The gauge's purpose is not established merely by naming it: plaught-armor reports it was zero in the battles checked upstream. [Annotated learning path][learning]; [port constants and original-path commentary][hook].

## [41262] Integer roll and difficulty adjustments

For a positive maximum AP `M`, gauge `G`, learning stat `S` and learn level `L`, the cited instruction analysis gives this positive-integer calculation:

```text
part  = min(floor(100 * G / M), 25)
bonus = 75 when state == 4 and character_id < 7; otherwise 0
index = L - 1
index -= 1 when G >= (M >> 2)
index -= 1 when G >= (M >> 1)
index = max(index, 0)
threshold = floor((part + bonus + S + 100) * 100 / DIV[index])
success when rand() % 10000 < threshold
DIV = [1, 2, 4, 8, 12, 16, 32, 64]
```

The quarter/half comparisons include equality and use shifted integer thresholds. The divisor table is located at US RAM `0x801CC834`, also identified by Red Herring at `BTLMOVE.EMI +0x4834`. These are overlay-specific locators. [Annotated comparisons and division][learning]; [eight-entry array and source commentary][hook].

For the upstream example of Ryu's learning stat 25, zero gauge and level 3, the threshold is 3125, not 3100. That is a comparison against 3125 of the 10,000 possible remainders; calling it a measured 31.25-percent probability would additionally require evidence about the generator's remainder distribution. The original maximum-AP division has an explicit divide-by-zero trap path. The port's `max(M, 1)` expression is a host guard, not proof of a retail zero-AP fallback. [Original instructions][learning]; [upstream Ryu example][battle]; [host implementation][hook].

## [41263] Shared ownership and eight equipped slots

plaught-armor identifies `SKILL_ADD` at RAM `0x80194DA8`. Party ownership is represented by bits at `0x8011B5C8`, using bit index `skill - 0x54` for the learned-skill range discussed there. Each character separately has eight assigned learned-skill slots at copied character-record `+0x2E`.

<!-- illustration:bof4-rpgfan-skill-menu -->
![The Japanese skill screen lists eight skills and their costs beside the party. Each member has a Stock number.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0180.gif)

*The Japanese skill screen lists eight skills and their costs beside the party. Each member has a Stock number.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-skill-menu -->

<!-- illustration:bof4-english-skill-menu -->
![The English skill screen lists Blind, Rest, Burn, Chlorine and Feint beside the party's HP and AP.](https://lparchive.org/Breath-of-Fire-IV/Update%2018/33-Breath_of_Fire_IV_00984.jpg)

*The English skill screen lists Blind, Rest, Burn, Chlorine and Feint beside the party's HP and AP.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2018/).
<!-- /illustration:bof4-english-skill-menu -->

The source distinguishes mode 1, used by the original learning path, from mode 0, used by the enhancement. Its commentary says mode 1 requires a free assigned slot, while mode 0 can set the shared bit alone and leave the skill available at camp. A skill being present in the shared pool is therefore different from it occupying one character's eight slots. [Skill ownership and `SKILL_ADD` commentary][battle]; [hook constants and call][hook].

## [41264] Two source disagreements

Red Herring's printed difficulty table repeats label 5 and ends at 7, although it contains eight divisor values. The annotated calculation indexes by learn level minus one, and plaught-armor declares an eight-entry array. The ordered values above avoid silently relying on the duplicated labels.

The full-slot behavior remains a more substantial disagreement: Red Herring says a guarding member with full slots is skipped, while plaught-armor says the first successful roll can reach mode 1 and lose the skill when all eight slots are full. The cited annotated fragment ends at the roll comparison and does not independently settle the later caller loop. A complete original caller trace or controlled test is still needed. [Original note][learning]; [later source commentary][hook].

## [41265] The port's guaranteed-learning option

With `sure_learn` disabled, the hook calls the original routine. When enabled, it chooses a standing member, prefers the first guarding one, still consumes a random draw, and calls `SKILL_ADD` in mode 0 regardless of whether the calculated roll passed. This is an explicit port feature. It does not show that retail learning ignores Guard, is guaranteed, or always stores a full-slot skill for camp. [`learn_check`][hook].

[Combat](index.md) | [Guard and KO recovery](recovery.md) | [Combo mechanics](combos.md) | [Character/save coordinates](../save-data/index.md#41902) | [Master index](../master-index.md)

[learning]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Learning.md
[skills]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/General%20Table.md
[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
[hook]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/learning.odin
