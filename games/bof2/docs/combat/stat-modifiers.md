# [21230] Battle Stat Reloads and Modifier Bits

USA SNES instructions in rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe. code_02488B rebuilds selected live statistics with the target actor as direct page. Its +$62/+$64/+$66 words are offense, defense and Agility; +$68 is party Wisdom or an enemy magic class. These are battle work, not a shared I/II save layout.

## [21231] Base values are reloaded before modifiers

The entry tests actor byte +$74 against $0A. For lower values it subtracts two in sixteen bits, swaps the result's bytes and shifts right three times to index WRAM source fields. Input tokens 2,4,6,8 yield offsets $00,$40,$80,$C0. No lower-bound check appears here, so this arithmetic is not validation of arbitrary edited tokens. [Original entry][reload].

| Source origin plus computed X | Battle destination |
| --- | --- |
| $7E:5202 | Offense word +$62 |
| $7E:5204 | Defense word +$64 |
| $7E:5206 | Agility word +$66 |
| $7E:5208 | Wisdom byte +$68 |
| $7E:51EE | Maximum AP word +$4E |

Current AP +$4C is reduced only if it exceeds that reloaded maximum. The other branch indexes 32-byte enemy rows using actor ID +$0E and reloads words from row +$0D/+$0F/+$11 and the byte at +$13. Source fields, battle fields and an action's pending HP result remain distinct. [Enemy branch][enemy], [ROM enemy layout](../file-formats/index.md#20702).

## [21232] Byte +$45 can replace party offense inputs

In the party branch, +$45 bit $40 first clears bits $02/$04 in that byte, then builds offense from `defense + floor(defense/2)`, capped at 511. It then passes through another 1.5-times offense step with the same cap. If bit $40 is clear but bit $20 is set, only that second step runs. [Selected status branches][status].

