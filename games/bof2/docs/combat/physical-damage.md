# [21270] Physical Damage Consumers

Selected original USA SNES instructions from rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe. This is a trace of calculation stages, not a complete hit-rate or final HP formula. The source labels bank 02 as $02; CPU addresses below use its mapped $C2 bank.

Contents: [initial power](#21271), [enemy term](#21272), [tier lookups](#21273), [later stages](#21274), [scenario branches](#21275), [source disagreement](#21276), [limits](#21277).

## [21271] Initial power comes from live battle statistics

code_024B0F reads the attacker through work pointer $26 and target through $28. Its first subtraction is:

    power = max(1, attacker_u16_at_62 - target_u16_at_64)

The original subtracts in sixteen bits and substitutes 1 for a negative or zero result. The expression above describes ordinary nonnegative battle statistics, not arbitrary wrapped values. The result is stored at work word $80. These derived battle fields differ from the [ROM enemy definition](../file-formats/index.md#20702) and the [persistent character layout](../save-data/index.md). [Original entry](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11024).

This calculation does not decide whether an attack hits. Later callers and action flags can still change or discard its result.

The [battle-stat reload and modifier reference](stat-modifiers.md) follows selected producers of those live offense/defense inputs, separately from this damage calculation.

## [21272] Enemy attackers add a byte-derived term before the tier lookup

For attacker pointers at or above $1400, the routine reads byte +$5C, calls Random, masks the result with $0006 and uses that even byte offset in data_018FD5. The pinned table stores these little-endian words:

| Selected byte offset | Coefficient k | Fraction k/256 |
| --- | --- | --- |
| 0 | 64 | 1/4 |
| 2 | 96 | 3/8 |
| 4 | 128 | 1/2 |
| 6 | 64 | 1/4 |

The source then adds `floor(byte_at_5C * k / 256)` to power, plus one when work word $0091 has bit 0 set. The extra one is a read of that state bit, not another explicit Random call in this sequence. The addition occurs **before** selection of the damage tier. [Consumer](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11038), [stored coefficient words](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L146).

The repeated 1/4 entry is retained as stored. It must not be changed to 1/8 to fit an external formula. The field's complete loader/semantic mapping and random-index distribution remain separate questions. See the [source disagreement](#21276).

## [21273] The routine uses four power ranges

After the enemy-only addition, comparisons split power into four ranges. The helper code_0243F1 supplies a byte from a sixteen-entry row selected through X; the observed row numbers are small enough that the helper's left shifts leave carry clear before its final indexed addition.

| Power | Selected calculation before later modifiers |
| --- | --- |
| 1-7 | Read helper row power+5; add its byte to power |
| 8-62 | Form offset `((power-8)*4) & $FFF8`; add helper-row-13 byte; read a u16 coefficient at binary_00D157+$21A plus that offset |
| 63-98 | Read a u16 coefficient at binary_00D157+$2FA plus helper-row-13 byte |
| 99 and above | Read a u16 coefficient at binary_00D157+$342 plus helper-row-13 byte |

On the coefficient branches, the result is `floor(power * coefficient / 256)`, with a minimum of 1. In the 63-98 branch, the instructions also store `(power-64)*2` to $82, but the shown coefficient read does not add $82. This observation is not a diagnosis of a bug or a substitute for checking the lookup contents. [Range selection and coefficient consumers](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11062).

code_0243F1 reads from binary_00C366 at `16*row + (Random() & 15)` for these row values. Random preserves caller flags through PHP/PLP. The helper returns a **byte**, which the subsequent coefficient load uses as an offset; it is not necessarily an ordinary 0-15 coefficient index. Full row values and weighting are not supplied here. [Row helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L9925), [flag-preserving return](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L11857).

## [21274] Later modifiers keep their order and load widths

The physical path calls these consumers before storing target +$72:

| Consumer | Selected behavior |
| --- | --- |
| code_024D17 | Word at caster +$6B bit 15 doubles the input; shared return caps at 999 |
| code_024CEA | Enemy-only word +$6B bit 14 selects `2*input + floor(input/2)`, capped at 999 |
| loc_024D80 | Target-state scaling using helper row $0E rather than ordinary magic's $0F |
| code_024D39 | Separate party-attacker and party-target coefficient lookups |
| code_024DCB | [Equipment or enemy-trait adjustment](magic-damage.md#21284) |
| code_024BFB | For enemy attackers, word +$54 bit 14 forces zero |
| code_024EE1 | Additional scenario-specific changes |

The instructions implement the 2.5-times result through two additions after the shift. [Physical call order](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11129), [shared bit tests](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11276).

These BIT instructions use sixteen-bit A. Word +$6B bits 15/14 mean **byte +$6C bits 7/6**; word +$54 bit 14 means **byte +$55 bit 6**. A word-load address must not be mistaken for the address of its high flag byte. The same bit-15 test has a different arithmetic entry for [ordinary magic](magic-damage.md#21283), adding half rather than doubling. Complete gameplay names and producers for these bits remain unassigned.

code_024D39 uses byte +$8D directly as a **byte offset**, without doubling it. A party attacker selects a u16 coefficient from data_018FA1; a party target selects from data_018F93. Each selected coefficient scales by 1/256 with truncation. A zero result after the attacker stage returns 1 early, skipping the target stage. The original caller-to-position mapping and valid selector values still need tracing. [Two coefficient stages](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11325).

## [21275] Scenario branches can alter the output again

code_024EE1 checks work value $0CA7. When its low byte equals 1 and calculated damage is at least target current HP, it returns current HP minus 1. That is a source-defined nonlethal calculation for a living target, not a rule for all battles. The shown branch has no separate zero-HP guard; ordinary target eligibility must be checked before generalizing it.

Another branch, for enemy attackers with $0CA7 low byte $1D and a positive nonzero work byte $1F, triples the saved input and caps it at 999. The exact scenario names and all other branches are not assigned here. [Scenario-dependent consumer](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11570).

The computed result is later written to target +$72. This trace does not yet follow every subsequent HP update, revival, displayed number or battle-end test.

## [21276] A published enemy formula does not match this table directly

Arceor_Koga's [original Part 4 post](https://www.reddit.com/r/breathoffire/comments/lk8gw4/walkthrough_the_fire_flames_with_breath_of_fire/) reports an enemy Luck addition using factors 1/8, 2/8, 3/8 or 4/8 after the other damage steps. Fionordequester's [preserved walkthrough](https://archive.vg-resource.com/archive/index.php/thread-38347.html) credits Nitrodon and Ben Siron for underlying research and identifies its retranslation context.

That account differs from both the stored coefficient sequence and the order visible in [21272]. No cause is assigned: it could involve a different path, patched input, interpretation or another unresolved source issue. The reported rule remains credited, while the exact pinned instructions and table remain unchanged. Ben Siron's original Handbook body was not recovered, so it is not presented as independently read evidence for resolving this disagreement.

## [21277] Remaining physical-combat questions

Complete hit/evasion/critical decisions, every lookup value and weight, selector producers, the enemy additive field's loader, complete HP/death application and regional/GBA equivalents remain open. The [recovery reference](recovery.md#21291) identifies two guarded HP-result subtraction sites, without establishing the full commit path. Source constants and range branches are not a measured damage distribution. No original game, retranslation, native port or editor was run.

[Combat index](index.md) | [Magic damage](magic-damage.md) | [Enemy records](../file-formats/index.md) | [Existing editors](../tools/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
