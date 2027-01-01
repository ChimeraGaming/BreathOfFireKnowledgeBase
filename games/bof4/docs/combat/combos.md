# [41280] Combo State and Spell Substitution

This reference extends the [connection-roll overview](index.md#41201) with Red Herring's tables and plaught-armor's US `SLUS_013.24` research. Connecting actions, changing the next spell and increasing same-type power are separate operations.

## [41281] Counters and power

plaught-armor locates round combo state at RAM `0x8011DF30`: hit count is u8 at `+0x08`, damage is u32 at `+0x0C`, and sixteen u8 counters begin at `+0x54`. The counter array therefore begins at `0x8011DF84`, agreeing with Red Herring's in-a-row note.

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

[Combat](index.md) | [Skill learning](learning.md) | [Status effects](status.md) | [Master index](../master-index.md)

[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
[elements]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Combos/Elemental%20Combos.md
[row]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Combos/In-a-Row%20Combo.md
[skills]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/General%20Table.md
[tracker]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/combos.odin
[menu]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/combo_menu.odin
