# [11300] Equipment and Items

Selected USA SNES inventory, equipment and acquisition readers from rages4calm's recompilation at 492eeecab2f93acaf41d04cde1f533c31d5c522a. This is a format and behavior reference, not a complete item catalogue.

<!-- illustration:bof1-rpgfan-shop-counter -->
![Ryu, Ox, Bleu and Karn stand at the counter of a weapon shop. Nanai, Tantar and Spring share this shop layout, so the town cannot be told from the picture.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-ss-09.gif)

*Ryu, Ox, Bleu and Karn stand at the counter of a weapon shop. Nanai, Tantar and Spring share this shop layout, so the town cannot be told from the picture.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. Layout compared with the VGMaps maps of Nanai, Tantar/Tuntar and Spring. [Source](https://www.rpgfan.com/gallery/breath-of-fire-screenshots/).
<!-- /illustration:bof1-rpgfan-shop-counter -->

<!-- illustration:bof1-poppo-shop-counter -->
![The shopkeeper welcomes リュウ (Ryu) to the ぶきや (weapon shop) in the town at ナナイ (Nanai).](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/02/4a60a0739e2219222213912a634dfa63.png)

*The shopkeeper welcomes リュウ (Ryu) to the ぶきや (weapon shop) in the town at ナナイ (Nanai).*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃2). [Source](https://studiopoppo.jp/poppoblog/game-play/52875/).
<!-- /illustration:bof1-poppo-shop-counter -->

Full lists in Japanese and English: [weapons](weapons.md), [armor and accessories](armor.md), [items](list.md), [shops](shops.md).

Contents: [packed words](#11301), [record lookup](#11302), [equipping](#11303), [shops](#11304), [containers](#11305), [hidden items](#11306), [existing options](#11307), [limits](#11308).

What lies in chests, dressers and jars is listed by place for the [first half](treasure.md) and the [second half](treasure-2.md).

## [11301] An inventory entry is more than an item ID

The inspected readers use little-endian two-byte words at WRAM $7E:5140 plus two times the bag slot. They separate the word as follows:

| Bits | Reader use |
| --- | --- |
| 0-7 | Index within an item category |
| 8-11 | Quantity |
| 12-13 | Category |
| 14-15 | Not assigned a meaning here |

A zero quantity can leave an old item index behind. BofMenuInfoBeforeFrame explicitly clears such a stale word before its optional unequip swap. Checking only the low byte would therefore mistake some empty entries for owned items. [Bag readers and empty-slot handling](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L317).

BofGameDataBagSlots returns a count of 48 before event flag 0, and 64 afterward or with the port's full-bag option. Its stackable test accepts category 0 and an index below $20 after masking to seven bits; sorting merges those items into stacks of at most nine. These are the existing implementation's rules, not permission to put arbitrary quantities into every word. Its preservation key retains bits outside the quantity nibble. [BagSlots, stackable, totals and sorted_bag](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gamedata.c).

## [11302] Categories select different ROM records

The record helper follows CPU $81:92F2 plus four times the category to obtain a 16-bit base and a one-byte stride. It indexes within CPU bank $A7 and wraps the resulting address to 16 bits. BofRandoItemName gives these explicit USA table choices:

| Category | CPU base | Headerless file base | Stride |
| --- | --- | --- | --- |
| 0, items | $A7:F200 | 0x13F200 | 14 bytes |
| 1, weapons | $A7:E200 | 0x13E200 | 16 bytes |
| 2, armor | $A7:E800 | 0x13E800 | 16 bytes |

The name reader examines at most eight bytes. For category-0 indices below eight it instead formats the 16-bit amount at record +9 as gold. Those entries must not be treated as ordinary stackable consumables merely because they share a category. Category 3 receives a fallback label rather than an established record layout. [record](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L98), [BofRandoItemName and LoROM conversion](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_rando_gen.c#L307).

Selected equipment fields used by the comparison reader are flags at +8, equip mask at +$0C, weight at +$0E and power at +$0F. A universal 16-byte stride would misread category-0 items.

## [11303] Equip masks are exclusion tests

classify models original routine $80:DC83. It selects the character's mask byte from $81:959F. A nonzero intersection with record +$0C rejects the equipment. A set matching bit therefore means exclusion in this reader, rather than permission.

For category-1 weapons, flag $20 at record +8 selects the two-handed class. For category-2 armor, bits $01, $02, $04 and $08 select accessory, helmet, body armor and shield respectively, in that tested order. Category-0 items use their own accessory test. A valid category alone does not make an item equippable. [classify](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L160).

In a live member block, the modeled equipment words are weapon +$68, shield +$6A, body +$6C, helmet +$6E and accessories +$44/+$46. The comparison's wear helper clears the shield when selecting a two-handed weapon, citing original path $87:E567. Its recalc accumulates weight from weapon and the three armor slots with a 255 cap, then subtracts it from base ACT with a zero floor. Accessory-specific adjustments are separate. This is a selected source model; its optional balance branches are not an unmodified-game formula for every status. [wear and recalc](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L120).

The [derived-stat reference](derived-stats.md) adds full-word accessory comparisons, operation order, status overrides and the separately truncated +$5B calculation. It distinguishes the credited C copies from guarded original instructions and host refresh events.

## [11304] Shop bytes are not inventory words

shop_word reads a 16-bit stock pointer at $A7:F900 plus twice the shop number, then the highlighted stock byte. For shops below 18 it constructs category-0 quantity-one words. In equipment shops, stock IDs below $60 become weapon words; larger IDs become armor words with $60 subtracted.

<!-- illustration:bof1-rpgfan-shop-list -->
![A shop's buying list shows eight items and their prices. The cursor is on GaiaMask at 8000G, beside eight character portraits.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-ss-08.gif)

*A shop's buying list shows eight items and their prices. The cursor is on GaiaMask at 8000G, beside eight character portraits.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-screenshots/).
<!-- /illustration:bof1-rpgfan-shop-list -->

<!-- illustration:bof1-poppo-shop-list -->
![A Japanese buying list shows eight items with prices in Z, from やくそう at 13Z to きんののべぼう at 65000Z.](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/04/87e4d8b940a522f2d460d23d8c844e42.png)

*A Japanese buying list shows eight items with prices in Z, from やくそう at 13Z to きんののべぼう at 65000Z.*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃10). [Source](https://studiopoppo.jp/poppoblog/game-play/53618/).
<!-- /illustration:bof1-poppo-shop-list -->

The randomizer's stock reader checks 36 nine-byte stock blocks and scans at most eight entries per shop, stopping at a zero byte. Those checks describe the expected USA table layout. Randomized or Definitive stock can replace the highlighted byte before the menu comparison sees it. [shop_word](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L235), [BofRandoShopWord and BofRandoShops](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_rando_gen.c#L256).

## [11305] Chests connect coordinates, content and flags

The existing [six-byte room-item walk](../file-formats/index.md#10701) leaves several fields unnamed. BofRandoLocate additionally identifies two coordinate words followed by the item word. A leading flag byte fb selects the chest flag group; list entry e uses flag number 8*fb+e under WRAM $7E:5400.

The low nibble of the second coordinate word is the container kind: 0 is a chest, 1-6 are trapped variants and 7 is a drawer or pot. Bit 0 of the first coordinate word terminates the list. The source masks coordinate low nibbles before recording locations. Container bits are not part of the coordinate or item ID. [Original path references and BofRandoLocate](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_rando_gen.c#L1).

The reader caps its list walk at eight entries. That is a reader boundary, not a separately demonstrated universal map-engine limit.

## [11306] Hidden search records have another format

The same source follows hidden-list pointers at $8C:D800 plus twice the map ID. Its six-byte records contain:

| Word | Source interpretation |
| --- | --- |
| 0 | X bits, low category bits, bit 15 end marker |
| 1 | Y bits |
| 2 | Low-byte item index, high-byte flag number |

The reader constructs a quantity-one item word using the low two bits of word 0. It preserves X bits through mask $7FF0 and Y through $FFF0. This is a different termination and flag convention from chests. The source cites $80:D2FA for constructing the item word and $87:A2E9 for giving it.

Four equipment-fishing locations are read from LDX immediate operands in $87:A4C2's return paths. Their common give routine at $94:EA6C lacks the gold-bag path. That establishes a restriction of these inspected fishing gives, not every conceivable item-delivery routine. [Locate and source comments](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_rando_gen.c#L1).

## [11307] Original consumers and optional conveniences

The port's optional sorting, full-bag, comparison and take-off-gear features are separate changes. Take-off-gear guides the original slot swap through an empty entry; it does not establish that every equipment slot is normally removable through the unmodified menu. [Take-off behavior](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_menuinfo.c#L525).

The shared give hooks identify $94:EAAB as the stack-or-new-slot path and $94:EA6C as the count-in-place path, with the item word at direct-page $00/$01. Progress records can observe those entries, while other extensions can alter the give. A hook observation and the complete original routine have different evidential scope. [Give source](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_give.c), [original entry descriptions](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_progress.c#L14).

The [item-grant reference](item-grants.md) follows the guarded carry routes and the native one-unit delivery. It also records a 63-versus-64 expanded-bag discrepancy between two native consumers; neither count should be treated as a universal original-game limit.

The [status and casting reference](../combat/status-and-casting.md) adds the original shield-byte gate and attributed field-item entry contracts, separately from optional accessory protection and added Ryu spells.

## [11308] Version and catalogue limits

RAM bag addresses, live member offsets, ROM record addresses and [save-file offsets](../save-data/index.md) are different locations. No direct save-file inventory mapping or GBA equivalent is established here.

Pelador's repository contains useful code, but its [table-list coordinates](https://github.com/pelador/Breath-of-Fire-Rando/blob/4379ba8dc623461ed0b6114c822d313988a1aba9/tables/tables_list.txt) overlap the separate [II/Painsong catalogue](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/tables/tables_list.txt). An unchecked table-list name must not be promoted to a verified I address. This chapter instead uses the cited USA I readers. Complete item effects, special sell/use restrictions, all acquisition paths and regional changes remain open.

## [11380] Equipment pickups

Clog and Rod5 are pictured at their pickup locations in tankMage's [SNES walkthrough](https://retromaggedon.com/index.php/breath-of-fire-walkthrough-snes-gba/).

<!-- illustration:bof1-original-clog-find -->
![The pickup message names Clog beside a dock.](https://retromaggedon.com/wp-content/uploads/2022/08/Breath-of-Fire-Guide-Fig15.jpg)

*The pickup message names Clog beside a dock.*

English SNES guide image; exact region and revision unverified. Capcom: game imagery. tankMage: guide author. RetroMaggedon Gaming: publication; individual capturer unstated. [Source](https://retromaggedon.com/index.php/breath-of-fire-walkthrough-snes-gba/).
<!-- /illustration:bof1-original-clog-find -->

<!-- illustration:bof1-original-rod5-find -->
![Bleu, Nina, Ox and Ryu receive Rod5 inside a room in Tunlan.](https://retromaggedon.com/wp-content/uploads/2022/08/Breath-of-Fire-Guide-Fig18.jpg)

*Bleu, Nina, Ox and Ryu receive Rod5 inside a room in Tunlan.*

English SNES guide image; exact region and revision unverified. Capcom: game imagery. tankMage: original guide author. RetroMaggedon Gaming: publisher; individual capturer unstated. [Source](https://retromaggedon.com/index.php/breath-of-fire-walkthrough-snes-gba/).
<!-- /illustration:bof1-original-rod5-find -->

<!-- illustration:bof1-poppo-rod5-find -->
![The message says たくみのさお is taken, in the same room in Tunlan (音楽の国). The English version calls it Rod5.](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/07/7d4a9df39e6ff3813ac8bb50b28148fc.png)

*The message says たくみのさお is taken, in the same room in Tunlan (音楽の国). The English version calls it Rod5.*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃20). [Source](https://studiopoppo.jp/poppoblog/game-play/54412/).
<!-- /illustration:bof1-poppo-rod5-find -->

## [11381] The BrokenSD and Chun-Li

The BrokenSD cannot be repaired, but it has a secret in the SNES version. If it is equipped during the fight with Tyr and the conditions for the Good Ending are met, Chun-Li turns up in Drogen at the end of the game. Novalia_Spirit found this in the code of the SNES version. Scintilla equipped it many times against Tyr in the GBA version, and Chun-Li never appeared. Source: [part 53](https://lparchive.org/Breath-of-Fire/Update%2053/) of Scintilla's playthrough, which spells the town Drogan.

<!-- illustration:bof1-gif-chun-li-drogen -->
![Chun-Li, at the lower left, kicks away at the rubble in Drogen at the end of the game. The picture moves.](https://lparchive.org/Breath-of-Fire/Update%2053/9-brokensd.gif)

*Chun-Li, at the lower left, kicks away at the rubble in Drogen at the end of the game. The picture moves.*

SNES version, shown in a playthrough. Capcom (game imagery); Scintilla (Breath of Fire playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire/Update%2053/).
<!-- /illustration:bof1-gif-chun-li-drogen -->

[Weapon effects and attack consumers](../combat/attack-effects.md) | [Combat and rewards](../combat/index.md) | [Maps](../maps/index.md) | [Engine flags](../engine/index.md#10803) | [Resource directory](../resources/index.md) | [Master index](../master-index.md)
