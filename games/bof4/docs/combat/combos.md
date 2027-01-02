# [41280] Combo State and Spell Substitution

This reference extends the [connection-roll overview](index.md#41201) with Red Herring's tables and plaught-armor's US `SLUS_013.24` research. Connecting actions, changing the next spell and increasing same-type power are separate operations.

## [41281] Counters and power

plaught-armor locates round combo state at RAM `0x8011DF30`: hit count is u8 at `+0x08`, damage is u32 at `+0x0C`, and sixteen u8 counters begin at `+0x54`. The counter array therefore begins at `0x8011DF84`, agreeing with Red Herring's in-a-row note.

<!-- illustration:bof4-pu2014-59022-02-japanese -->
![A combo of 9 hits on スピリチュアル (Astral), the last boss, does 12,730 damage. リュウ (Ryu) has 1 HP.](https://stat.ameba.jp/user_images/20170103/15/pu2014/70/df/j/o1280072013836898152.jpg)

*A combo of 9 hits on スピリチュアル (Astral), the last boss, does 12,730 damage. リュウ (Ryu) has 1 HP.*

Japanese version; release not stated. Capcom (game imagery); pu2014 (BOF4\_08\_第四章). [Source](https://ameblo.jp/pu2014/entry-12234159022.html).
<!-- /illustration:bof4-pu2014-59022-02-japanese -->

<!-- illustration:bof4-lp-burn-combo-in-41281-english -->
![Fire magic hits an enemy in the South Desert. The combo counter reads 1 hit, with 105 damage and a fire mark.](https://lparchive.org/Breath-of-Fire-IV/Update%2006/25-Breath_of_Fire_IV_00304.jpg)

*Fire magic hits an enemy in the South Desert. The combo counter reads 1 hit, with 105 damage and a fire mark.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2006/).
<!-- /illustration:bof4-lp-burn-combo-in-41281-english -->

The documented `0x801CE208` routine increments counters for the bits set in the skill's u16 combo/type mask at skill-record `+8`. This is not interchangeable with the separate primary element byte `+6`. `0x801D802C` chooses a combo level from the relevant counters minus one, and the documented power path at `0x801D4620` scales by `(100 + 20 * level)` percent. A repeated-type effect need not substitute a different spell ID. [Battle notes, Magic combos][battle]; [in-a-row note][row]; [skill-record distinctions][skills].

When the chain breaks, `0x801CE2B0` resets combo state. Round end at `0x801D11C8` clears counters and updates the master records for most hits at `0x8011B694` and most damage at `0x8011B734`. Those records use different widths, u8 and u32 respectively. [Original routine locators in the US notes][battle].

## [41282] Ordered elemental substitution

The substitution cycle is fire, wind, water, earth, then fire again. Both spells need a recognized combo level and the second must be the next element in that cycle. Reversing two elements is not the same recipe.

<!-- illustration:bof4-rpgfan-fire-combo -->
![The 火 (fire) emblem appears at the lower left. The combo counter reads 13 hits, with 3123 damage.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0160.gif)

*The 火 (fire) emblem appears at the lower left. The combo counter reads 13 hits, with 3123 damage.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-fire-combo -->

<!-- illustration:bof4-lp-burn-combo -->
![Fire magic hits an enemy in the South Desert. The combo counter reads 1 hit, with 105 damage and a fire mark.](https://lparchive.org/Breath-of-Fire-IV/Update%2006/25-Breath_of_Fire_IV_00304.jpg)

*Fire magic hits an enemy in the South Desert. The combo counter reads 1 hit, with 105 damage and a fire mark.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2006/).
<!-- /illustration:bof4-lp-burn-combo -->

<!-- illustration:bof4-rpgfan-wind-combo -->
![The 風 (wind) emblem appears at the lower left. The combo counter reads 5 hits, with 1185 damage.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0161.gif)

*The 風 (wind) emblem appears at the lower left. The combo counter reads 5 hits, with 1185 damage.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-wind-combo -->

<!-- illustration:bof4-lp-firewind -->
![Sever, a wind skill, follows Burn and becomes Firewind. Both names are on screen.](https://lparchive.org/Breath-of-Fire-IV/Update%2006/26-Breath_of_Fire_IV_00305.jpg)

*Sever, a wind skill, follows Burn and becomes Firewind. Both names are on screen.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2006/).
<!-- /illustration:bof4-lp-firewind -->

<!-- illustration:bof4-rpgfan-water-combo -->
![The 水 (water) emblem appears at the lower left. The combo counter reads 1 hit, with 305 damage.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0162.gif)

*The 水 (water) emblem appears at the lower left. The combo counter reads 1 hit, with 305 damage.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-water-combo -->

<!-- illustration:bof4-lp-tempest -->
![Tempest appears after ice magic from Scias is followed by earth magic. The combo counter reads 1 hit.](https://lparchive.org/Breath-of-Fire-IV/Update%2017/19-Breath_of_Fire_IV_00904.jpg)

*Tempest appears after ice magic from Scias is followed by earth magic. The combo counter reads 1 hit.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2017/).
<!-- /illustration:bof4-lp-tempest -->

<!-- illustration:bof4-rpgfan-earth-combo -->
![The 土 (earth) emblem appears at the lower left. The combo counter reads 2 hits, with 314 damage.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0163.gif)

*The 土 (earth) emblem appears at the lower left. The combo counter reads 2 hits, with 314 damage.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-earth-combo -->

<!-- illustration:bof4-lp-storm -->
![Storm appears during a battle in Castle Ludia. The source calls it the first level Earth and Water combo.](https://lparchive.org/Breath-of-Fire-IV/Update%2021/26-Breath_of_Fire_IV_01122.jpg)

*Storm appears during a battle in Castle Ludia. The source calls it the first level Earth and Water combo.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2021/).
<!-- /illustration:bof4-lp-storm -->

| Earlier element | Following element | Result ID group |
| --- | --- | --- |
| Fire | Wind | 13 through 16 |
| Wind | Water | 17 through 20 |
| Water | Earth | 21 through 24 |
| Earth | Fire | 25 through 28 |

The result table is at RAM `0x801E4E50`, also recorded by Red Herring at `BTLMOVE.EMI +0x1CE50`. For the documented zero-based spell level, the selected result is `table[earlier_element * 4 + following_level]`. The second spell supplies the tier; the earlier spell is not simply added to it. [Elemental-combo table][elements]; [substitution routine analysis][battle].

The level list at RAM `0x801E4E70` uses two-byte skill/level pairs and a terminating `0xFF` in plaught-armor's description. Red Herring counts 41 pairs in its listed area. In the documented original Fou-Lu chapter condition, four dragon spells receive level 3, enabling the fourth result in each group. Those fourth-tier results are not ordinary learned menu spells. [Pair-list note][elements]; [original chapter-dependent checks][battle].

## [41283] Character-specific follow-ups

The original path also checks special follow-ups after selected elemental combos. plaught-armor describes a prerequisite pair list at `0x801E4EC4` and a result/character table at `0x801E4EE0`:

| Prerequisite combo family | Character | Result |
| --- | --- | --- |
| Fire followed by wind | Nina | Phoenix, ID 173 |
| Wind followed by water | Scias | Ice Sword, ID 175 |
| Water followed by earth | Cray | Mudslide, ID 174 |
| Earth followed by fire | Ursula | Reflect, ID 176 |

The documented check requires the current skill's type flag `0x20` and the matching character ID; the prerequisite list includes the first three results of each family. This table does not mean every action by that character produces the follow-up. Red Herring starts its melee-result listing at `0x801E4EE2` with Nina, while plaught-armor describes the larger table from `0x801E4EE0` using index 1 for Nina. These agree for that entry: base `0x801E4EE0 + 1 * 2` is `0x801E4EE2`. The table base and its first listed result are different locators. [Special-case routine analysis][battle]; [melee table note][elements].

## [41284] Eligibility and order are additional checks

plaught-armor identifies the connection decision at `0x801B222C` in overlay `0x32`, called by the round overlay. Beyond the base thresholds already described in [41201](index.md#41201), its notes report a bonus per qualifying ring holder, a shared-mask bonus and an agility comparison against standing enemies. The round-order builder at `0x801B0504` applies action-dependent speed and additional random behavior. Choosing two casters does not guarantee they remain consecutive.

The counter, connection and substitution routines therefore need their own conditions. A source table of result IDs is not by itself a complete recipe for an arbitrary action sequence. [Starting a combo and Round order][battle].

## [41285] Added port menus and mastery

`combos.odin` records seen results for the port's reference panel. `combo_menu.odin` adds planning menus, optional shared costs and mastery bonuses; its mastery counters and guarantees are port features. The original game's counters and table entries above do not establish those features in retail IV. [Seen-result tracker][tracker]; [optional menu/mastery source][menu].

## [41286] Beating six モクヅン (Trunked) and モクジン (Trean)

pu2014 wrote down the turns that beat the enemies of 捨てられた村 (the abandoned village) after the end of the game. These are one player's ways, and we have not tried them. サイアス (Scias) has ババデル (Bunyan) as his master, and アースラ (Ursula) has 1 HP, because 逆転撃 (Reversal) does the most damage then.

<!-- illustration:bof4-pu2014-94115-02-japanese -->
![アースラ (Ursula) has 1 HP and hits six モクヅン (Trunked) for more than 12,000 each. That is what ババデル (Bunyan) asks of a pupil.](https://stat.ameba.jp/user_images/20161230/21/pu2014/9c/69/j/o0620041313833748349.jpg)

*アースラ (Ursula) has 1 HP and hits six モクヅン (Trunked) for more than 12,000 each. That is what ババデル (Bunyan) asks of a pupil.*

Japanese version; release not stated. Capcom (game imagery); pu2014 (BOF4\_05\_第三章\_1/3). [Source](https://ameblo.jp/pu2014/entry-12233394115.html).
<!-- /illustration:bof4-pu2014-94115-02-japanese -->

<!-- illustration:bof4-pu2014-14538-00-japanese -->
![The party that beat モクヅン (Trunked) and モクジン (Trean). Most members are at level 37.](https://stat.ameba.jp/user_images/20170107/12/pu2014/7b/b1/j/o0620041313839854458.jpg)

*The party that beat モクヅン (Trunked) and モクジン (Trean). Most members are at level 37.*

Japanese version; release not stated. Capcom (game imagery); pu2014 (BOF4\_11\_クリア後\_モクヅンとモクジン). [Source](https://ameblo.jp/pu2014/entry-12235814538.html).
<!-- /illustration:bof4-pu2014-14538-00-japanese -->

<!-- illustration:bof4-pu2014-14538-01-japanese -->
![The fight against モクジン (Trean) gives 30,720 experience points, and the game shows what each member still needs.](https://stat.ameba.jp/user_images/20170107/12/pu2014/36/ac/j/o1080072013839852035.jpg)

*The fight against モクジン (Trean) gives 30,720 experience points, and the game shows what each member still needs.*

Japanese version; release not stated. Capcom (game imagery); pu2014 (BOF4\_11\_クリア後\_モクヅンとモクジン). [Source](https://ameblo.jp/pu2014/entry-12235814538.html).
<!-- /illustration:bof4-pu2014-14538-01-japanese -->

<!-- illustration:bof4-pu2014-22389-03-japanese -->
![アースラ (Ursula) at level 50 with カーン (Kahn) as her master. The highest damage so far is 388,278.](https://stat.ameba.jp/user_images/20170108/01/pu2014/8a/d7/j/o0620041313840418104.jpg)

*アースラ (Ursula) at level 50 with カーン (Kahn) as her master. The highest damage so far is 388,278.*

Japanese version; release not stated. Capcom (game imagery); pu2014 (BOF4\_12\_クリア後\_千人斬り). [Source](https://ameblo.jp/pu2014/entry-12236022389.html).
<!-- /illustration:bof4-pu2014-22389-03-japanese -->

<!-- illustration:bof4-journey-trean-in-41286-english -->
![Six Treans against Ryu, Nina and Cray in the abandoned village.](https://lparchive.org/Breath-of-Fire-IV/Update%2039/8-Breath_of_Fire_IV_02057.jpg)

*Six Treans against Ryu, Nina and Cray in the abandoned village.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2039/).
<!-- /illustration:bof4-journey-trean-in-41286-english -->

| Enemy | Turn | ニーナ (Nina) | アースラ (Ursula) | サイアス (Scias) |
| --- | --- | --- | --- | --- |
| モクヅン | 1 | バトルソング (War Shout) | はいすいの陣 (Last Resort) | Uses 王家の剣 (King's Sword) on himself |
| モクヅン | 2 | メガホン (Megaphone) | 逆転撃 (Reversal) | 散烈拳 |
| モクジン | 1 | バトルソング (War Shout) | Uses 王家の剣 (King's Sword) on サイアス | からぶり (Feign Swing), so that his will 羅刹 starts |
| モクジン | 2 | 魔法ため (Concentrate) | はいすいの陣 (Last Resort) | 気合ため (Focus) |
| モクジン | 3 | メガホン (Megaphone) | 逆転撃 (Reversal) | 散烈拳 |

羅刹 counts as an action. If it starts after 気合ため (Focus), the effect of 気合ため is lost, so 羅刹 has to come first. The モクジン were not beaten every time at level 37. ([diary part 5](https://ameblo.jp/pu2014/entry-12233394115.html), [diary part 11](https://ameblo.jp/pu2014/entry-12235814538.html), [diary part 12](https://ameblo.jp/pu2014/entry-12236022389.html))

## [41288] A good place for combos

Some masters ask for long combos or high combo damage. The game itself names モクジン (Trean) as the best enemy for practice. Almar's Guides shows a place in the Highlands where up to six of them, or six モクヅン (Trunked), appear together.

<!-- illustration:bof4-monster-trean-data-japanese -->
![The data of モクジン (Trean): 60,000 HP, 6,400 EXP and 1,000 zenny. The game says that it never moves and is best for practicing combos because of its high HP.](https://stat.ameba.jp/user_images/20230708/05/sfc-2020/3e/3b/j/o1080081015309524408.jpg?caw=800)

*The data of モクジン (Trean): 60,000 HP, 6,400 EXP and 1,000 zenny. The game says that it never moves and is best for practicing combos because of its high HP.*

Japanese version; photo of the screen. Capcom (game imagery); sfc-2020 (遂に帝国のある大陸へ…ブレスオブファイアⅣうつろわざるもの). [Source](https://ameblo.jp/sfc-2020/entry-12811582599.html).
<!-- /illustration:bof4-monster-trean-data-japanese -->

<!-- illustration:bof4-almar-combo-map -->
![The place for the combos on the map of the Highlands. Ryu stands at a question mark.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire4/Misc/Best%20Spot%20to%20Level%20Combos%20Map%20Location.png)

*The place for the combos on the map of the Highlands. Ryu stands at a question mark.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire IV guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiv/highcombolocation/).
<!-- /illustration:bof4-almar-combo-map -->

<!-- illustration:bof4-almar-trean-heal -->
![Six Trean get 30,000 HP back each. Nina and Ershin are knocked out, and Ursula has 1 HP.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire4/Misc/Combo%20Leveling%20Location%20Enemies%20Fully%20Healing.png)

*Six Trean get 30,000 HP back each. Nina and Ershin are knocked out, and Ursula has 1 HP.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire IV guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiv/highcombolocation/).
<!-- /illustration:bof4-almar-trean-heal -->

<!-- illustration:bof4-almar-combo-32 -->
![A combo of 32 hits on six Trean, for 17,654 damage. The game calls it Marvelous. Cray, Ursula and Ryu stand in front.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire4/Misc/32%20Hit%20Combo.png)

*A combo of 32 hits on six Trean, for 17,654 damage. The game calls it Marvelous. Cray, Ursula and Ryu stand in front.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire IV guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiv/highcombolocation/).
<!-- /illustration:bof4-almar-combo-32 -->

<!-- illustration:bof4-almar-combo-damage -->
![A combo of 26 hits on six Trunked does 20,749 damage. Scias, Cray and Ryu stand in front.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/PS1/BreathofFire4/Misc/High%20Combo%20Damage.png)

*A combo of 26 hits on six Trunked does 20,749 damage. Scias, Cray and Ryu stand in front.*

English version; region and revision not stated. Capcom (game imagery); Almar's Guides (Breath of Fire IV guide). [Source](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiv/highcombolocation/).
<!-- /illustration:bof4-almar-combo-damage -->

<!-- illustration:bof4-steamuser-254-english -->
![A combo of 107 hits on a group of tree monsters does 357,869 damage. Ryu, Scias and Ursula stand in front.](https://images.steamusercontent.com/ugc/10599015527825054060/D9C9BD60082F2753DD951A1C7056949C6B48E7E3/)

*A combo of 107 hits on a group of tree monsters does 357,869 damage. Ryu, Scias and Ursula stand in front.*

English text, Steam version of 2026. Capcom (game imagery); Serges (Steam community screenshot). [Source](https://steamcommunity.com/sharedfiles/filedetails/?id=3698134382).
<!-- /illustration:bof4-steamuser-254-english -->

- Attack them only with magic. The guide says that they strike back at normal attacks, mostly with a knockout.
- They heal almost all damage at the end of a turn, so the practice can go on.
- With six enemies the guide gets at least 18 hits. It passed 30 hits only with the help of dragon spells.
- The dragon spell comes last and has to share an element with the combo. These worked: water and earth or wind and water with 大泥流 (Mud Flow), earth and fire or fire and wind with 大突撃 (Onslaught), water and wind with 大海流 (Flood Tide).

We have not tried this ourselves. ([High Combo Location](https://almarsguides.com/retro/walkthroughs/ps1/games/breathoffireiv/highcombolocation/))

## [41287] What one player measured with 羅刹覇王剣 (Render) and 散烈拳

pu2014 tested both on モクジン (Trean) with サイアス (Scias) at level 70, after 800 battles and with attack raised to 999.

- 羅刹覇王剣 (Render) did about 365 more damage with each hit than the 太刀 (Taegum). The writer takes this to be a bonus from the number of battles.
- 散烈拳 hits three times with a weapon of one hit and six times with a weapon of two hits. As the second skill of a combo it hits eight times, and as the third ten times.
- With ババデル (Bunyan) as master, all 60 hits on six モクジン landed: 267,402 damage on average with the 太刀, and 289,287 with the 羅刹覇王剣.
- With another master, 39.5 of 60 hits landed on average at speed 178, and about 45 at speed 300, 378 and 756. The writer guesses that speed above about 300 no longer helps.

Source: [diary part 13](https://ameblo.jp/pu2014/entry-12236340550.html).

## [41289] The longest combo and the highest damage

These are the results of players, not limits read from the game. We have not tried them.

**Hits.** GAME大宝庫 builds the longest combo in this order, on six モクヅン (Trunked) or モクジン (Trean):

1. リュウ (Ryu) or サイアス (Scias) uses 散烈拳 with a weapon of two hits. ババデル (Bunyan) as master makes every hit land: 36 hits.
2. ばくげき (FaerieAttack) with 20 faerie soldiers: 40 hits.
3. ダンスマカブル (FaerieCharge) with 20 faerie soldiers: 60 hits.

| Result | Source |
| --- | --- |
| 136 hits | The author of GAME大宝庫, after 5,082 fights |
| 137 hits, and 144 when アースラ (Ursula) and リュウ (Ryu) attack again after the combo | bof4.kouryaku.red |
| 147 hits | What GAME大宝庫 takes to be the limit, with every possible extra hit after the combo |

**An early one.** セブンスセンス (Celerity), then two spells that heal or help the whole party, such as two of リフラル (Vitalize). The [enemy guide of ZC Liu](https://alexandria.rpgclassics.com/PSX/breathoffire4/breathoffire4_7.txt) and a [combo guide](https://alexandria.rpgclassics.com/PSX/breathoffire4/breathoffire4_16.txt) both get up to 70 hits from it, as many as クランク (Kryrik) asks for. セブンスセンス (Celerity) works only once in three hours.

**Damage.** The author of GAME大宝庫 reached 890,603 in one combo. It ends with 散烈拳 and then 逆転撃 (Reversal) from アースラ (Ursula), who has 1 HP and the 神火飛矢 (Mortar). Before that, ニーナ (Nina) uses あぶら (Douse) on all six モクジン (Trean), one in each turn. They cure status problems each turn, but the weakness to fire from あぶら stays. Used on all of them in one combo, あぶら did nothing.

**For one big hit** the same site uses リュウ (Ryu) with the ドラゴンブレード (Dragon Blade) on a めだまグミ (Eye Goo):

1. Raise attack and defense as far as they go, with バトルソング (War Shout), ギガート (Might) and カテクト (Protect).
2. はいすいの陣 (Last Resort) turns the defense into attack.
3. Use 気合ため (Focus) until it is full, then シャドウウォーク (Shadowwalk). The other way is みねうち (Backhand) down to 1 HP, then 逆転撃 (Reversal).

**Healing in a combo.** Spells of help work in a chain too. After a second spell, one fifth of the effect of the first one comes again. カテクト (Protect) raises defense by 20%, so リリフ (Heal) after it adds another 4%. Attacks of one element in a row add one fifth of their damage in the same way. bof4.kouryaku.red gets AP back with おやすみなさい (Snooze), then やすむ (Rest), then リフラル (Vitalize). The 夢のクラウン (Dream Ring) keeps the user of おやすみなさい awake.

Sources: [GAME大宝庫, combos](https://game.daihouko.com/bof/4/bof4.konbo.htm), [GAME大宝庫, questions](https://game.daihouko.com/bof/4/bof4.situmon.htm), [GAME大宝庫, masters](https://game.daihouko.com/bof/4/bof4.densyousi.htm), [GAME大宝庫, tests](https://game.daihouko.com/bof/4/bof4.iroiro.htm), [results of the author](https://game.daihouko.com/bof/4/bof4.kanrininjoukyou.htm), and [bof4.kouryaku.red](https://bof4.kouryaku.red/entry37.html).

[Combat](index.md) | [Skill learning](learning.md) | [Status effects](status.md) | [Master index](../master-index.md)

[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
[elements]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Combos/Elemental%20Combos.md
[row]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Combos/In-a-Row%20Combo.md
[skills]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/General%20Table.md
[tracker]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/combos.odin
[menu]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/combo_menu.odin
