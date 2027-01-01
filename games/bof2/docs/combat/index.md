# [21200] Combat

This chapter records selected USA SNES battle-work fields and original-bug research, plus a separately scoped European GBA mod. It is not a complete damage, AI or status reference.

<!-- illustration:bof2-boss-baba-in-21200-english -->
![Baba fights Ryu in the woods near Coursair.](https://lparchive.org/Breath-of-Fire-II/Update%2008/36-Breath_of_Fire_II_%28USA%29032.png)

*Baba fights Ryu in the woods near Coursair.*

English fan translation, shown in a playthrough; not the official English text. Capcom (game imagery); Scintilla (Breath of Fire II playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-II/Update%2008/).
<!-- /illustration:bof2-boss-baba-in-21200-english -->

<!-- illustration:bof2-kiroe-baba-battle -->
![ババデル (Baba) raises his weapon against リュウ (Ryu) in the same woods.](https://cdn-ak.f.st-hatena.com/images/fotolife/k/kiroe/20240715/20240715152654.jpg)

*ババデル (Baba) raises his weapon against リュウ (Ryu) in the same woods.*

Japanese Game Boy Advance version; photo of the screen. Capcom (game imagery); きろえつれづれ (ブレスオブファイア2プレイ日記). [Source](https://kiroe.hatenablog.com/entry/2024/07/15/165457).
<!-- /illustration:bof2-kiroe-baba-battle -->

<!-- illustration:bof2-rpgfan-battle-menu -->
![The battle menu lists Auto, Atc., Guts, Spl., Item and Run beside each character's HP, AP and level.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-II-ss-014.gif)

*The battle menu lists Auto, Atc., Guts, Spl., Item and Run beside each character's HP, AP and level.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-ii-screenshots/).
<!-- /illustration:bof2-rpgfan-battle-menu -->

<!-- illustration:bof2-kessaku-battle-menu -->
![The battle menu lists とつげき, たたかう, きあい, とくのう, アイテム and てったい beside each character's HP, AP and level. The hero is named せいじ here.](https://rpgkessaku.com/wp-content/uploads/2020/07/2020062611314200-80F923768D742848D9C9A08632967120.jpg)

*The battle menu lists とつげき, たたかう, きあい, とくのう, アイテム and てったい beside each character's HP, AP and level. The hero is named せいじ here.*

Japanese version on Nintendo Switch. Capcom (game imagery); 無類のゲーム好きがレビューや攻略法を書き綴る傑作RPG探求記 (rpgkessaku.com). [Source](https://rpgkessaku.com/jissenjyoho/bress2lvup.html).
<!-- /illustration:bof2-kessaku-battle-menu -->

<!-- illustration:bof2-rpgfan-bird-battle -->
![GDN, Bow, Sten and Spar face two large birds. Sten lies on the ground with 3 HP. The enemy names are not shown.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-II-ss-06.gif)

*GDN, Bow, Sten and Spar face two large birds. Sten lies on the ground with 3 HP. The enemy names are not shown.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-ii-screenshots/).
<!-- /illustration:bof2-rpgfan-bird-battle -->

<!-- illustration:bof2-gesato-kinbae-battle -->
![ニカノル, リンプー (Katt), ニーナ (Nina) and ステン (Sten) face きんバエ. The commands are たたかう, きあい, とくのう and アイテム. ニカノル is the name given to the hero here.](https://www.gesato.com/sfc/bof2/image/kinbae-2.PNG)

*ニカノル, リンプー (Katt), ニーナ (Nina) and ステン (Sten) face きんバエ. The commands are たたかう, きあい, とくのう and アイテム. ニカノル is the name given to the hero here.*

Japanese Super Famicom version. Capcom (game imagery); ゲームの里 (ブレスオブファイア2 使命の子 裏技・小ネタ). [Source](https://www.gesato.com/sfc/bof2/koneta.html).
<!-- /illustration:bof2-gesato-kinbae-battle -->

<!-- illustration:bof2-capcom25-field-battle -->
![Ryu, Bow, Katt and Nina fight a Gonghead, a round spiked enemy with a beak. The picture moves.](https://cdn.capcom-unity.com/capcom-unity.com/user/nukacola/breath_of_fire/cf291dbeb8801e8b76b8ae9ca07bf771.gif)

*Ryu, Bow, Katt and Nina fight a Gonghead, a round spiked enemy with a beak. The picture moves.*

Capcom USA article image; platform and revision not stated. Capcom (game imagery); Patrick Kulikowski, Capcom USA (article and host). Capturer not named. Enemy named by comparing part 1 of the Breath of Fire II playthrough at the Let's Play Archive, which calls it Gunhead, with the RPGClassics enemy list. [Source](https://news.capcomusa.com/2018/04/03/breath-of-fire-looking-back-at-25-years).
<!-- /illustration:bof2-capcom25-field-battle -->

All spells and special skills in Japanese and English are on the page for [magic and skills](spells.md).

## [21201] Runtime fighter fields

rages4calm's [fix source](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_fixes.c) identifies the first runtime enemy block at WRAM $7E:1400. Its selected record-relative fields are:

| Offset | Source use |
| --- | --- |
| +$48 | Current HP, u16 |
| +$4A | Maximum HP, u16 |
| +$4C | Current AP, u16 |
| +$4E | Maximum AP, u16 |
| +$60 | Kuwadora phase byte in the relevant fight |
| +$66 | Agility field |

These battle-work offsets differ from the [32-byte ROM enemy records](../file-formats/index.md#20702). A field at an enemy's runtime offset is not necessarily shared by every save or initial-character record.

## [21202] Reported original behavior and optional fixes

The port's source describes these original mistakes and adds separately switchable replacements:

| Subject | Source's original-code finding | Replacement behavior |
| --- | --- | --- |
| Agility Up | A computed doubled/capped value is overwritten by the old value | Store the computed value before that load |
| Shaman luck | The bonus-addition step is an RTS | Add the selected bonus, capped at 255 |
| Kuwadora | Low-HP phase selection tests X instead of the phase byte | Select action row $1C when phase bit 7 is set |
| Babaruku | An HP choice reads the first party member instead of the enemy | Read enemy HP |
| Guardian | Healing check compares an HP address constant rather than HP | Read the enemy's HP value |
| Enemy magic-class increase | The class-7 branch reads actor byte +$07 instead of constant 7 | Supply literal 7 in the selected optional fix |

These are the original researcher's source explanations. The replacements are host hooks, not descriptions of unmodified gameplay. No bug case or fixed fight was run for this guide. [Functions and hook table](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_fixes.c).

The [original stat-modifier trace](stat-modifiers.md) follows reloaded inputs, ordered modifier bits, selected producers and the class-7 field read. The two defense-increase bits use separate integer stages; native Agility/class corrections remain optional.

The [status-progression reference](status-progression.md) follows one party/enemy pass, asymmetric recovery calls, a pending-status producer and its byte countdown. Callback counts remain separate from unconditional turn durations or complete named-condition mappings.

The source's low-AP helper compares current AP with maximum AP shifted right three, using u16 values. Its discussion distinguishes wrong-byte/width behavior in particular enemy consumers. The helper itself does not prove that every enemy uses the same decision rule.

The [common enemy-action reference](enemy-actions.md) follows the original pointer-table byte offset, inclusive spell threshold, four-cell spell row, target routing and queued-command writes. It separates selection from later AP handling and leaves special behavior rows and complete enemy assignments open.

## [21203] Keep hook coordinates explicit

Selected hook PCs in the same source include CPU $C2:4989 for Agility Up, $C3:B4D1 for shaman luck and $C2:66CF for Kuwadora. These are USA SNES bus addresses. The port's options arm the hooks independently; optional bug fixes must not be silently folded into a base-game combat formula.

The source's enemy-block reader and the [disassembly](../decompilation/index.md) provide different evidence: runtime field commentary and named/structured original code. A source comment about an intended action does not establish every target-selection condition.

## [21204] European GBA Fresh Fire

Jeff Ludwig, also credited as ludmeister, publishes [Fresh Fire](https://www.jeffludwig.com/bof2/download.php) for the European GBA release. His instructions exclude the USA GBA image. Version 1.0 revision 1 is dated December 29, 2011.

His changelog reports changed dragon costs/damage, shaman combinations and character growth. These are mod behavior, not a retail formula reference. His [shaman notes](https://jeffludwig.com/bof2/shaman.php) separately describe bonuses based on natural stats at joining and explicitly retain uncertainty about luck. That GBA report does not independently confirm the SNES hook above.

No patch or modded image was retrieved. Patch compatibility, exact altered instructions and comparison with a clean European game remain open.

## [21205] Remaining combat questions

The [original escape calculation](escape.md) now follows its command gates, Agility/HP populations, piecewise rates, modifiers and one outcome-bit writer. Complete forced-mode producers and regional/GBA comparisons remain open.

Complete damage and resistance formulas, action ordering, all enemy behavior conditions, reward/drop comparisons and SNES/GBA differences remain unverified here. Current readers, optional fixes and a rebalance mod each need their own version scope.

The [spell metadata reference](spell-records.md) traces description references, target setup and field/battle use gates. The [action-outcome reference](action-outcomes.md) traces direct action IDs, backtracking, next-round unused-item returns, a whole-round command path and distinct outcome cleanup. The [action-use reference](action-use.md) adds execution-time spell replacements, ordinary AP deductions, item reservations, refund/cleanup paths and selected effect values. The [magic damage reference](magic-damage.md) separately traces ordinary target rolls, Wisdom and resistance coefficients, ordered effect stages and dragon AP consumption. The [physical-damage consumers](physical-damage.md) add live power, tier lookups, ordered modifiers and an unresolved enemy-term disagreement.

The [recovery consumers](recovery.md) add staged negative HP results, selected subtraction sites, healing caps/group loops, revival state resets, absorption arithmetic and AP-result differences. Complete action dispatch and final death transitions remain open. Displayed AP cost remains separate from ordinary execution cost.

[Shaman selection and bonus arithmetic](shaman-union.md) now trace the original combination lookup, coefficient origin, full-width multiplication, sign controls and selected application caps. The unused luck step remains separate from calculated bonus data.

The [encounter-step reference](../maps/encounter-steps.md) follows battle eligibility and rate profiles before formation selection. Its community escape/Vigor reports remain credited alongside the [new original-consumer comparison](escape.md#21227).

The [enemy target-selection reference](target-selection.md) adds the pre-roll override, reverse party fallback, distinct forward enemy fallback and separate actor-bit producers. Complete command bindings and detection arithmetic remain open; a player's description of Dare or Rip does not settle every raw field.

[Equipment, weight and items](../items/index.md) | [Enemy ROM fields](../file-formats/index.md) | [Graphics and GBA resources](../assets/index.md) | [Research evidence](../research/index.md) | [Bosses](../playing/bosses.md) | [Master index](../master-index.md)
