# [11270] Warp's Field Gates and Destination Data

These USA SNES observations follow rages4calm's original-code annotations and instruction guards at `492eeecab2f93acaf41d04cde1f533c31d5c522a`. The optional Definitive changes are useful evidence of which consumers differ, but remain separate from the original rules. No cast or game image was tested.

Contents: [field gate](#11271), [visit flags](#11272), [names and destinations](#11273), [Prima changes](#11274), [cost boundary](#11275), [limits](#11276).

## [11271] The original Warp entry tests the current map

The guard at CPU `$87:C9D2` contains `LDX $0C8E` followed by `BNE` to `$87:CA37`. With the configured sixteen-bit index register, it tests the current map word. Map zero falls through to `$87:C9D7`; a nonzero map takes the branch. rages4calm identifies map zero as the world map and this branch as Warp's original location restriction. [Guard][cast-guard], [original entry contract][cast].

The field-menu route reaches this entry by the spell's position in a character's list, as described in [11254](status-and-casting.md#11254). Reaching a displayed spell, reaching its field handler and passing the map test are separate conditions. The optional Ocean Floor exception is not an original permission to cast Warp underwater.

## [11272] Visited-town bits are separate from the map ID

The source identifies `$80:D450` as the visited-town update. It matches the current map against CPU `$81:90B9`; ordinary Warp destinations use event flags `$F0` through `$FE`. List entry 15 is map `$002E`, Romero House Basement, and sets flag `$FF`, which the original menu does not show. [Original list and flag explanation][overview].

<!-- illustration:bof1-gear-warp-list-in-11272 -->
![ニーナ (Nina) chooses a town for ヒュール (Warp), which costs 2 AP. The list goes from ドラグニール (Drogen) to さまよえるまち (Wisdon).](https://studiopoppo.jp/poppoblog/wp-content/uploads/2019/07/5b3f386e50aedc94367bd586cd048e3b.png)

*ニーナ (Nina) chooses a town for ヒュール (Warp), which costs 2 AP. The list goes from ドラグニール (Drogen) to さまよえるまち (Wisdon).*

Japanese Super Famicom version. Capcom (game imagery); ぽっぽブログ (ブレスオブファイア：スーパーファミコンのプレイ日記＃22). [Source](https://studiopoppo.jp/poppoblog/game-play/54871/).
<!-- /illustration:bof1-gear-warp-list-in-11272 -->

The instruction guard at `$80:D474` corroborates a long load from WRAM `$7E:549E`; the separate guard at `$80:D484` is `SEP #$20; RTL`. These guards verify those boundaries, rather than the complete list-match or flag-store body. Under the [documented event-family convention](../scripting/index.md#12002), `$F0` through `$FF` occupy `$7E:549E-$7E:549F`. An event-flag number and a map ID must not be substituted for one another. [Guards][visit-guards], [hook contracts][visits].

## [11273] Destination names and destination maps have different tables

| Consumer | Original source contract | Guarded instruction |
| --- | --- | --- |
| `$87:CE7B` | X is the Warp slot; the corresponding visited flag is `$F0 + X` | Load from `$87:CE94 + X`, then call `$80:E25D` |
| `$87:98CE` | X is twice the selected slot; load a sixteen-bit destination map | Load from `$8A:FD70 + X` |
| `$87:98E3` | A is the destination map, with X/Y holding its position | Compare A with `$01CF`, branch on inequality |

The slot-to-name and slot-to-map relationships come from the author's entry contracts. The guards corroborate the table origins and the last comparison. They do not supply every town name, every coordinate pair or a general transition-record format. [Contracts][destinations], [guards][destination-guards].

## [11274] Adding Prima requires more than changing a town name

The optional field switch changes the visited-map producer so Prima map `$00FD` sets event flag `$FF` and Romero House Basement stops setting it. It also changes the menu's row/selection operands, names slot 15 as place 22, redirects slot 15 to shrine map `$0156`, and supplies position `$0C68,$A76C`. The cast exception separately accepts Ocean Floor map `$011F`. These are coordinated replacements across different readers and writers. [Replacement contracts and functions][overview], [menu operands][operands].

The source warns that an existing save which visited Romero House Basement already has `$FF` set, so the altered Prima entry can appear immediately. This is a compatibility consequence described by rages4calm, not evidence that the original basement is a selectable Warp destination. The new sixth row's extra slots wrap an eight-bit flag counter; the replacement deliberately suppresses their names. [Visited-save warning][overview], [name handling][destinations].

## [11275] This does not resolve the earlier AP affordability branch

The [cost readers and subtraction](status-and-casting.md#11253) and the [remaining affordability boundary](effect-gates.md#11265) still apply. The checked Warp contracts establish location, visit-state and destination consumers. They do not expose the complete original sufficient-AP decision, all failed-cast payment paths or an original saturation rule. No AP-underflow exploit is inferred.

## [11276] Version and source limits

The annotations and guards belong to this USA SNES source target. Japanese names, GBA addresses, regional menu ordering and the complete original visit/cast bodies remain unverified. Optional native field changes are not a substitute for those bodies.

Tropicon's [2009 mapping discussion](https://www.vgmaps.com/forums/index.php?topic=976.0) separately distinguishes initial and changed world states and describes difficulty using bgmapper for this game. Those are attributed historical capture observations. They do not establish a current format limitation or an editing-capable map tool.

[Combat](index.md) | [Field casting](status-and-casting.md) | [Maps](../maps/index.md) | [Event flags](../scripting/index.md) | [Research](../research/index.md) | [Credits](../credits/index.md) | [Master index](../master-index.md)

[overview]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L5
[cast]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L195
[cast-guard]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank07.cfg#L538
[visit-guards]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank00.cfg#L677
[visits]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L151
[destinations]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L166
[destination-guards]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank07.cfg#L524
[operands]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L236
