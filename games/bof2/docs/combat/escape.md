# [21220] Original Escape Calculation

This traces the USA SNES instructions in rages4calm's disassembly at `4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe`. Work offsets use the battle dispatcher's direct-page base `$0F00`; absolute and long addresses are identified separately. No battle or native port was run. [Dispatcher setup][entry].

Contents: [caller](#21221), [averages](#21222), [base rates](#21223), [condition input](#21224), [HP input](#21225), [final test](#21226), [earlier research](#21227), [limits](#21228).

## [21221] The whole-party command can bypass the roll

The [previously traced command path](action-outcomes.md#21214) reaches `code_023B40`. With `$F0` bit 7 set, or `$F0 == 0` and `$2D` bit `$20` set, it selects substate `$0A` without calling the calculation. A nonzero `$F0` with bit 7 clear follows the other continuation. Only the remaining case calls `code_0244AA`: zero takes the ordinary continuation; nonzero selects `$0A`. [Caller][caller].

Both sequences visit the four [unused-item return handlers](action-outcomes.md#21214). The `$0A` sequence later reaches `code_023BCB`, writes substate `$14`, and gives eligible party actors state `$10`. `code_023BDA` waits for absolute byte `$0095` to become zero, then sets outcome `$F1` bit `$10` and calls the battle continuation. This establishes one producer of that outcome bit, not every writer of `$F1`. [Continuation][success].

Nintendo's Japanese Virtual Console instructions describe the player command as withdrawal and warn that failure gives the opposition a turn. This official player reference does not establish shared Japanese/USA addresses. [Nintendo instructions][nintendo].

## [21222] Party and enemy averages use different predicates

`code_0244AA` computes two word sums and calls the unsigned division helper for each. The helper returns the integer quotient at absolute `$0004`. [Calculation][average], [division][divide].

| Group | Tests and additions in the inspected instructions |
| --- | --- |
| Party | Include `$1066` unless word `$1044` has bit 15 set. Later slots additionally require nonzero words `$109F,$113F,$11DF`; their status words are `$10E4,$1184,$1224`, and their added fields are `$1106,$11A6,$1246`. |
| Enemies | Nonzero header words `$1400,$1480,$1500,$1580,$1600,$1680` increment the divisor. The additions are `$1466,$14E6,$1566,$15E6,$1666,$1666`. |

The sixth-enemy branch really repeats `$1666`, rather than reading `$16E6`. Six occupied slots can therefore count the fifth slot's Agility twice. Not every formation uses six slots or has different values in those two fields. [Sixth-slot read][sixth].

The [live-field reference](index.md#21201) identifies `+$66` as Agility. The exact word predicates above must not be replaced with a universal HP test. Empty-party and zero-divisor reachability remain separate questions.

## [21223] A piecewise table selects the base rate

The routine subtracts enemy average from party average as a sixteen-bit value. These are the resulting thresholds, expressed in signed terms for differences from -32768 through 32767. The instructions use unsigned comparisons on the wrapped word. [Threshold chain][thresholds].

| Average Agility difference | Base rate |
| --- | --- |
| -33 or lower | 8 |
| -32 through -17 | 10 |
| -16 through -1 | 16 |
| 0 through 7 | 22 |
| 8 through 15 | 28 |
| 16 through 31 | 32 |
| 32 through 55 | 36 |
| 56 through 95 | 40 |
| 96 through 143 | 44 |
| 144 through 199 | 48 |
| 200 through 255 | 52 |
| 256 through 511 | 30 |
| 512 through 32767 | 8 |

The negative boundary compares with `$FFF0`, meaning -16, rather than -8. The drop to 30 at 256 is also explicit. These rates precede both modifiers and the final [rate/64 helper](../maps/encounter-steps.md#20943).

## [21224] One byte selects the first modifier

`code_00C6CD` copies WRAM byte `$7E:5010` to work `$38`. It ORs the `+$45` bytes of party blocks whose start byte is nonzero; if any contributes bit `$08`, `$38` becomes zero. The status meaning and the producer/timing of `$5010` are not established by this consumer. [Preparation][condition].

For nonzero `$38`, its top two bits index the four bytes `0,12,25,76` at CPU `$C1:8E2E`. The result is `floor(base * (256 + coefficient) / 256)`. At zero, a separate path instead computes `base - floor(base * 25 / 256)`, approximately a ten-percent reduction with integer rounding. This is separate from the later HP modifier. [Branches][modifiers], [coefficients][coefficients], [scale helpers][scale].

## [21225] HP thresholds contain two count comparisons

`code_00C607` separately averages current and maximum HP. The first slot is included unconditionally; later slots use nonzero membership words `$109F,$113F,$11DF`. These averages do not use the Agility path's sign-bit exclusions. Let H be the current-HP average, M the maximum-HP average and N the slot count. The ordered tests select work `$39` as follows:

| Test | Selected coefficient |
| --- | --- |
| `H > floor(M * 179 / 256)` | 0 |
| Otherwise, `N > floor(M * 102 / 256)` | 25 |
| Otherwise, `N > floor(M * 51 / 256)` | 51 |
| Otherwise | 102 |

The last two comparisons read direct-page `$10`, still the count, rather than absolute `$0008`, where the current-HP average was stored. This is the concrete count-versus-HP mismatch. The literal 179/256 also differs slightly from exactly 70 percent. [Complete helper][hp], [multiplication widths][multiply].

The second modifier is `floor(rate * (256 + selected_coefficient) / 256)`. Each stage truncates separately; combining them into one decimal multiplier can produce a different integer. [Handoff][modifiers], [scale helper][scale].

## [21226] The final sampler receives the low byte

The scaled word moves through X and A to `code_0064A6`, which keeps only the low byte. Either `$C0` bit causes an immediate nonzero return; otherwise the helper selects one of 64 bits in the rate row. Its [existing reference](../maps/encounter-steps.md#20943) documents masks and set-bit counts. The caller treats nonzero as success. [Handoff][modifiers], [sampler][sampler].

There is no general saturation-to-64 instruction here. Ordinary inputs and arbitrary edited words remain separate: high bits can be discarded before the rate test.

## [21227] Earlier Run research retains its credit and version

Fionordequester's [preserved walkthrough](https://archive.vg-resource.com/archive/index.php/thread-38347.html) and Arceor_Koga's [Reddit post](https://www.reddit.com/r/breathoffire/comments/lji48h/walkthrough_the_fire_flames_with_breath_of_fire/) publish Run research credited to Nitrodon, with Ben Siron's Handbook credited for the broader guide. Their retranslation context is not an identified copy of this USA input.

Their positive base thresholds and unusual 256-511 rate agree with these instructions. Their negative boundary is -8, while this source compares with -16. They describe a five-percent zero-input penalty; this source subtracts a separately truncated 25/256. No region, patch or revision is assigned as the cause. A later GameFAQs discussion was indexed, but its actual body remained inaccessible and is not used to settle the differences.

## [21228] Remaining escape questions

Complete `$F0`/`$2D` producers, the status bit clearing `$38`, timer updates and save persistence of `$5010`, abnormal-record reachability, RNG correlations and regional/GBA equivalents remain open. No optional native fix replaces the original instructions. The disassembly, Nitrodon's credited research, original posters and Nintendo documentation retain their separate attributions.

[Combat](index.md) | [Action outcomes](action-outcomes.md) | [Encounter steps](../maps/encounter-steps.md) | [Research](../research/index.md) | [Credits](../credits/index.md) | [Master index](../master-index.md)

[entry]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L25
[caller]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L8696
[success]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L8814
[average]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10040
[sixth]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10122
[thresholds]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10136
[condition]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L7156
[coefficients]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L77
[modifiers]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10207
[hp]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L7053
[multiply]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10606
[divide]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10669
[scale]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L9954
[sampler]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L11875
[nintendo]: https://www.nintendo.co.jp/wii/vc/vc_bof2/vc_bof2_06.html
