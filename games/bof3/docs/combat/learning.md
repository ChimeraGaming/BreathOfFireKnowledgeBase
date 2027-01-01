# [31280] Enemy Skills and Skill Notes

Examine's eligibility check, its random roll, the selected learner and the later skill write are separate steps. Skill Notes then stores unequipped skills separately from the party's learned flags.

These notes credit Raúl Correia (raulcorreia7) and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. They describe inspected code, without a retail, regional or PSP test. [Source project][project].

All skills in Japanese and English, with the enemies and masters who teach them, are on the page for [skills](../enemies/skills.md).

## [31281] Eligibility and record fields

Confirming Examine sets `BATTLER_DAMAGE_EXAMINING` on the chosen party member. `Battle_RollLearn` then requires an occupied, non-KO learner, that flag, an Examine target equal to the active ability user, an unset party learned bit and a zero entry among the learner's ten Skill slots. [Examine confirmation][examine], [eligibility and capacity checks][roll].

Each ability has a separate learnability flag and difficulty:

| Ability-row field | Inspected use |
| --- | --- |
| `+0x0D`, high nibble | Difficulty index for the learning-divisor table |
| `+0x0D`, low two bits | Healing, Assist, Attack or Skill list |
| `+0x11`, bit `0x02` | `ABILITY_EXAMINABLE` |
| Halfword at `+0x10`, bit `0x0200` | The same examinable flag through the battle trait view |

The battle trait view begins at the ordinary ability row's element byte. Its `0x200` test does not identify another independent table of learnability flags. Difficulty zero is also not an unlearnable marker: Unmotivate and Magic Ball have difficulty zero **and** the examinable flag. [Record definition][ability], [trait alias][aliases], [ability rows][rows].

## [31282] Standard and Peco divisors

The source stores sixteen bytes beginning at overlay RAM `0x800B50DC`. The Peco view begins eight bytes later at `0x800B50E4`.

| Difficulty | Standard divisor | Peco divisor |
| --- | ---: | ---: |
| 0 | 1 | 1 |
| 1 | 2 | 2 |
| 2 | 4 | 3 |
| 3 | 8 | 6 |
| 4 | 12 | 8 |
| 5 | 16 | 12 |
| 6 | 24 | 18 |
| 7 | 48 | 36 |

The roll passes when `rand() % divisor == 0`. With uniform remainders this is one in the listed divisor **per call**, after eligibility passes. The inspected roll does not read Intelligence or level. Peco is selected through the character-ID-to-record mapping, rather than a raw party-slot comparison. [Table bytes][odds], [interior alias and addresses][symbols], [consumer][roll].

The 228 source ability rows use difficulty values 0, 1, 3, 5 and 7. Defined divisor entries 2, 4 and 6 should not be presented as proof that a retail ability uses them. Example rows give Mind Sword difficulty 3 and Air Raid/Influence difficulty 5. Native builds use `Port_SafeMod` where the matching branch uses ordinary modulo; that safeguard does not establish original behavior for an edited zero divisor. [Ability table][rows], [roll branch][roll]. No RNG frequencies were measured.

## [31283] Picking one learner can involve more than one roll

`Battle_PickLearner` uses the current target selector:

| Selector branch | Selection behavior |
| --- | --- |
| Bits `0xC0` set | Test all three party slots and collect passing candidates |
| One party slot, numbered 0 through 2 | Test that slot first; if it passes, select it immediately |
| Direct slot fails, or selector is not a party slot | Scan all three party slots and collect passing candidates |

A failed direct slot is included again in the fallback scan. Its first failed roll is not cached. When a candidate list is used, one entry is chosen with `RANDOM_MOD(count)`, and only that member is marked for the later learning step. The listed divisors therefore do not by themselves describe the final chance that a particular character receives the skill. These are source branches, without a measured target-selection or RNG distribution. [Complete picker][picker].

For an ability without the examinable trait, the picker instead uses `Battle_RollCantLearn`: an eligible examiner with space can pass a modulo-2 roll for the failed-learning presentation. Seeing that presentation does not establish a learnable ability with low odds. [Cannot-learn path][roll], [message selection][messages].

## [31284] The skill write happens later

`Battle_SelectAbility` checks ability targeting, Silence and available AP before calling the learner picker. The later turn handler waits for effects and pending slots, then calls `Battle_LearnSkill`. That routine rechecks whether the marked member is blocked and whether the party already knows the ability. For an examinable ability it adds to the live battle record, adds to the saved character record and sets the shared learned bit. [Action caller][caller], [write step][write], [turn/message handlers][messages].

