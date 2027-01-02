# [11200] Combat

Selected USA SNES table consumers and GBA comparison points. These source notes explain how existing projects read enemy data; they do not replace a complete combat or damage guide.

<!-- illustration:bof1-boss-frog-in-11200-english -->
![The Frog fights Ryu in Camlon Castle.](https://lparchive.org/Breath-of-Fire/Update%2002/49-044.png)

*The Frog fights Ryu in Camlon Castle.*

English screenshot with Game Boy Advance colors from a playthrough; region not stated. Capcom (game imagery); Scintilla (Breath of Fire playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire/Update%2002/).
<!-- /illustration:bof1-boss-frog-in-11200-english -->

<!-- illustration:bof1-poppo-frog-battle -->
![The Frog is named ブリーブ on the Japanese battle screen.](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/02/0a85725251a17c435fc28bc933127020.png)

*The Frog is named ブリーブ on the Japanese battle screen.*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃2). [Source](https://studiopoppo.jp/poppoblog/game-play/52875/).
<!-- /illustration:bof1-poppo-frog-battle -->

<!-- illustration:bof1-rpgfan-battle-commands -->
![Ryu, Ox, Bleu and Karn face a fiery enemy. Six command icons sit beside the level, HP and AP of the hero, named Gdn.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-ss-03.gif)

*Ryu, Ox, Bleu and Karn face a fiery enemy. Six command icons sit beside the level, HP and AP of the hero, named Gdn.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-screenshots/).
<!-- /illustration:bof1-rpgfan-battle-commands -->

<!-- illustration:bof1-poppo-battle-commands -->
![The six command icons use Japanese characters. ビルダー (Ox) is ready to act, beside the level, HP and AP.](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/06/e38fa668bc708ed2c4ef3602c5d547c5.png)

*The six command icons use Japanese characters. ビルダー (Ox) is ready to act, beside the level, HP and AP.*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃18). [Source](https://studiopoppo.jp/poppoblog/game-play/54349/).
<!-- /illustration:bof1-poppo-battle-commands -->

<!-- illustration:bof1-rpgfan-underwater-battle -->
![Ryu, Ox, Bleu and Karn face three enemies on the sea floor. The enemy names are not shown.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-ss-011.gif)

*Ryu, Ox, Bleu and Karn face three enemies on the sea floor. The enemy names are not shown.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-screenshots/).
<!-- /illustration:bof1-rpgfan-underwater-battle -->

<!-- illustration:bof1-poppo-underwater-battle -->
![シャイアン (Shin), ニーナ (Nina), ビルダー (Ox) and リュウ (Ryu) fight three enemies on the sea floor. ダンク (Karn) is ready to act.](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/06/ff39135276f236b7426ed62f28749b08.png)

*シャイアン (Shin), ニーナ (Nina), ビルダー (Ox) and リュウ (Ryu) fight three enemies on the sea floor. ダンク (Karn) is ready to act.*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃19). [Source](https://studiopoppo.jp/poppoblog/game-play/54382/).
<!-- /illustration:bof1-poppo-underwater-battle -->

All spells and abilities in Japanese and English are on the page for [magic and abilities](spells.md), how to get the dragons and fusions on the page for [dragons and fusions](dragons-and-fusions.md), and all ordinary enemies on the page for [monsters](monsters.md).

## [11201] SNES enemy records

rages4calm's [build_enemies](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_fieldguide.c) reads 31-byte records from CPU $8B:A000. These selected offsets are relative to one record:

<!-- illustration:bof1-rpgfan-warlock-bar -->
![Two Warlocks fight Ryu, who is a dragon, together with Mogu, Bo and Gobi. Gobi is down with 0 HP, and the bar shows the health of one Warlock.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-ss-01.gif)

*Two Warlocks fight Ryu, who is a dragon, together with Mogu, Bo and Gobi. Gobi is down with 0 HP, and the bar shows the health of one Warlock.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-screenshots/).
<!-- /illustration:bof1-rpgfan-warlock-bar -->

<!-- illustration:bof1-poppo-warlock-bar -->
![The bar shows the health of ガーディアン during a battle. ギリアム (Bo) is ready to act.](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/05/368a3a287dda59dc6f291b36e0025715.png)

