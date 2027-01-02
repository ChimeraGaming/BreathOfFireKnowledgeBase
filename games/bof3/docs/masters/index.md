# [31600] Masters

Masters change a character's growth when gaining levels and teach skills after an apprenticeship. Each character can follow one master at a time. Return to the master after gaining the required levels to collect a lesson. The level requirements below count levels gained while enrolled, not the character's total level.

The numerical growth and lesson tables on this page follow the inspected US PlayStation source reconstruction. Recruitment notes also identify player-guide evidence. Exact PSP and other regional binary equivalence has not been established. [Source: master menu and tables](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c).

## [31601] Choosing a master

Look at the character's natural gain for the next level as well as the master's modifier. A negative modifier reduces that level's gain to a minimum of zero; it does not subtract points already earned. Growth bonuses already added to the base stats remain after leaving a master. Current-apprenticeship resistance and percentage effects are a separate system.

<!-- illustration:bof3-journey-mygas-in-31601-japanese -->
![メイガス (Mygas) offers to teach his magic and to be their master.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1358173539)

*メイガス (Mygas) offers to teach his magic and to be their master.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 3日目 「マクニール邸の幽霊」). [Source](https://labyrinthwalk.no-mania.com/Entry/750/).
<!-- /illustration:bof3-journey-mygas-in-31601-japanese -->

<!-- illustration:bof3-journey-mygas-in-31601-english -->
![Mygas introduces himself as a great wizard beside the tree stump.](https://lparchive.org/Breath-of-Fire-III/Update%2004/53-SLUS_004.22_24122012_112603_0136.jpg)

*Mygas introduces himself as a great wizard beside the tree stump.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2004/).
<!-- /illustration:bof3-journey-mygas-in-31601-english -->

For example, a natural AP gain of 1 with an AP modifier of -2 produces no AP gain for that level. A natural gain of 4 with the same modifier produces 2. The checked level-up routine caps each resulting base stat at 999. [Source: `Char_ApplyLevelUps`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_apply_level_ups.c).

Keep a note of the enrollment level. Leaving clears the active master and growth modifiers; enrolling records a new starting level. The shared learned-skill flags prevent a master lesson from being awarded again to a second character. Skill transfer is handled separately through Skill Ink. [Enrollment, quitting and lessons](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c), [PAL player guide](https://www.rpgsoluce.com/soluces/ps1/bof3/maitres/).

## [31602] Growth modifiers

These are additions to each level's natural gain. `0` means no modifier. They are not the character's final statistics. The source table order is HP, AP, Power, Defense, Agility, Intelligence.

| Master | HP | AP | Pwr | Def | Agl | Int |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Bunyan | +2 | -2 | +2 | +1 | 0 | -3 |
| Mygas | 0 | +1 | -1 | -1 | 0 | +2 |
| Yggdrasil | -1 | +1 | -2 | +1 | 0 | +2 |
| D'Lonzo | -1 | -2 | +1 | 0 | +1 | 0 |
| Fahl | +4 | 0 | +1 | +3 | -3 | -3 |
| Durandal | 0 | 0 | 0 | 0 | 0 | 0 |
| Giotto | +4 | +3 | -1 | -1 | -1 | -1 |
| Hondara | 0 | +1 | -2 | 0 | 0 | +1 |
| Emitai | 0 | +4 | -2 | -2 | 0 | +4 |
| Deis | -3 | +3 | +1 | -3 | +1 | +3 |
| Hachio | +2 | -2 | +2 | +1 | -1 | -1 |
| Bais | 0 | 0 | +1 | 0 | 0 | 0 |
| Lang | 0 | 0 | 0 | +1 | 0 | 0 |
| Lee | 0 | 0 | 0 | 0 | 0 | +1 |
| Wynn | +1 | 0 | 0 | 0 | 0 | 0 |
| Ladon | -6 | -6 | +2 | +2 | +1 | +2 |
| Meryleep | -1 | 0 | -1 | -1 | +2 | 0 |

Source: `s_MenuMasterStats` and `Master_Enroll` in the [pinned master source](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c). Current-apprenticeship effects on resistances, accuracy, evasion, critical/reprisal chance and surprise chance are applied by [`Char_ApplyMaster`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_apply_master.c); this growth table does not attempt to combine those different quantities.

## [31603] Lessons and rewards

Numbers in parentheses are cumulative levels gained under that master. Normal lessons use the shared learned-ability flags. Bais, Lang, Lee and Wynn have dedicated reward branches, so their unused ordinary skill-table rows must not be interpreted as actual lessons.

<!-- illustration:bof3-journey-master-in-31603-japanese -->
![ババデル (Bunyan) asks リュウ (Ryu) if he wants to learn from him.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1358173642)

*ババデル (Bunyan) asks リュウ (Ryu) if he wants to learn from him.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 3日目 「マクニール邸の幽霊」). [Source](https://labyrinthwalk.no-mania.com/Entry/750/).
<!-- /illustration:bof3-journey-master-in-31603-japanese -->

<!-- illustration:bof3-journey-master-in-31603-english -->
![As an apprentice of Bunyan, Ken (Ryu) learns Risky Blow.](https://lparchive.org/Breath-of-Fire-III/Update%2007/5-SLUS_004.22_04012013_145255_0428.png)

*As an apprentice of Bunyan, Ken (Ryu) learns Risky Blow.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2007/).
<!-- /illustration:bof3-journey-master-in-31603-english -->

<!-- illustration:bof3-skill-18-145-in-31603 -->
![Emitai teaches Mind Sword in his hut near Dauna Mine. Momo, Rei and Ryu have come to him.](https://lparchive.org/Breath-of-Fire-III/Update%2018/126-SLUS_004.22_30012013_141730_0536.png)

*Emitai teaches Mind Sword in his hut near Dauna Mine. Momo, Rei and Ryu have come to him.*

North American PlayStation version, SLUS-00422, named in the picture file. Capcom (game imagery); Rabbi Raccoon (Breath of Fire III playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-III/Update%2018/).
<!-- /illustration:bof3-skill-18-145-in-31603 -->

| Master | Lessons |
| --- | --- |
| Bunyan | Risky Blow (2), Focus (5), Super Combo (8), Disembowel (10) |
| Mygas | Frost (1), Meditation (4), Magic Ball (6), Typhoon (8) |
| Yggdrasil | Sanctuary (2), Recall (5), Shield (8) |
| D'Lonzo | Monopolize (2), Intimidate (3), Steal (4) |
| Fahl | Charge (2), Counter (4), Resist (6) |
| Durandal | Unmotivate (1), Feign Swing (2), Backhand (3) |
| Giotto | Trump (2), Berserk (5), Sudden Death (8) |
| Hondara | Purify (2), Kyrie (5), Benediction (8) |
| Emitai | Barrier (2), Mind Sword (4), Enlighten (6) |
| Deis | Inferno (2), Blizzard (5), Myollnir (8), Sirocco (11), Celerity (15) |
| Hachio | Mighty Chop (2), Demonbane (4) |
| Ladon | Mind's Eye (3), Holy Strike (5), Ward of Light (7), Aura (9) |
| Meryleep | Charm (2), Shadowwalk (5), War Shout (8) |

| Master | Special reward after 3 levels |
| --- | --- |
| Bais | Chain formation |
| Lang | Cupid's Lyre accessory |
| Lee | Magic formation |
| Wynn | Refuge formation |

The normal lessons and special-case conditions are source observations from [`Master_LessonGrant` and `s_MenuMasterSkills`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c). [RRPG's Japanese guide](https://rrpg.jp/breath_of_fire_3/master.html) also assigns the intelligence-boosting formation to Lee and the recovery formation to Wynn. The [PAL guide's formations page](https://www.rpgsoluce.com/soluces/ps1/bof3/formations/) reverses those two teacher assignments. This disagreement needs a PAL game check; it does not establish a localization change.

The US menu path tests successive formation-unlock bits and stores the corresponding formation number. Comparing [`Menu_OpenFormation`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_start_party.c) with [`PartyFormation`](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_15.h) establishes the names used above; the character names embedded in the bit constants are not the formation names.

## [31604] Recruitment checkpoints

Some requirements need preparation before returning to a master. The following are attributed player-guide conditions, not newly reproduced game tests.

<!-- illustration:bof3-gameplay-00099 -->
![Teepo, Rei and Ryu meet Mygas beside a stump in his woodland clearing.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7DdffFUg24rH2obl92Hop6AmQ8nDsA7Qxa4DV0k8yYJH43NJ1H4HtQqH2WQBqp0oofFMAJ_2Tq2v5Hbi0rH1XxjCUbTjCYeNSvmJ4SWQ_SZrqs4CRuqByzcPM9oQ00ShhTiBdld2y-_qr7B7pfcgYTEH-PWaaSblqrFcgGmGWevGJfr5xGMA_RRO5/s1440/ULES00193_00099.jpg)

*Teepo, Rei and Ryu meet Mygas beside a stump in his woodland clearing.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-masters.html).
<!-- /illustration:bof3-gameplay-00099 -->

<!-- illustration:bof3-botaoka-mygas -->
![メイガス (Mygas) introduces himself as a great magician beside the same stump in his woodland clearing. The text: "I am a great magician, as you can see... My name is Mygas..."](https://assets.st-note.com/img/1770534543-rdA7940LbsSch8tUfXQ6TxYE.png?width=1200)

*メイガス (Mygas) introduces himself as a great magician beside the same stump in his woodland clearing. The text: "I am a great magician, as you can see... My name is Mygas..."*

Japanese PlayStation version. Capcom (game imagery); ぼたおか (PS1版【ブレスオブファイアIII】振り返るプレイ日記1). [Source](https://note.com/quirky_mimosa779/n/nca9926c3a42a).
<!-- /illustration:bof3-botaoka-mygas -->

| Master | Requirement to prepare |
| --- | --- |
| D'Lonzo | Carry 15 different unequipped weapon types |
| Yggdrasil | Bring Peco and a Wisdom Fruit |
| Fahl | Complete 30 battles without resting after the contest |
| Giotto | Reach 2,000 fishing points |
| Hondara | Learn Backhand from Durandal |
| Emitai | Bring 10,000 Zenny |
| Meryleep | Use Peco at the pond; bring the Faerie Tiara and Flower Jewel |
| Ladon | Collect all 18 genes after the Elder encounter |

Sources: [RRPG's master guide](https://rrpg.jp/breath_of_fire_3/master.html) and [RPG Soluce's PAL master guide](https://www.rpgsoluce.com/soluces/ps1/bof3/maitres/). Deis also has a dialogue-related recruitment condition, and Hachio asks for ingredients. Consult the original guides for their localized wording before choosing a response or discarding quest items.

Mygas's zero-Zenny requirement has conflicting guide accounts. The checked US acceptance callback has no nonzero-balance test; [the payment path below](#31606) narrows that disagreement.

## [31605] Technical reference

Several levels can arrive in one payout. The [EXP and level-up reference](../combat/rewards.md#31246) traces the thresholds and explains why the result panel's aggregate stat preview can differ from applying each level with a master modifier.

| Subject | Source locator |
| --- | --- |
| Master identifiers | `MasterId` in `include/game/character.h` |
| Six signed growth fields | `MasterStats` in the same header |
| Enrollment level and modifiers | `Master_Enroll` in `src/overlays/menu/sisyou/00/master.c` |
| Growth floor and cap | `Char_ApplyLevelUps` in `src/engine/party/character/char_apply_level_ups.c` |
| Shared learned-skill checks | `Master_LessonGrant` in the master menu source |
| Active-apprenticeship effects | `Char_ApplyMaster` in `src/engine/party/character/char_apply_master.c` |

The [skill-write comparison](../combat/learning.md#31287) follows normal lessons' insertion-success check and shared flag, separately from battle learning and Skill Notes.

The last two growth bytes can be traced through their consumers. `MasterStats +0x04` is copied to modifier `[4]`, which `Char_ApplyLevelUps` adds to permanent Agility; `+0x05` goes to modifier `[5]` and permanent Intelligence. Sources: [layout assertions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h#L325-L340), [enrollment copies](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c#L226-L237), [level-up consumers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_apply_level_ups.c#L60-L75).

The [symbol map](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/symbols/emi%2Betc%2Bsisyou%2B00.toml#L64) places this table at `0x801D4154`, the same RAM address given by [glitch-in-the-herring's earlier notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Masters.md). Those notes reverse the final two labels. The checked caller/consumer chain supports Agility then Intelligence for this US source; it does not establish an alternate regional layout. No original save, executable or runtime was tested for this chapter.

## [31606] Mygas's payment callback

Area 61 is named `AREA_ID_MYGAS` in the US source. Its `Area_StartMasterEvent` selects master ID 1. In `Area_AnswerMasterApprenticeOffer`, answer value 0 sets the wallet directly to zero and requests the apprenticeship offer message. The other branch requests the quit message and closes the master flow. There is no wallet comparison, fixed fee or nonzero test in this handler. Sources: [area ID](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/map.h), [acceptance and event setup](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area061/13/area061_13.c#L13-L55).

The shared `Master_Start`, `Master_GreetingEnd` and `Master_Enroll` routines also have no Zenny requirement: they select the greeting/lesson path, mark apprenticeship after the greeting and assign the chosen character's master. Thus the inspected US payment/enrollment path accepts a zero balance once this offer is reached. This supports [RRPG's zero-Zenny account](https://rrpg.jp/breath_of_fire_3/master.html) against the nonzero condition stated in [glitch-in-the-herring's notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Masters.md). Sources: [shared start and greeting](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c#L45-L90), [enrollment](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/sisyou/00/master.c#L203-L241). Earlier story/unlock conditions and a retail zero-balance interaction were not reproduced; this is not a PSP or PAL compatibility claim.

Related: [a plan of masters for each hero](../walkthroughs/training.md), [where to find each master](../walkthroughs/playing.md#32431), [fishing and Giotto](../fishing/index.md), [dragon genes and Ladon](../dragons/index.md), [versions](../releases/index.md), [development tools](../tools/index.md).