The write routine does not test either `Char_AbilityAdd` return value before setting the bit. The earlier capacity check and the later writes are distinct. This observation does not establish a reachable retail skill-loss case or prove arbitrary edited records safe. The helper itself writes to the first zero entry and returns failure if no entry exists; it does not remove duplicates or set the party learned flag. [Insertion helper][add].

## [31285] Learned flags, ten slots and 128 stock entries

| Location | Purpose |
| --- | --- |
| `SaveData +0x6A8`, 32 bytes | Party learned-ability bitset, indexed by ability ID |
| Each character's Skill list, ten bytes | Skills assigned to that character |
| `SaveData +0xB94`, 128 bytes | Unequipped ability stock used by Skill Notes |

These are payload-relative offsets and list capacities, not complete memory-card offsets or counts of obtainable skills. Moving a skill to the stock does not clear its shared learned bit in the inspected menu path. Returning a skill to Notes is therefore different from making it learnable again. [Save fields/assertions][save], [bitset alias][aliases], [menu return][note].

`Char_GetAbilities` chooses a character's list through the ability row's low two type bits. Similar spell names do not imply the same ability ID or storage list: the header separately identifies Skill variants of ordinary spells. [List resolver][lists], [ability IDs][ability].

## [31286] One Ink opens a change session

The Change command first checks for the Fountain Pen vital item. Without it, inventory must contain Skill Ink; the confirmation step removes one Ink before opening the exchange panels. With the Fountain Pen it bypasses both that item check and the removal-confirmation route. [Entry and confirmation][ink].

See [fishing rewards](../fishing/trades-and-rewards.md#31744) for the pen's acquisition branch and its separate unlock questions.

The exchange handler swaps one character Skill byte with one stock byte. It accepts a move when either side is nonzero; two empty entries are rejected. It does not remove another Ink per swap. Characters available in this menu are built from their joined-party flags. The normal return-to-Notes command also calls the stock insertion helper and clears the selected character slot without removing Ink. It leaves the helper's failure result unchecked. [Swap][swap], [member list][members], [return command][note].

Cameron Hamm's PlayStation review, dated January 4, 1999, independently describes a single Ink allowing multiple transfers in one session. That player account supplies context, not evidence of byte-identical regional code. [RPGFan review][review].

## [31287] Master lessons check insertion success

The normal `Master_LessonGrant` branch checks the current member's master and levels gained, skips already learned lessons, and attempts insertion into that saved character. It sets the shared bit only after `Char_AbilityAdd` succeeds. A full applicable list therefore leaves that lesson's bit unset in this branch, unlike the unchecked battle writer described above. It grants at most one normal lesson per invocation; `Master_LessonNext` then advances to another party member. Bais, Lang, Lee and Wynn use separate reward branches. [Lesson and next-member consumers][master], [master reference](../masters/index.md#31603).

## [31288] Remaining checks

Complete original-game traces are still needed for candidate selection across every action/target type, interruption between selection and write, malformed/full stock, all master-menu cycles and PSP or regional differences. RRPG's [learning list][rrpg-learn] remains useful for enemy users and special conditions; localized names need separate ID matching. No game files, saves or skill acquisition were run here.

[Combat](index.md) | [Character skills](../characters/index.md#31104) | [Masters](../masters/index.md) | [Save data](../save-data/index.md) | [Master index](../master-index.md)

[project]: https://github.com/raulcorreia7/bof3-decomp/tree/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b
[examine]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L636-L652
[ability]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/ability.h
[aliases]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/match/bss_aliases.h#L206
[odds]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_actor_effects.c#L296-L300
[symbols]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/symbols/emi%2Bbattle%2Bbattle%2B15.toml#L578-L579
[rows]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1733-L2884
[roll]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c#L608-L678
[picker]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c#L532-L605
[write]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c#L686-L717
[caller]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c#L578-L639
[messages]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L62-L129
[add]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_modifiers.c#L5-L32
[save]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h#L136-L159
[lists]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_abilities.c
[note]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_start_skills.c#L413-L454
[ink]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_skill_ink.c#L53-L211
[swap]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_skill_ink.c#L431-L454
[members]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/menu_skill_ink.c#L603-L611
[master]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c#L413-L511
[review]: https://www.rpgfan.com/review/breath-of-fire-iii/
[rrpg-learn]: https://rrpg.jp/breath_of_fire_3/learn.html