*The bar shows the health of ガーディアン during a battle. ギリアム (Bo) is ready to act.*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃13). [Source](https://studiopoppo.jp/poppoblog/game-play/53725/).
<!-- /illustration:bof1-poppo-warlock-bar -->

| Offset | Reader interpretation |
| --- | --- |
| +$00 | Eight name bytes |
| +$09 | u16 raw HP |
| +$0B | u16 AP |
| +$0D | Level byte |
| +$14 | Reward-class byte |
| +$18, high two bits | Index into a four-entry drop threshold table |
| +$1A, high nibble | Reward multiplier |
| +$1B | Effective-HP adjustment selector |

This is a source-defined record interpretation for the inspected image. A name-decoding fallback or a stat field's width is not a complete encoding or gameplay-limit specification.

## [11202] Effective HP and rewards

The bestiary reader cites the original loader at CPU $84:821D. It treats adjustment byte $FF as no HP adjustment. Otherwise it computes:

    effective HP = raw HP - (raw HP >> 4) * (adjustment & 15)

The shift occurs before multiplication; replacing it with an algebraically simplified fractional expression could change integer rounding.

Rewards use a five-byte row at CPU $8B:9C00 + reward_class*5. The source multiplies the row's u16 EXP and gold values by the record's high-nibble multiplier. The row's final byte selects a common/rare item pair at $8B:BEA0. [Existing calculations](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_fieldguide.c).

The reader's drop threshold is the selected byte at $81:F38F plus one. The [drop-path notes](growth-and-drops.md#11224) now identify the inclusive comparison, last-enemy condition and separate common/rare choice. A field alone is still not a measured RNG distribution.

The [EXP-distribution reference](reward-distribution.md) separates guarded reward/recipient sites, the author's original level-up account and optional whole-amount/pool behavior. Ordinary reserves and the bit-controlled story-away boundary must remain distinct.

## [11203] Formation membership

The same source follows formation pointers at CPU $8B:B900. A formation member record has enemy ID, count and flags in three bytes; flag bit 0 terminates the list. The port's parser uses a safety cap of eight records.

Indoor map groups come from $8B:B100, and four formation IDs per group from $8B:B300. World groups additionally depend on live chunk-sheet bytes and $8B:B000. Thus an enemy record alone does not establish where it can appear. Parser caps and the viewer's map-list storage are not proven encounter-engine maxima. [build_enemies, add_formation and world_groups](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_fieldguide.c).

## [11204] Battle work is separate from enemy ROM data

The [battle observer](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_stats.c) uses runtime enemy records at WRAM $1580 with $80-byte spacing. It observes enemy IDs through loader hook $84:8188 and defeat hook $84:C16D. These runtime work records are different from the 31-byte ROM definitions.

The observer reads bit 7 of $0088 as a battle boundary, and distinguishes outcomes using remaining enemies and party KO flags. These are that observer's documented tests, not a complete battle-state enum. Its counters and sidecar save files are host additions.

The [equipment-derived stat models](../items/derived-stats.md) separately trace base bytes, stored combat statistics, weight order and selected status overrides. Their field calculations do not establish every later damage consumer.

## [11205] GBA USA comparison

The separate [Warp reference](warp.md) follows original field-use, visit-flag and destination consumers, with optional Prima changes kept distinct.

ChimeraGaming's [GBA extractor](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Extract-Bof1-Gba.py) also uses 31-byte enemy rows at file 0x2D1698, five-byte rewards at 0x2D4674 and a high-nibble reward multiplier. It reads raw HP, rather than applying the SNES bestiary's effective-HP adjustment. That difference must stay visible when comparing displays.

The [live GBA reader](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Android/source/com/chimeragaming/pixelnavigator/games/breathoffiregba/Bof1GbaState.java) instead reads current/max HP and AP from active battle records after checking display state. Static rows, a calculated bestiary value and current battle work are three different quantities. No cross-platform equality or complete damage formula is established here.

[Bosses](bosses.md) | [Karn fusion consumers](fusions.md) | [Selected spell and equipment gates](effect-gates.md) | [Status stores, casting costs and field actions](status-and-casting.md) | [Attack consumers and weapon effects](attack-effects.md) | [Magic records, learning and original rules](magic.md) | [Experience, damage width and drops](growth-and-drops.md) | [Equipment and items](../items/index.md) | [Map and encounter relationships](../maps/index.md) | [Engine dispatch](../engine/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
