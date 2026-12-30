# [20940] Encounter Checks and Step Rates

USA SNES, headerless HiROM source in rages4calm's disassembly at `4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe`. This page follows the check before [formation selection](encounters.md). Source-defined rate bytes are not measured walking-distance distributions.

Contents: [eligibility](#20941), [step profiles](#20942), [chance helper](#20943), [items and Smoke](#20944), [conditional rates](#20945), [overworld level check](#20946), [trigger state](#20947), [optional changes](#20948), [limits](#20949).

## [20941] Rejected checks do not advance the counter

`code_032701` first rejects WRAM `$7E:FFF8` bit $02. It accepts mode byte `$0C9D` only when zero or 3. On the mode-zero, map-zero path it calls `code_032849`; failure returns before counting. Other accepted paths normalize map word `$0C99`, subtract `$0020`, double the result and read the first byte of the two-byte encounter-rate row. If map bits `$0F00` are nonzero, normalization first subtracts `$0110`. [Entry and rate lookup](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3576).

A zero rate byte rejects the check. A nonzero byte with bit 7 clear selects profile offset `8*(rate-1)`, stored as an eight-bit value. A negative byte calls the separate conditional-state consumer below. No bounds check on arbitrary altered rate bytes is established here.

rages4calm's [native-source explanation](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_battles.c#L1) identifies this as a step-end check for walking or swimming and distinguishes story/boss calls. Its [instruction guards](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/recomp/bankc3.cfg#L784) separately establish selected entry and count boundaries. This is not proof that every movement mode calls it equally.

## [20942] Four profiles use the incremented count

At `loc_03274A`, the routine increments direct-page byte +$1C, identified as WRAM `$12DC` by the native source. Let `n` be this incremented ordinary count. It uses `floor(n/8)` within the selected eight-byte profile. Counts 1-4 force rate zero. If `floor(n/8) >= 8`, it enters the battle trigger directly, before item or Smoke adjustment. [Count and bypass](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3624).

The selected scalar table at CPU `$C1:9DE6` gives:

| Profile offset | 5-7 | 8-15 | 16-23 | 24-31 | 32-39 | 40-47 | 48-55 | 56-63 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $00 | 1 | 1 | 1 | 2 | 8 | 10 | 24 | 32 |
| $08 | 1 | 2 | 4 | 8 | 16 | 24 | 32 | 48 |
| $10 | 2 | 8 | 16 | 24 | 32 | 48 | 56 | 64 |
| $18 | 8 | 16 | 24 | 32 | 48 | 56 | 64 | 64 |

These are input rate bytes for the helper described next, conventionally expressed over 64. Some profiles can reach 64 before count 64. The forced trigger at count 64 is a separate branch. The counter measures accepted checks, so it is not a guarantee of a battle after 64 physical tile moves through otherwise ineligible scenes. [Original table](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L470).

Fionordequester's [preserved encounter notes](https://archive.vg-resource.com/archive/index.php/thread-38347.html) describe these profiles in player terms and credit Nitrodon and Ben Siron. Their retranslation context remains separate from the original USA instructions above.

## [20943] Why the helper is described as rate/64

`code_0064A6` keeps the input's low byte. If either bit in mask $C0 is set, it returns a nonzero result immediately. Otherwise it selects an eight-byte row from `data_005572`, draws `Random() & $3F`, and tests one of that row's 64 bits. The first 64 rows contain exactly 0 through 63 set bits, respectively. That bit count was checked directly from the pinned numeric table. [Helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L11875), [table](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L9824).

The selected masks at CPU `$C1:832B` contain each of the eight single-bit values once, confirming that the draw chooses individual bit positions. Only those eight scalar entries were inspected from that source block. [Mask source, `binary_018000+0x32B`](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L11).

For a uniform six-bit draw, rate byte r below 64 therefore accepts r/64 possibilities. No uniformity, independence between steps or expected-distance calculation was established by counting those bits. An input byte of zero has no accepted bit; bytes with mask $C0 nonzero take the immediate-success branch.

## [20944] First-member accessories have ordered priority

Before the helper call, the original routine checks accessory bytes `$105E` and `$1060`, in that order. The native source identifies ID $44 as Collar and $45 as HolySF. [Original operations](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3652), [item names and first-member scope](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_battles.c#L14).

| First matching condition | Change to the saved rate byte |
| --- | --- |
| First accessory $44 | Double; skip second accessory and Smoke |
| First accessory $45 | Halve with an unsigned shift; skip second accessory and Smoke |
| Otherwise, second accessory $44 | Double; skip Smoke |
| Otherwise, second accessory $45 | Halve; skip Smoke |
| Neither item, nonzero `$12F2` | Halve |
| None of these | Keep the rate |

Thus Collar followed by HolySF doubles the rate, while reversing their slots halves it. Two HolySFs do not quarter it, and HolySF plus Smoke does not halve it twice. This changes the sampled byte, not the counted step. The count-64 trigger bypasses all these checks. Item effects therefore cannot be translated directly into a fixed multiplier on average walking distance. [Branches through `loc_032797`](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3652).

## [20945] Negative rate entries use separate state

`code_0327FE` uses the rate byte's low nibble to index WRAM `$7E:5620`. When that stored byte is nonnegative, it initializes it with `((rate & $70)-1) | $80`. It then masks the working value with $7F. Zero rejects the check; the remaining values select profile offsets:

| Masked state | Profile offset |
| --- | --- |
| 1-15 | $00 |
| 16-31 | $08 |
| 32-47 | $10 |
| 48-127 | $18 |

The separate `code_0328A7` checks mode 3 and the corresponding negative rate entry, then decrements the stored state only when that state has bit 7 set. Its full caller schedule remains untraced. These operations do not by themselves establish a timer duration or a number of encounters before expiry. [Profile consumer](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3739), [state decrement](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3848).

## [20946] The overworld chooses a profile from a level comparison

`code_032849` rejects the debug bit, a nonzero map word and zone zero. It obtains a character-record index through `code_0365F8` with A=0 and reads byte `$7E:5007,X`. The [existing field reference](../save-data/index.md) identifies character offset +7 as level; the exact helper selection still needs its own trace.

It doubles the zone ID and reads the metadata byte at file `0x55560 + 2*zone`. If its low seven bits are less than or equal to the selected level, it chooses profile offset $00. Otherwise a clear metadata bit 7 chooses $08 and a set bit chooses $18. The $10 profile is not selected by this comparison. This is a different table from the eight-formation rows beginning at file `0x55668`. [Level/zone comparison](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3792).

The coordinate snapshot also has its own consumer: `code_03296C` shifts the u16 words at `$12C6/$12C9` right four, leaving low-byte results in `$12CB/$12CC`. The earlier [zone lookup](encounters.md#20922) then uses their upper nibbles. These writes do not make the different overlay coordinates interchangeable. [Snapshot routine](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3993).

## [20947] A successful check stages battle state

`loc_0327A0` stores 4 in `$0C86`, clears `$0CA7` and the step-count byte, and chooses the battle/background value through map-dependent branches. It keeps the selected low byte, ORs $0200 and writes the word at `$0CA8`. It also increments the u16 counter at WRAM `$7E:56AD` unless already $FFFF. This is a saturating counter at this trigger, not proof that every story battle uses the same increment. [Trigger and staging](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03L.asm#L3685).

The successful routine finishes with carry set. Rejected/no-battle paths return carry clear. Formation lookup, scene loading and a completed battle remain later stages.

## [20948] Native options replace different parts of this process

The native port can skip the entry, count a subset of steps or repeat counting/rolling after a failed check. Its optional accessory rule scans all four members, makes one of each cancel, and changes step worth rather than the original rate byte. These are host rules; the original slot priority above must not be replaced by that cancellation rule. [Native battle options](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_battles.c).

`Bof2DeSmoke` can separately zero the sampled chance and step counter while Smoke is active, or halve the chance when only the alternate accessory rule is enabled. Its jump bypasses the original accessory block. That optional behavior differs from original Smoke halving a rate byte while the counter continues. [Smoke hook](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_definitive.c#L44), [guard and target](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/recomp/bankc3.cfg#L11).

## [20949] Remaining encounter and escape questions

Open points include every map's selected profile, conditional-state callers, complete counter resets, Smoke lifetime callers, exact random-generator distributions, escape consumers and regional/GBA equivalents. Source-derived rate tables do not establish measured encounter distances.

Arceor_Koga's [original Part 3 post](https://www.reddit.com/r/breathoffire/comments/lji48h/walkthrough_the_fire_flames_with_breath_of_fire/) and Fionordequester's [preserved walkthrough](https://archive.vg-resource.com/archive/index.php/thread-38347.html) provide attributed escape/Vigor research, including Nitrodon's credit. A newer original GameFAQs discussion route remained inaccessible. Those reports are leads for an escape trace, not substituted original instructions. Linked videos, artwork and game files were not retrieved.

[Map index](index.md) | [Formation indexing](encounters.md) | [Combat](../combat/index.md) | [Modding boundaries](../modding/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
