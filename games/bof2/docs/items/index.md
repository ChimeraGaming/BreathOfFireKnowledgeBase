# [21300] Equipment and Items

Selected original USA SNES consumers from rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe. Offsets are headerless file offsets unless prefixed CPU or WRAM. These notes do not cover every item or the GBA port.

<!-- illustration:bof2-native-shop-comparison -->
![The shop lists equipment beside party portraits and green stat changes for several characters.](https://raw.githubusercontent.com/rages4calm/BreathOfFire2SNESRecomp/f4035f30dba55866272335673f8f31c3c562329c/docs/images/shop_compare.png)

*The native project's optional shop comparison shows which party members benefit from equipment. It illustrates that added interface, not the original shop calculations.*

USA SNES-based native project at f4035f3; optional comparison interface. Capcom (original game imagery); rages4calm and contributors (native project and screenshot publication); GitHub (host). Capturer not separately named. [Source](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/README.md#battles-and-menus).
<!-- /illustration:bof2-native-shop-comparison -->

<!-- illustration:bof2-erio-04-01-in-21300-japanese -->
![The weapon shop in コルセアの町 (Coursair), from the ろっかくぼう (HexadST) for 250 Z to the てつのこう (SteelAR) for 120 Z.](https://eriomura.sakura.ne.jp/images/games/burefai2/4/bure086.jpg)

*The weapon shop in コルセアの町 (Coursair), from the ろっかくぼう (HexadST) for 250 Z to the てつのこう (SteelAR) for 120 Z.*

Japanese version on Nintendo Switch Online. Capcom (game imagery); eriomura.com (ニンテンドースイッチオンライン　ブレスオブファイア2　第四話). [Source](https://eriomura.com/blog/4001).
<!-- /illustration:bof2-erio-04-01-in-21300-japanese -->

Every weapon, piece of armor, item and shop in Japanese and English has a page of its own: [weapons](weapons.md), [armor and accessories](armor.md), [items](list.md) and [shops](shops.md). What lies in chests, dressers and shelves is listed by place for the [first half](treasure.md) and the [second half](treasure-2.md).

Contents: [inventory](#21301), [records](#21302), [equipment](#21303), [weight](#21304), [prices](#21305), [money](#21306), [community notes](#21307), [gaps](#21308).

## [21301] Bag words and empty entries

code_03B613 scans 48 two-byte entries at WRAM $7E:5060 through $7E:50BF. It checks the low nibble of each entry's high byte and clears both bytes when that nibble is zero. A stale low-byte item ID alone is therefore insufficient evidence that the party owns an item. [Cleanup loop](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L7447).

The equipment-list filter code_039A6C reads the low byte as the item ID and the high byte's upper nibble as a category selector. The price routine separately takes quantity from the high byte's low nibble. These consumers establish distinct index, category and count fields. They do not establish that every four-bit quantity is a valid normal stack size. [List filter](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L3876), [quantity read](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L16742).

## [21302] Table fields and category construction

The catalogue identifies 256 sixteen-byte item rows at 0x70000. code_03B606 masks an item index to eight bits and multiplies it by sixteen. code_03F8B1 reads at most eight name bytes and stops earlier at zero. The table fields relevant here are:

| Row offset | Width | Catalogue/consumer use |
| --- | --- | --- |
| +$08 | 2 | Base price |
| +$0A | 2 | Description pointer |
| +$0C | 1 | Target/use/restriction switches |
| +$0D | 1 | Equip mask |
| +$0E | 1 | Catalogue power field; [battle retention input](../combat/action-use.md#21255) for the selected item-use path |
| +$0F | 1 | Weight/type bits; a separate [battle effect selector](../combat/action-use.md#21257) masks its low five bits |

Sources: [structure legend](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/STRUCTS.md), [index helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L7435), [name reader](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L16981).

code_03B83B constructs high-byte category/count values by item ID: below $5C gives $01; $5C through $B2 gives $11; $B3 and above gives $21. This path does not read a standalone item-type byte at +$0A. Painsong's older schema labels +$0A as itemtype and the next byte unknown, while the later catalogue describes a two-byte pointer. Keep that naming difference visible. [Category construction](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L7757), [abyssonym's schema](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/tables/item_table.txt).

## [21303] Equip permission uses a positive mask match

After its category and type tests, code_039A6C intersects record +$0D with the selected character mask at direct-page $34. A zero intersection rejects the item; a nonzero intersection returns carry clear. This is a positive permission test. The I reader's exclusion-mask convention must not be carried into II.

For one branch, the filter compares record +$0F's upper two bits against the requested equipment type. Other list branches use different tests, including record +$0C bit 1. A single equip-mask match is therefore not the whole eligibility rule. [Filter branches](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L3876).

The catalogue's character equipment words occupy +$16 weapon, +$18 shield, +$1A armor, +$1C helmet and +$1E/+$20 accessories. These are character-record-relative offsets, not bag positions or ROM item fields. [Character structure](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/STRUCTS.md).

## [21304] Weight shares a byte with type information

code_03B528 masks record +$0F with $3F before adding weight. Treating the entire byte as weight would include its equipment-type bits. The accumulator saturates at 255 on an eight-bit carry.

code_03B511 feeds this loop the shield, armor and helmet words. The weapon is not an input to that particular loop. code_03B4EE later subtracts the accumulated weight from derived agility and floors underflow to zero. Accessory changes and union bonuses have separate consumers, so this does not replace a complete ACT calculation. [Weight accumulation](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L7292), [subtraction](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L7270), [union reference](../combat/shaman-union.md#21244).

## [21305] Resale halves each unit before multiplying

code_03F6DA selects full price; code_03F6DD selects the halved-price path. Both read the unsigned 16-bit base price at row +8 and multiply it by quantity q from the packed word.

    full total = base_price * q
    half total = floor(base_price / 2) * q

The shift occurs before multiplication. For an illustrative base price 3 and quantity 2, the half-price expression gives 2, rather than floor(3*2/2)=3. This is an arithmetic example, not a claim that a particular retail item has that price.

The caller at loc_03EDA2 checks the item's restriction predicate before requesting the half-price display. code_03B664 rejects record +$0C bit 7, consistent with Painsong's cant_be_sold label. A price field by itself does not make an item sellable. [Price entries](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L16716), [restricted sale path](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L15315), [predicate](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L7494).

## [21306] Party-money addition has an explicit cap

code_03F7A4 adds a 24-bit amount to WRAM $7E:504A-$7E:504C. It clamps carry overflow or a result of at least $989680 to $98967F, which is 9,999,999. This is an original addition consumer, whereas the save editor's 999,999 limit is an interface constraint.

code_03F807 subtracts a 24-bit amount in temporary work first. When funds are insufficient it returns before storing the result to party-money RAM. These observations do not establish the bank reserve's cap or prove that every other money-writing path enforces the same limit. [Addition and subtraction](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L16833), [save editor limits](../save-data/index.md#21905).

## [21307] Existing community explanation

Fionordequester's [forum notes](https://archive.vg-resource.com/thread-38347.html) credit Nitrodon and Ben Siron. Arceor_Koga's [related Reddit post and comments](https://www.reddit.com/r/breathoffire/comments/k46n69/walkthrough_the_fire_flames_with_breath_of_fire/) supply another text version. They cover the retranslation, including abnormal equipment reports. Exact patch identity and numeric glitch explanations remain unverified here. Linked videos were not used.

## [21308] Remaining item questions

The [battle item-use reference](../combat/action-use.md#21254) traces selected reservation, retention and cleanup paths. Row +$0E controls the retention decision at that entry, so the catalogue's power label is not a universal meaning for every item consumer. Normal stack limits, all reservation callers, complete item-effect dispatch, bank/storage behavior, invalid equipment paths and regional differences remain open. No complete catalogue or runtime test is implied by a sixteen-byte record definition.

The disassembly is GPL-3.0 and Painsong has no established top-level license in the inspected scope. These original summaries do not redistribute their code or game data.

## [21380] Fishing rewards and cooking

Almar's Guides illustrates a [LoveBR treasure catch](https://almarsguides.com/retro/walkthroughs/snes/games/breathoffire2/quests/fishingrewards/) and the [TownShip cooking screen](https://almarsguides.com/retro/walkthroughs/snes/games/breathoffire2/quests/township/). The cooking picture shows ingredient selection and confirmation; it does not show the finished result.

<!-- illustration:bof2-original-cooking-menu -->
![The cooking interface lists selected ingredients and asks for confirmation. This capture includes Tuna and Cond.Up.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/SNES/BreathofFire2/TownShip/Breath%20of%20Fire%202%20Gold%20Bar%20Crafting.png)

*The cooking interface lists selected ingredients and asks for confirmation. This capture includes Tuna and Cond.Up.*

SNES guide image; exact region and revision unverified. Capcom: game imagery. Almar's Guides: original guide publication; individual capturer not separately named. [Source](https://almarsguides.com/retro/walkthroughs/snes/games/breathoffire2/quests/township/).
<!-- /illustration:bof2-original-cooking-menu -->

<!-- illustration:bof2-original-lovebr-fishing -->
![The treasure catch displays LoveBR in its reward message.](https://almarsguides.com/AlmarsImages/Retro/Walkthroughs/SNES/BreathofFire2/General/EmpireSD/LoveBR%20Fishing%20Reward.png)

*The treasure catch displays LoveBR in its reward message.*

SNES guide image; exact region and revision unverified. Capcom: game imagery. Almar's Guides: guide and screenshot publication; individual capturer not separately named. [Source](https://almarsguides.com/retro/walkthroughs/snes/games/breathoffire2/quests/fishingrewards/).
<!-- /illustration:bof2-original-lovebr-fishing -->

<!-- illustration:bof2-kessaku-emperor-sword -->
![The message says that the treasure chest was opened and こうていのけん was obtained. The English picture shows the same message with LoveBR.](https://rpgkessaku.com/wp-content/uploads/2020/06/2020062600552700-80F923768D742848D9C9A08632967120.jpg)

*The message says that the treasure chest was opened and こうていのけん was obtained. The English picture shows the same message with LoveBR.*

Japanese version on Nintendo Switch. Capcom (game imagery); 無類のゲーム好きがレビューや攻略法を書き綴る傑作RPG探求記 (rpgkessaku.com). [Source](https://rpgkessaku.com/jissenjyoho/bress.html).
<!-- /illustration:bof2-kessaku-emperor-sword -->

<!-- illustration:bof2-gamespark-fishing -->
![Ryu fishes at a coastal fishing spot. The bars show the rod, たくみのさお, and the fish, きす.](https://www.gamespark.jp/imgs/zoom/78149.jpg)

*Ryu fishes at a coastal fishing spot. The bars show the rod, たくみのさお, and the fish, きす.*

Japanese Super Famicom version, pictured in a 2014 article. Capcom (game imagery); 河合 律子 (article writer); Game\*Spark (publication and host). Photographer or capturer not separately named. [Source](https://www.gamespark.jp/article/2014/10/09/52161.html).
<!-- /illustration:bof2-gamespark-fishing -->

<!-- illustration:bof2-legends-fishing-menu -->
![The menu at a fishing spot lists Casting, Equip lod/bait and Return to map. The spelling lod is the game's own.](https://legendsoflocalization.com/media/reviews/bof2/fishing/fishing%20%283%29.png)

*The menu at a fishing spot lists Casting, Equip lod/bait and Return to map. The spelling lod is the game's own.*

English Super NES version. Capcom (game imagery); Legends of Localization (Breath of Fire II (Super NES) Localization Review). [Source](https://legendsoflocalization.com/articles/bof2-localization-review/).
<!-- /illustration:bof2-legends-fishing-menu -->

[File formats](../file-formats/index.md) | [Combat](../combat/index.md) | [Union bonuses](../combat/shaman-union.md) | [Save data](../save-data/index.md) | [Resource directory](../resources/index.md) | [Master index](../master-index.md)
