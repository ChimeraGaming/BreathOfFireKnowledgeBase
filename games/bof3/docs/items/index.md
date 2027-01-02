# [31300] Equipment and Items

Compare weight, element and special effects as well as Power or Defense. A stronger weapon can make a character slower, and resistance can matter more than a small Defense increase.

<!-- illustration:bof3-rpgfan-items-menu -->
![The Items menu shows Ryu, Rei and Momo with their levels, HP and AP below a row of category icons.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-018.jpg)

*The Items menu shows Ryu, Rei and Momo with their levels, HP and AP below a row of category icons.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-items-menu -->

<!-- illustration:bof3-pu2014-items-menu -->
![The アイテム menu shows リュウ, レイ (Rei) and ガーランド (Garr) with their levels, HP and AP below the same row of icons.](https://stat.ameba.jp/user_images/20160508/00/pu2014/0a/61/j/o0620035113640145721.jpg)

*The アイテム menu shows リュウ, レイ (Rei) and ガーランド (Garr) with their levels, HP and AP below the same row of icons.*

Japanese version; release not stated. Capcom (game imagery); pu2014 (BOF3\_竜変身禁止08). [Source](https://ameblo.jp/pu2014/entry-12158054792.html).
<!-- /illustration:bof3-pu2014-items-menu -->

This is a selected reference for US PlayStation `SLUS-00422`, based on the source reconstruction at commit `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. It is not a complete catalogue or a retail playthrough. PSP, Japanese and PAL data need separate checks.

Read [stealing and battle drops](steal-and-drops.md) for immediate theft, Pilfer damage, Charm/event state, collected rewards and inventory insertion.

Complete lists in Japanese and English: [weapons](weapons.md), [armor, accessories and fishing gear](armor.md), [items](list.md), [shops and fish trades](shop-lists.md), [magic](../combat/spells.md).

What lies in chests, bags and dressers is listed by place for the [childhood](treasure.md) and the [adult years](treasure-adult.md).

## [31301] Choosing equipment

There are six equipment slots: weapon, shield, helmet, body armor and two accessories. Weapons add Power; shield, helmet and body rows add Defense. Each equipped row's weight subtracts from current Agility before its special bonuses apply, including accessory weight. The ordinary stat helper bounds adjusted values to `0..999`. Sources: [weapon/stat helpers][modifiers], [armor][armor], [accessories][accessories].

<!-- illustration:bof3-gameplay-00935 -->
![Momo, Rei and Ryu receive Demonsbane from a chest in Myria Station.](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjn8oF8yXYZQ9X-h2qD30xMYn1UglsgqWgWBryPMFuaFBmyf13lwRJsVPy1ISH7TN6MHCcGk2WKrlZV7nDfdggsvC-Wg1pTUy3-6WOznV96pk92MAg6S4tFXrmEfJlQgEa5jrJ_NXarpIglaQs93sx36w7R9gBwM6nZGg1woyyTPoqh2IWe0R4aea2J/s1440/ULES00193_00935.jpg)

*Momo, Rei and Ryu receive Demonsbane from a chest in Myria Station.*

Guide image labeled ULES00193; executable revision unverified. Capcom Co., Ltd. (game image, explicitly credited by source image title); SLTE (guide author); ArrPeeGeeZ / Blogger (publication and image host). Screenshot capturer not separately identified. [Source](https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-part-40.html).
<!-- /illustration:bof3-gameplay-00935 -->

<!-- illustration:bof3-labyrinth-final-blow -->
![リュウ (Ryu) takes ファイナルブロー, a knuckle weapon, from a chest in the desert. ニーナ (Nina) and ペコロス (Peco) are with him.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1367674365)

*リュウ (Ryu) takes ファイナルブロー, a knuckle weapon, from a chest in the desert. ニーナ (Nina) and ペコロス (Peco) are with him.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 24日目 「砂塵の彼方へ」). [Source](https://labyrinthwalk.no-mania.com/Entry/842/).
<!-- /illustration:bof3-labyrinth-final-blow -->

The inspected Claymore row has Power `43` and weight `10`; Flare Sword has Power `38`, weight `4` and Fire element. Damage also depends on the target and attack. RRPG's Japanese weapon guide distinguishes Claymore's actual weight `10` from a displayed value of `8`. Display and applied values need separate release checks. Sources: [US rows][table-data], [RRPG weapons](https://rrpg.jp/breath_of_fire_3/weapon.html).

Check the resulting statistics on the comparison screen. [Combat](../combat/index.md) explains Agility and EX turns; [characters](../characters/index.md) distinguishes base and current stats.

## [31302] Inventory and ownership

Items, weapons, armor and accessories each have `128` inventory ID slots and `128` quantity slots. Vital items use a separate `32`-byte ID list. Equipment and fishing equipment are stored separately. These capacities are not counts of obtainable items. Sources: [inventory declarations][inventory], [save fields][save].

`Item_Count(category, id, 0)` searches inventory. Nonzero mode counts equipped copies on character records whose party flag bit 0 is set. For accessories it also counts the rod and equipped lure quantity. A requirement using inventory only differs from one adding both modes. [Source: `Item_Count`][count]. Keep different old weapons when working toward [D'Lonzo's requirement](../masters/index.md).

The named stack limit is `99`. When adding to an existing stack, `Item_Add` clamps overflow to `99` and returns failure even though the quantity changed. A new slot stores the byte-sized requested count directly. ID `0`, a zero byte count and a full category without a reusable slot fail. This routine is not validation for arbitrary edited quantities. [Source: `Item_Add`][add].

## [31303] Selected recovery and growth effects

These menu effects were traced through the item ID, dispatch table and handler. Battle availability and targeting are separate checks.

| Item | Category 0 ID | Menu effect |
| --- | ---: | --- |
| Healing Herb | `3` | Restore up to 40 HP to one character |
| Vitamin | `4` | Restore up to 100 HP to one character |
| Multivitamin | `5` | Restore one character's HP to its current maximum |
| Vitamins | `6` | Restore up to 100 HP to each field-party member |
| Wisdom Seed / Wisdom Fruit | `7` / `8` | Restore up to 20 / 100 AP to one character |
| Life Shard / Magic Shard | `25` / `26` | Add 1 to base and current maximum HP / AP |
| Power Food / Protein | `27` / `28` | Add 1 to base and current Power / Defense |
| Swallow Eye / Fish Head | `29` / `30` | Add 1 to base and current Agility / Intelligence |

Recovery stops at the current maximum. Stat increases use bounded helpers and do not bypass `999`. Sources: [IDs][item], [dispatch rows][dispatch], [effect bodies][effects], [recovery/stat helpers][modifiers].

## [31304] Selected equipment bonuses

These adjustments apply in addition to row Power, Defense and weight.

| Equipment | Additional source adjustment |
| --- | --- |
| Magician Rod / Beryl Rod | Intelligence +3 / +5 |
| Ouroboros | Intelligence +10; Death and Status resistance adjustments +1 |
| Seeking Sword | Defense, Agility and Intelligence +5 each, after weapon weight |
| Burglar Garb | Agility +5 after armor weight |
| Mind Shield | Intelligence +5; Psionic resistance adjustment +2 |
| Titan Belt / High Boots | Power +10 / Defense +5 |
| Speed Boots / Wisdom Ring | Agility +10 / Intelligence +30 |
| Homing Bomb | Accuracy adjustment +30 percentage points, subject to helper bounds |

Sources: [`Char_ApplyWeapon`][modifiers], [`Char_ApplyArmor`][armor], [`Char_ApplyAccessories`][accessories]. A resistance adjustment changes a tier, not a percentage. `Char_AddResistance` treats zero specially by setting tier `7`. Positive changes stop at `6`; negative changes are ignored once the tier is `6` or `7`. Ring of Fire's zero argument therefore has an effect. [Source: helper][modifiers]. [Enemy resistance fields](../enemies/index.md#31409) describe the separate slots.

## [31305] Family-specific weapons

The checked normal-attack damage path doubles calculated base damage for these pairs. Later hit, status, element and damage-limit processing still applies.

| Enemy family byte | Weapons tested by `Battle_CalcDamage` |
| --- | --- |
| `1`, Dragon | Dragon Blade, Dragon Spear, Dragonfang |
| `4`, Demon | Demonsbane, Holy Avenger, Aries Spear |

The test requires a party attacker and enemy target, and uses the stored family rather than the enemy's name or sprite. It does not establish the same bonus for every skill using that weapon. [Source: `Battle_CalcDamage`][damage].

## [31306] Fixed tables and addresses

The upstream wiki documents these locations in US `BIN/ETC/GAME.EMI` entry 0. Payload offsets start at the entry payload; archive offsets start at the EMI file. RAM addresses apply while the entry is resident. Counts include `Nothing`.

| Table | Rows | Row bytes | Payload offset | Archive offset | RAM address |
| --- | ---: | ---: | --- | --- | --- |
| Items | 92 | `0x12` | `0x33164` | `0x33964` | `0x801C8964` |
| Vital items | 16 | `0x10` | `0x337DC` | `0x33FDC` | `0x801C8FDC` |
| Weapons | 83 | `0x18` | `0x338DC` | `0x340DC` | `0x801C90DC` |
| Armor | 68 | `0x16` | `0x340A4` | `0x348A4` | `0x801C98A4` |
| Accessories | 52 | `0x14` | `0x3467C` | `0x34E7C` | `0x801C9E7C` |

Offsets are credited upstream measurements, not independently measured retail-file results here. Source headers also assert counts and strides. Sources: [pinned wiki][wiki], [record constants][records], [EMI format](../file-formats/emi.md).

## [31307] Record fields

Names occupy 12 bytes in the game's text encoding. A full-width name need not have a terminator. Offsets below are row-relative. `u16` is a little-endian unsigned halfword; other listed fields are bytes. A description is a text resource ID.

| Record | Fields after the name |
| --- | --- |
| Item | Flags `+0x0C`; type `+0x0D`; description `u16 +0x0E`; base price `u16 +0x10` |
| Vital item | Description `u16 +0x0C`; padding `+0x0E` |
| Weapon | Equip mask `+0x0C`; flags `+0x0D`; type `+0x0E`; element `+0x0F`; weight `+0x10`; sound index `+0x11`; Power `+0x12`; padding `+0x13`; description `u16 +0x14`; base price `u16 +0x16` |
| Armor | Equip mask `+0x0C`; flags `+0x0D`; type `+0x0E`; weight `+0x0F`; Defense `+0x10`; padding `+0x11`; description `u16 +0x12`; base price `u16 +0x14` |
| Accessory | Equip mask `+0x0C`; flags `+0x0D`; type `+0x0E`; weight `+0x0F`; description `u16 +0x10`; base price `u16 +0x12` |

A base price does not establish availability or final shop charges. Sources: [declarations/assertions][item], [upstream text/row notes][wiki].

## [31308] Categories, types and equipment masks

Category selects a table: `0` item, `1` weapon, `2` armor, `3` accessory, `4` vital item. Type selects an icon and equipment role: `1` weapon, `2` shield, `3` helmet, `4` body armor, `5` accessory, `10` lure and `11` rod. Rods and lures are accessory-table rows but fail the ordinary six-slot equipment test. Sources: [types][item], [`Item_CanEquip`][can-equip].

Equipability bits `0..7` are Ryu, Nina, Garr, Teepo, Rei, Momo, Peco and Whelp. `Item_CanEquip` requires the character bit and matching slot. Type `5` fits either accessory slot. A mask check alone does not validate a slot. [Source: masks/slots][character].

## [31309] Follow flag consumers

Some pinned header names are misleading. Use the actual readers of each bit.

| Raw bit | Inspected use |
| --- | --- |
| `0x01` | Predicate mode 1 requires it for ordinary items; Faerie Tiara also needs field cell code `0xAE` |
| `0x02` | Predicate mode 2 requires it for selectable rows |
| `0x08` | Predicate mode 3 rejects it when set, implementing unsellability |
| `0x10` | Battle routing chooses a whole-side target path |
| `0x20` | Target selection starts on the enemy side |
| `0x40` | Battle routing opens a target-selection path |
| `0x80` | Allows the opposite side, or selects both sides without a picker |

The header calls `0x80` `ITEM_USABLE_MENU`, but battle routing uses it for targeting. The menu predicate checks `0x01`. Symbol names alone are not evidence for semantics. Bit `0x04` is outside the consumer checks summarized here. Sources: [declarations][item], [`Item_PassesTest`][predicate], [`Battle_RouteItemTarget` and target handlers][routing], [upstream interpretation][wiki].

The [Faerie Tiara menu route](../fairy-village/entry-and-story.md#31816) follows its story-item flag through direct handler dispatch and the selected quantity's addition/deduction.

## [31310] Save fields and references

US `SaveData` inventory ID rows start at `+0x774`, quantities at `+0x974`, and vital IDs at `+0xB74`. Ordinary category `c`, slot `s`, is `base + c * 128 + s`. These are payload offsets. Sources: [save assertions][save], [save containers](../save-data/index.md).

Reference byte order depends on the structure. Shop slots store category then index. Enemy drop halfwords store index in the low byte and category in the high byte. Chests store memory flag, index, category. Sources: [shop/chest declarations][item], [steal decoding][steal].

## [31311] References and remaining work

The [shop reference](shops.md) follows discount priority, unit-price rounding, antiques, quantity checks, payment and equipment swaps.

RRPG has Japanese lists of [weapons](https://rrpg.jp/breath_of_fire_3/weapon.html), [armor](https://rrpg.jp/breath_of_fire_3/equip.html), [accessories](https://rrpg.jp/breath_of_fire_3/accessory.html), [usable items](https://rrpg.jp/breath_of_fire_3/item.html) and [enemy equipment rewards](https://rrpg.jp/breath_of_fire_3/drop.html). Localized names and guide claims need checks before becoming US tables here.

Acquisition routes, full shop stock generation, equipment-as-item effects, special attacks, text decoding and release comparisons remain incomplete. This chapter consolidates existing work credited in the [credits](../credits/index.md).

Related: [enemies](../enemies/index.md), [masters](../masters/index.md), [fishing/Manillo trades](../fishing/index.md), [village rewards](../fairy-village/mechanics.md), [maps](../maps/index.md), [findings](../research/index.md#32502). [Return to the master index](../master-index.md).

[modifiers]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_modifiers.c
[armor]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_apply_armor.c
[accessories]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/character/char_apply_accessories.c
[table-data]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1084-L1100
[inventory]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/inventory.h
[save]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h
[count]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_count.c
[add]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_add.c
[item]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h
[dispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/new_game_characters.c#L825-L866
[effects]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/start/08/menu_item_use.c#L12-L168
[damage]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L1821-L1835
[wiki]: https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/data/records.md
[records]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/records.h
[can-equip]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_can_equip.c
[character]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/character.h
[predicate]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_passes_test.c
[routing]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L835-L920
[steal]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/bmagic/magic216/00/steal.c#L71-L84
