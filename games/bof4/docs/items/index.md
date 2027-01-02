# [41400] Items and Crafting

plaught-armor's USA PlayStation notes at `8906ac0` trace the junk smith's input, recipe and delivery routines. Red Herring's separate USA notes locate two armor-trigger consumers. These are source references, not a tested recipe or regional compatibility list.

<!-- illustration:bof4-find-ammonia-cliff -->
![Ryu and Nina find Ammonia in a bag on a ledge at Cliff. It revives a fallen member.](https://lparchive.org/Breath-of-Fire-IV/Update%2003/8-Breath_of_Fire_IV_00139.jpg)

*Ryu and Nina find Ammonia in a bag on a ledge at Cliff. It revives a fallen member.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2003/).
<!-- /illustration:bof4-find-ammonia-cliff -->

<!-- illustration:bof4-rpgfan-battle-equip -->
![Ershin's equipment is changed during battle. The text for ラプタークロー gives attack 24, weight 1 and a wind-type shot.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0228.gif)

*Ershin's equipment is changed during battle. The text for ラプタークロー gives attack 24, weight 1 and a wind-type shot.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-battle-equip -->

<!-- illustration:bof4-lp-ershin-equip -->
![Ershin is choosing armor on the camp equip menu. The text for Defender gives defense 30, weight 5 and Barrier at the start of combat.](https://lparchive.org/Breath-of-Fire-IV/Update%2050/5-Breath_of_Fire_IV_02655.jpg)

*Ershin is choosing armor on the camp equip menu. The text for Defender gives defense 30, weight 5 and Barrier at the start of combat.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2050/).
<!-- /illustration:bof4-lp-ershin-equip -->

Contents: [smith state](#41401), [ingredients](#41402), [rule order](#41403), [examples](#41404), [armor consumers](#41405), [limits](#41406).

## [41401] The smith keeps selection and delivery state

The notes identify `AREAS013`, overlay `ov_801f0800_444`, with state at `0x801F4388`. Selected item IDs occupy `+0x08`, `+0x0A` and `+0x0C`. Routine `0x801F1D80` takes the three items through GIVE kind 0 with quantity -1. Recipe routine `0x801F16F4` sets the result at `+0x02` and the matched rule at `+0x01`; `0x801F1F28` gives the armor. Result `0xFF` is delivered as armor 48, Stout Mail. These RAM addresses depend on the loaded overlay. [Native smith notes][smith].

## [41402] Seven junk IDs feed one recipe table

Table `0x801F421C` has four-byte records described as `{item, element, opposite element, 0}`. The note's element numbers belong to this recipe table.

| Item ID | Ingredient | Recipe category |
| --- | --- | --- |
| 81 | Glass Shard | Plain, `0xFF` |
| 82 | Iron Scraps | Plain, `0xFF` |
| 114 | Bent Screw | Plain, `0xFF` |
| 115 | Old Tire | Earth, 1 |
| 116 | Dirty Filter | Wind, 0 |
| 117 | Burnt Plug | Fire, 2 |
| 118 | Rusty Pipe | Water, 3 |

Wind opposes earth; fire opposes water. Ingredient order does not matter in the reported recipe. [Recipe table][smith].

## [41403] The first matching rule wins

| Priority | Ingredient condition | Armor result |
| --- | --- | --- |
| 1 | Three different plain items, three different elements, or an opposing elemental pair | 48 Stout Mail, failure |
| 2 | Two non-opposing elements; third item adds no third element | 49-52, according to the elemental pair |
| 3 | Two different plain items and an element | 53-55, according to the plain pair |
| 4 | Three identical ingredients | 56-62, according to the ingredient |
| 5 | A plain pair, after earlier rules fail | 63-65 |
| 6 | An elemental pair and a plain item | 66-69 |

The notes report checking all 84 unordered three-ingredient multisets. That is the original researcher's check, not an independent result here. The failure test precedes the otherwise useful two-element rule. [Ordered rules][smith].

## [41404] Examples derived from those rules

| Three ingredients | Reported rule implies |
| --- | --- |
| Dirty Filter, Burnt Plug, Glass Shard | 49 Booster |
| Dirty Filter, Burnt Plug, Rusty Pipe | Failure: three different elements |
| Iron Scraps, Bent Screw, any one elemental ingredient | 53 Orihalcyon |
| Three Iron Scraps | 56 Mithril Rig |
| Two Iron Scraps, Glass Shard | 63 Heavy Armor |
| Two Burnt Plugs, Glass Shard | 66 Flame |

These examples distinguish rule priority from a simple elemental majority. They do not establish junk acquisition rates or every invalid-input response. [Recipe outcomes][smith].

## [41405] Stat rebuilds and automatic spells use different consumers

The notes place armor stat effects in rebuild `0x80193950`, jump table `0x8018D978` and helper `0x801946E8`. Examples include Orihalcyon's critical bonus, Psychometer's Wisdom bonus and Lightning's Agility/Dodge bonuses. Recipe selection alone does not describe those effects. [Armor-effect switch][smith].

Red Herring separately locates Defender's Barrier trigger at `BTLMOVE.EMI` file offset `0x5B5C`, RAM `0x801CDB5C`, and Quicksilver's Speed trigger at file offset `0x5B6C`, RAM `0x801CDB6C`. That note describes the start of the player's turn; plaught-armor's summary calls them battle-start effects. Their exact trigger ordering remains unresolved, so neither wording is generalized to every armor. [Red Herring's original armor note][armor].

## [41406] Related systems and remaining gaps

[Inventory records](../save-data/inventory.md) describe stored goods, [battle rewards](../combat/rewards.md) describe a separate acquisition path, [Master rewards](../masters/index.md) include variable item IDs, and [Fairy Village crops](../fairy-village/index.md) have their own recipe and timing state.

The [armor-consumer reference](armor-consumers.md) adds the original dispatch range, halfword Wisdom stores and Midas' damage-to-payout arithmetic. It does not resolve automatic-spell scheduling.

The smith note labels part of its junk-source list as wiki information not checked in code. Exact junk drops, input validation, complete armor-trigger ordering and non-USA equivalents remain open. The port's optional restored-shop stock and prices are separate changes, not original smith behavior.

[Treasure, place by place](treasure.md) | [Research](../research/index.md) | [Source credits](../credits/index.md) | [Master index](../master-index.md)

[smith]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md#the-junk-smith
[armor]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Equipment/Armor/Ershin%27s%20Special%20Armor.md
