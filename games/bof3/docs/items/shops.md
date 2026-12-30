# [31320] Shop Prices and Transactions

This reference follows Raúl Correia (raulcorreia7) and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. It separates the stored price, buying discount, resale calculation and inventory write. No original game or save was run. [Source project][project].

## [31321] Stock rows and stored prices

The normal stock table has 40 declared rows at RAM `0x801CA28C`, each `0x17` bytes: one count byte and eleven two-byte references. Reference byte 0 is category; byte 1 is the item index. The selected row's count drives the menu loop. These are source table dimensions, not independently demonstrated expansion limits. [Declarations][item], [counts and stride][records], [table][stock], [menu opening][open].

`Item_GetPrice` reads the selected category's unsigned 16-bit price field. Buying and selling then apply different calculations to that value. A stock reference has no separate per-shop price. Shop IDs 6 and 7 are Genmel equipment and items. Manillo's fish exchanges use [different trade/stock tables](../fishing/index.md#31705). [Price reader][price], [shop IDs][item].

## [31322] Coupons and the Genmel Flier

`Shop_PickPricePercent` starts at 100. It scans the field-party count, resolves each corresponding member's saved character record and checks both equipped accessory slots. The first Coupons match sets the price percentage to 80 and ends the scan. It does not count carried Coupons or add a discount for every equipped copy. The scan has no HP or KO test. [Exact selector][discount].

The Flier check runs afterward. When that vital item is present and the shop ID is 6 or 7, it sets the percentage to 70, replacing the earlier result. Thus the checked purchase path gives 20% off for Coupons, or 30% off at those Genmel shops with the Flier. The two effects do not multiply together. [Selector][discount], [Genmel IDs][item]. RRPG independently lists the Japanese accessory's 20% discount and the Genmel Flier's 30%; agreement does not prove byte-identical regional code. [Accessory guide][rrpg-accessory], [shop guide][rrpg-shop].

The selector is called when the shop opens. The checked percentage therefore belongs to that opening flow, rather than being recalculated by every price display or swap. [Open caller][open].

## [31323] Buying rounds each unit first

For the nonnegative prices and percentages used here:

```text
unit_price = max(1, floor(base_price * percentage / 100))
total = unit_price * quantity
```

`Shop_ApplyPercent` floors the scaled value and replaces zero with 1. Both the list and count window use that helper. Rounding the whole basket after multiplying by quantity would give different totals. [Helper][discount], [list/count display][buy-window], [purchase write][buy].

Antidote's US base price is 12. Coupons produce a unit price of 9, so three cost 27; applying 80% to 36 and rounding afterward would give 28. The Genmel Flier gives a unit price of 8. These are source calculations, not measured purchases. [Antidote row][antidote], [helper][discount].

## [31324] Ordinary resale and antiques

Ordinary resale is `base_price >> 1`. No Coupons or Flier percentage is passed to this helper. The sell-only screen enables antique mode; an ordinary shop clears it. In antique mode, category-0 item IDs 43 through 54, Clay Vase through Dragon Tear inclusive, instead return `base_price * 50`. Other rows keep the ordinary half-price rule. [Resale helper][discount], [range constants][antique], [sell-only setup][sell-only], [ordinary reset][open].

| US item | Stored base | Ordinary sale | Antique-mode sale |
| --- | ---: | ---: | ---: |
| Clay Vase | 2 | 1 | 100 |
| Dragon Tear | 600 | 300 | 30,000 |

The antique multiplier is 50 times the stored base, which is 100 times ordinary resale for these even base values. The test uses category and ID range, not the wording of an item's description. [US item rows][antique-rows], [consumer][discount]. The count window multiplies the already calculated unit resale value by quantity. Its local variable named `discount` holds the antique-mode flag, not the Coupons purchase percentage. [Sale display][sale-window].

## [31325] Buying considers equipped copies too

The initial quantity maximum comes from `wallet / unit_price`. It is then reduced against 99 minus the sum of inventory and equipped copies. `Item_Count`'s equipped mode checks joined character records, not only the three field-party members; accessory counts also include the equipped rod and lure quantity. A shop's ownership check therefore differs from an inventory-only stack count. [Buy selection][buy-select], [count helper][count].

The quantity code uses byte-sized comparisons and clamps its cursor against the computed maximum. This describes the normal menu path, not validation of arbitrary edited counts. In native builds, `Port_SafeShopCountMax` has a nonpositive-price fallback; the matching branch directly divides wallet by price. The ordinary purchase helper's minimum of 1 is a separate earlier operation. [Cursor/count flow][buy-count], [matching/native definitions][port].

## [31326] Payment and item writes are separate

Confirming a purchase subtracts `unit_price * quantity`, then calls `Item_Add` without testing its return value. `Item_Add` itself can return failure after clamping an overflowing existing stack. No reachable retail failure was reproduced here. [Purchase confirmation][buy], [inventory insertion][add].

Selling first checks the sellable-item predicate, which rejects the unsellable flag. Confirmation adds the payment and clamps the wallet at 9,999,999, then subtracts quantity from the selected inventory slot. When its count reaches zero, both ID and count bytes are cleared. This path does not remove an equipped copy through the inventory slot. [Selection][sell-select], [predicate][predicate], [sale write][sell].

## [31327] Equipping a purchase returns the old item

The shop's equip branch removes one purchased copy from inventory, attempts to add the previously equipped item back, assigns the new equipment byte and rebuilds the character's stats. There is no automatic sale or money credit for the old equipment in this helper. Its item-operation return values are not checked. Rod and lure icons bypass the ordinary equipment prompt. [Prompt condition][buy], [equip caller][equip], [swap helper][swap].

## [31328] Remaining checks

The [Fairy merchant reference](../fairy-village/merchants.md) traces fixed catalogues and the room-level stock count. Every shop-entry caller, unusual full/edited inventories, all region-specific stock changes and PSP comparisons still need separate evidence. Inventory capacity, total ownership and price-field width should not be treated as the same limit.

[Equipment and items](index.md) | [Fairy Village](../fairy-village/index.md) | [Manillo trades](../fishing/index.md#31705) | [Master index](../master-index.md)

[project]: https://github.com/raulcorreia7/bof3-decomp/tree/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b
[item]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h#L208-L263
[records]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/records.h
[stock]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L1409-L1730
[price]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shared/Menu_DrawCommandWindows.inc.c#L155-L169
[open]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L103-L143
[discount]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L1000-L1051
[rrpg-accessory]: https://rrpg.jp/breath_of_fire_3/accessory.html
[rrpg-shop]: https://rrpg.jp/breath_of_fire_3/shop.html
[buy-window]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop_panels.c#L193-L326
[antidote]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L898-L900
[antique]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop_00.h#L10-L13
[antique-rows]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L963-L974
[sell-only]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L920-L963
[sale-window]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop_panels.c#L409-L438
[buy-select]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L285-L318
[buy-count]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L321-L391
[count]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_count.c
[port]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/port.h#L17-L46
[buy]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L395-L440
[add]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_add.c
[sell-select]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L754-L779
[predicate]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_passes_test.c#L38-L42
[sell]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L845-L890
[equip]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L548-L588
[swap]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/menu/shop/00/shop.c#L1096-L1131
