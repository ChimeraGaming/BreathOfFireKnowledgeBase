# [21240] Shaman Union Calculations

Selected USA SNES instructions from rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe, compared with Omquark's earlier Lua helper. The table names and recovered assembly belong to those researchers. This is a source trace, not a recreated subsystem or a runtime test.

<!-- illustration:bof2-erio-08-10-japanese -->
![オババ explains 合体 (fusion) to リュウ (Ryu): a シャーマン joins her powers with the abilities of another person.](https://eriomura.sakura.ne.jp/images/games/burefai2/8/bure173.jpg)

*オババ explains 合体 (fusion) to リュウ (Ryu): a シャーマン joins her powers with the abilities of another person.*

Japanese version on Nintendo Switch Online. Capcom (game imagery); eriomura.com (ニンテンドースイッチオンライン　ブレスオブファイア2　第八話). [Source](https://eriomura.com/blog/5212).
<!-- /illustration:bof2-erio-08-10-japanese -->

<!-- illustration:bof2-journey-fusiontest-in-21240-english -->
![Sanamo and her grandmother want to try fusion with Ryu.](https://lparchive.org/Breath-of-Fire-II/Update%2020/16-Breath_of_Fire_II_%28USA%29012.png)

*Sanamo and her grandmother want to try fusion with Ryu.*

English fan translation, shown in a playthrough; not the official English text. Capcom (game imagery); Scintilla (Breath of Fire II playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-II/Update%2020/).
<!-- /illustration:bof2-journey-fusiontest-in-21240-english -->

Contents: [selection](#21241), [coefficient addresses](#21242), [bonus arithmetic](#21243), [application](#21244), [Lua differences](#21245), [limits](#21246).

## [21241] Combination lookup

ShamanUnite starts at file 0x3E2C8, CPU $C3:E2C8. It obtains one or two values from data_shaman_menu_list using menu selections $27 and $28; a negative second selection skips the second value. It ORs the values, reads the index table at file 0x58A30, then subtracts one.

<!-- illustration:bof2-gamespark-katt-union -->
![リンプー (Katt) after joining with the 魔 Shaman. おばば reacts to the new form. The text: "Ooh... That form!"](https://www.gamespark.jp/imgs/zoom/78152.jpg)

*リンプー (Katt) after joining with the 魔 Shaman. おばば reacts to the new form. The text: "Ooh... That form!"*

Japanese Super Famicom version, pictured in a 2014 article. Capcom (game imagery); 河合 律子 (article writer); Game\*Spark (publication and host). Photographer or capturer not separately named. [Source](https://www.gamespark.jp/article/2014/10/09/52161.html).
<!-- /illustration:bof2-gamespark-katt-union -->

<!-- illustration:bof2-hg101-shaman-select -->
![Sana, the Fire Shaman, is already chosen for Spar. Shin, the Devil Shaman, is selected as the second.](https://hardcoregaming101.net/wp-content/uploads/2018/07/bof2snes1.png)

*Sana, the Fire Shaman, is already chosen for Spar. Shin, the Devil Shaman, is selected as the second.*

English Super NES version. Capcom (game imagery); Hardcore Gaming 101 (Breath of Fire II). [Source](https://www.hardcoregaming101.net/breath-of-fire-ii/).
<!-- /illustration:bof2-hg101-shaman-select -->

<!-- illustration:bof2-pu2014-49200-00-japanese -->
![The 魔のシャーマン shyly thanks リュウ (Ryu) and ランド (Rand), who found her in the hill behind ゲイト村 (Gate).](https://stat.ameba.jp/user_images/20141011/14/pu2014/9e/17/p/o0360024013094407700.png)

*The 魔のシャーマン shyly thanks リュウ (Ryu) and ランド (Rand), who found her in the hill behind ゲイト村 (Gate).*

Japanese Game Boy Advance version. Capcom (game imagery); pu2014 (BOF2\_プレイ日記15\_ノーマルエンディング). [Source](https://ameblo.jp/pu2014/entry-11937549200.html).
<!-- /illustration:bof2-pu2014-49200-00-japanese -->

<!-- illustration:bof2-pu2014-49200-01-japanese -->
![ボッシュ (Bow) and アスパー (Spar) show other faces in the formation menu, because they have joined with シャーマン.](https://stat.ameba.jp/user_images/20141011/14/pu2014/75/27/p/o0360024013094407703.png)

*ボッシュ (Bow) and アスパー (Spar) show other faces in the formation menu, because they have joined with シャーマン.*

Japanese Game Boy Advance version. Capcom (game imagery); pu2014 (BOF2\_プレイ日記15\_ノーマルエンディング). [Source](https://ameblo.jp/pu2014/entry-11937549200.html).
<!-- /illustration:bof2-pu2014-49200-01-japanese -->

<!-- illustration:bof2-pu2014-26924-06-japanese -->
![ステン (Sten) at level 25, joined with サナモ and スプーナ, the shamans of fire and wind.](https://stat.ameba.jp/user_images/20141005/20/pu2014/f4/af/p/o0360024013088604219.png)

*ステン (Sten) at level 25, joined with サナモ and スプーナ, the shamans of fire and wind.*

Japanese Game Boy Advance version. Capcom (game imagery); pu2014 (BOF2\_プレイ日記11\_ファマ村へ). [Source](https://ameblo.jp/pu2014/entry-11934926924.html).
<!-- /illustration:bof2-pu2014-26924-06-japanese -->

<!-- illustration:bof2-ps4janeka-fusedmenu-japanese -->
![The main menu in 共同体 (TownShip). ボッシュ (Bow) and ランド (Rand) have other faces after the fusion, リュウ (Ryu) and ディース (Bleu) cannot fuse.](https://ps4.tokyo/wp-content/uploads/2020/04/2020040212003600-80F923768D742848D9C9A08632967120.jpg)

*The main menu in 共同体 (TownShip). ボッシュ (Bow) and ランド (Rand) have other faces after the fusion, リュウ (Ryu) and ディース (Bleu) cannot fuse.*

Japanese version on Nintendo Switch. Capcom (game imagery); PS4じゃねーか (【レビュー】ブレスオブファイア2　使命の子【クリア感想】). [Source](https://ps4.tokyo/bof2/).
<!-- /illustration:bof2-ps4janeka-fusedmenu-japanese -->

For character index c and the resulting pair index p, it reads the combination byte at:

    0x58A61 + 21*c + p

A zero combination result aborts union. Character index 8 also takes that failure path before the combination lookup. The routine stores a successful form result f at character-record byte +0x10, then uses 8*f for bonus data. Do not subtract one from f merely because another table is shown with zero-based row numbers. [ShamanUnite, combination and form stores](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L13786).

This describes the successful input path. It does not make every possible menu byte a valid pair index or assign undocumented names to all menu values.

## [21242] Coefficient base versus record start

The catalogue places the first complete eight-byte fusion record at file 0x58B10. Omquark's base 0xC58B09 is not a replacement table boundary: the original coefficient helper itself reads bank05H.binary_058B09 indexed by 8*f plus the coefficient number.

    coefficient k = ROM[0x58B09 + 8*f + k]   for k = 0 through 5
    row start     = 0x58B10 + 8*(f-1)
    coefficient k = ROM[row start + 1 + k]

Thus form 1 begins its coefficients at 0x58B11, one byte after the first complete row's start. The metadata byte read through binary_058B09+6 is at row start +7.

The routine separately loads a sign-control byte through data_shaman_fusion_table indexed by 8*f, which resolves to 0x58B10+8*f. That is a separate address expression. Its relationship to the next catalogue row's first byte must remain explicit; do not silently relabel every leading byte as padding or move this load to the coefficient base. [Coefficient and control-byte loads](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L13906), [catalogue boundary](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/docs/reference/rom-map.md).

## [21243] Multiplication, rounding and input widths

code_03E46A calls the unsigned multiply helper code_005D0D with a base value and an unsigned coefficient byte. The multiply writes a 32-bit product at direct-page $0004-$0007. Reading the word at $0005 selects product bits 8 through 23.

For these inputs, the bonus magnitude is floor(base*coefficient/256). The helper shifts the control byte left before each store; a set outgoing bit causes a two's-complement negation of the magnitude. Six calls consume the control bits from bit 7 down to bit 2. The resulting 16-bit words are stored in WRAM $7E:5540 plus 16 times the character index. [Bonus helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L13979), [32-bit multiplication](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10606).

| Coefficient k | Character-record source | Input width | Destination within the bonus block |
| --- | --- | --- | --- |
| 0 | +0x11, strength | Unsigned byte | +0x00 |
| 1 | +0x12, stamina | Unsigned byte | +0x02 |
| 2 | +0x13, agility | Unsigned 16-bit | +0x04 |
| 3 | +0x2C, wisdom | Unsigned byte | +0x06 |
| 4 | +0x2D, luck | Unsigned byte | +0x08 |
| 5 | +0x0E, maximum AP | Unsigned 16-bit | +0x0A |

These widths follow the instruction modes and explicit byte masks, not the display labels in a menu. In particular, agility and maximum AP retain their high byte before multiplication. This is the bonus-generation stage, not the final equipment/status calculation. [Six callers](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L13920).

## [21244] Generated bonuses and applied statistics differ

After calculating maximum-AP bonus, ShamanUnite adds it to the old maximum AP. Its 16-bit result is compared with 512; values at least that large are clamped to 511, with the stored bonus reduced by the excess. The routine then calls code_03B3BA to recalculate derived statistics.

That recalculation adds strength and stamina bonuses to derived offense and defense using a 511 cap. It adds the agility bonus before equipment-weight subtraction, clamps at 511, and floors a subtraction underflow to zero. Wisdom addition caps at 255. These are particular consumer paths, not a general declaration that every statistic always has that cap.

Luck is the important exception: code_03B3BA calls code_03B4D1, but that routine is only RTS. A luck bonus can be computed and stored without being added to derived luck in the unmodified path. The separately documented port option supplies an additional hook. [Recalculation and consumers](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L7111), [maximum-AP adjustment](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L13947), [optional fix](index.md#21202).

## [21245] Why the Lua display is not an exact formula specification

Omquark's [shaman helper](https://github.com/Omquark/RandomStuff/blob/7e56cae5d5d83224a6fedf64895cb0e6cbbd4d8b/BoF2%20Shamans.lua) is useful evidence for index origins and memory fields. Its maximum-AP estimate multiplies the low byte by the coefficient and adds the high byte times 256 afterward. The original helper instead multiplies the entire 16-bit base before shifting. Those expressions differ when the high byte is nonzero.

The Lua also reads derived offense and defense with byte reads where the original recalculation uses words. Its displayed estimates must therefore retain their exploratory status. Agreement on a coefficient address does not prove agreement on rounding, signs, equipment, caps or the unused luck-addition path.

## [21246] Remaining questions and version limits

The sign-control address is established by the pinned instructions, but a full row-by-row interpretation of those bytes and all negative-bonus cases remains open. This chapter does not publish a complete compatibility matrix, verify every form's data or infer GBA values. Omquark's script has no independently identified input revision in these notes.

Save representation and active union work should be checked separately before describing persistent effects. The underlying source is GPL-3.0 with separate game-data rights; these original summaries do not redistribute its assembly or commercial data.

[Combat index](index.md) | [Table boundaries](../file-formats/index.md#20703) | [Save data](../save-data/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