These are derived-stat inputs. They are not a claim that every resulting hit deals 1.5 or 2.25 times normal damage; the [physical consumer](physical-damage.md#21271) applies its own later rules. The routine reloads the starting values on each visit rather than repeatedly multiplying the previous result.

## [21233] Byte +$77 has an ordered modifier sequence

The routine copies byte +$77 to absolute scratch $0008 and consumes its bits in this order. The arithmetic below describes ordinary nonnegative stat values through 511; edited overflowing words need the exact instruction widths.

| Mask | Operation in this consumer |
| --- | --- |
| $01 | Party Wisdom doubles with byte-overflow saturation at 255; enemy class uses a separate increment path |
| $02 | Offense doubles, capped at 511 |
| $04 | Offense becomes `floor(offense*230/256)` |
| $08 | Agility doubling is computed, but the original reloads the old value without storing it |
| $10 | Agility shifts right once |
| $20 | Defense becomes `min(511, floor(defense*307/256))` |
| $40 | Repeat that defense multiplication and cap |
| $80 | Defense shifts right once |

The multiplications call code_005D0D and load product bits 8 through 23 through the word at $0005. The two defense bits are separate stages with separate truncation. Defense 100 becomes 119, then 142 when both are set. Offense reduction uses 230/256, not an exact 7/8 factor. [Modifier instructions][modifiers], [full-width multiplication][multiply].

## [21234] Reapplying one bit differs from setting another

code_0259E9 supplies mask $40 to a shared producer. It tests whether the bit is already present, records a repeat through work $2F and ORs it into target +$77 before recalculation. code_025A45 instead visits selected party or enemy positions and sets mask $20. Neither producer clears the other defense bit. The selected decrease entries similarly set $10, $04 or $80 through a common tail, which recalculates after setting the bit. [Single-target producer][single], [group producer][group], [decrease tail][decrease].

These entries explain why repeating the same flag cannot compound the stat indefinitely, while distinct flags can coexist and run in the table's fixed order. They do not by themselves establish every spell/item-to-entry assignment, all failure presentation or all reachable combinations.

拓 (たく), the author of [ゲームの里's original research notes][gesato], separately reports distinct Katect/Alkatect flags and the defense-100 result of 142. That example agrees with the selected integer operations. The site's percentage-minus-constant descriptions are approximations, not replacements for the nested integer calculation. Its Japanese SFC context does not establish the same instructions in every region.

## [21235] Enemy class 7 takes a different overflow branch

For +$77 bit $01, the enemy path increments class +$68. Values below eight are stored. If incoming class is 7, the increment reaches eight and the original loads byte **actor+$07**, rather than immediate constant 7, before storing the class. The latter is a direct-page field read. [Original instructions][modifiers].

rages4calm's separate Bof2FixMagicLevel supplies literal 7 at that boundary, under its optional Babaruku fix group. The source describes +$07 as zero in its checked enemy case; this does not prove that every conceivable record or edited input has zero there. A class-range cap must not silently replace the original field read. [Optional correction][class-fix], [option grouping][fix-options].

## [21236] Agility Up's native correction is separate

At $C2:4989 the original `LDA $66` discards the newly doubled/capped A value. Bof2FixAgilityUp first stores that computed word at actor+$66, so the original load reads the new value. The correction belongs to an optional native hook, not the original consumer. [Original missing store][agility], [replacement][agility-fix].

KWhazit's [spell reference][magic] explicitly marks its SFC/GBA Agility Up comparison as needing testing. Ben Siron's [Handbook][handbook], maintained by James Greene and preserved by lizardon on Scribd, independently reports the ineffective Agility increase and a 307/256 defense multiplier. Its reported 7/8 offense reduction differs from this selected USA coefficient. No regional cause or verified GBA correction is assigned here.

## [21237] Later actor flags can override those results

After +$77, enemy word +$55 bit $0010 halves offense, defense and Agility. Its bit $0020 then forces offense to 1. The party path instead tests word +$86: any bit in $000A halves defense and returns; otherwise bit $0010 halves defense and doubles offense/Agility. Those final doublings use the carry flag with a 511 fallback, not a compare against 512. Thus they must not be described as the earlier saturating 511 rule for every input. [Final branches][final].

The word widths matter even where only low-byte bits are tested. These raw predicates are documented without assigning a universal condition name to every producer.

## [21238] Selected callers rebuild after changing state

code_02434E sets actor +$86 bit $02 and immediately recalculates. code_0243CD clears that bit, clears +$76 and recalculates. In code_02531A, the per-actor continuation clears +$86 bits $03; if bit $10 remains set, it decrements +$76 and clears that bit when the byte becomes zero, then recalculates. The local code shows one countdown consumer, not a universal real-time or frame timer. [Set/clear callers][set-clear], [countdown and rebuild][countdown].

The [revival cleanup](recovery.md#21295) separately clears +$77 before calling the same routine. Full action scheduling, all bit producers and the exact spell/item dispatcher remain open. No game image, battle, native port or correction was run; Japanese/GBA equivalence is unverified.

The [status-pass reference](status-progression.md) adds the selected dispatcher, other party/enemy cleanup and the separate +$8B pending-conversion countdown. It does not replace this +$76 consumer with one universal timer.

[Combat index](index.md) | [Physical consumers](physical-damage.md) | [Magic coefficients](magic-damage.md#21282) | [Recovery](recovery.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)

[reload]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10638
[enemy]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10707
[status]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10664
[modifiers]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10726
[multiply]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10606
[single]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13160
[group]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13192
[decrease]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13313
[agility]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10775
[final]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10833
[set-clear]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L9806
[countdown]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12073
[class-fix]: https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_fixes.c#L75
[agility-fix]: https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_fixes.c#L24
[fix-options]: https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_fixes.c#L109
[magic]: https://kwhazit.ucoz.net/trans/BoF2/magic.html
[handbook]: https://www.scribd.com/document/294410776/GameFAQs-Breath-of-Fire-II-SNES-FAQ-by-BSiron
[gesato]: https://gesato.com/sfc/bof2/koneta.html
