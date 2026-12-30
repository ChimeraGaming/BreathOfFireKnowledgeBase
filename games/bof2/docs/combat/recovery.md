# [21290] Healing, Revival and Absorption

Selected USA SNES instruction consumers from rages4calm's disassembly at `4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe`, with separately attributed player research. CPU bank `$C2` addresses below are not GBA locations or save offsets. Effect-entry spell IDs and complete field-mode behavior remain open.

Contents: [result word](#21291), [healing targets](#21292), [group loops](#21293), [revival gate](#21294), [revival cleanup](#21295), [absorption](#21296), [status clearing](#21297), [AP restoration](#21298), [limits](#21299).

## [21291] A result word is not an immediate HP write

Fighter-relative u16 +$48/+$4A hold current/maximum HP; +$4C/+$4E hold current/maximum AP. The word at +$72 is an effect result whose interpretation depends on the path. Healing consumers below store a negative sixteen-bit HP result there rather than directly adding to current HP. [Original healing code](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12828).

rages4calm's native-port commentary identifies two original `SBC $72` sites: CPU `$C2:1334` for the gauge and `$C2:13BB` for committed HP, with the target block in direct-page register D. The [hook configuration](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/recomp/bankc2.cfg#L1) guards both with bytes `E5 72`. Their gauge/commit roles are the author's trace, not an independently rerun battle. [Explanation and optional hook](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_cheats.c#L1).

The optional God mode adds back a nonnegative party blow before those subtractions and leaves negative healing results alone. Its continuous refills and scripted-loss exceptions belong to that option; they are not original recovery rules. The selected hook sites also do not establish every overflow, zero-HP or death-transition branch.

## [21292] Healing eligibility, caps and sign reversal

`code_0257E8` supplies -40 in Y; `loc_0257ED` supplies -100; the separate entry at `$C2:57F2` again supplies -40. The shared routine requires a nonzero occupancy byte at target +0. [Entries and target checks](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12828).

For ordinary occupied party targets below `$1400`, the routine rejects a negative **word** at +$44, testing byte +$45 bit 7. Its overflow test on the same word uses **byte +$45 bit 6**. That latter branch reverses the negative healing result into positive damage. Ordinary party healing is capped to missing HP before the result is stored:

```text
missing = maximumHP - currentHP
stored HP result = -min(requestedHealing, missing)
```

This describes valid ordinary HP values. On the normal branch the routine also sets bit $0080 in the word at +$78. The reversed branch skips that flag update. [Original cap and reversal](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12848).

For targets at or above `$1400`, it instead sign-tests the **word at +$5D**, meaning byte +$5E bit 7, and reverses the sign when set. This enemy branch does not perform the party branch's missing-HP calculation. Its complete flag producer and later HP cap are not established here. `code_02583D` implements a full-heal entry by calculating `currentHP - maximumHP` before reusing the shared target checks. [Enemy branch and full-heal entry](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12870).

## [21293] Group healing visits work records

`loc_025849` supplies -120 and uses bit 14 of the sixteen-bit target selector at `$28` to choose a record loop:

| Selected path | Work-block starts | Stride | Visits |
| --- | --- | --- | --- |
| Bit 14 set | `$1000` through `$11E0` | `$A0` | Four |
| Bit 14 clear | `$1400` through `$1680` | `$80` | Six |

Each call preserves the original Y around the shared healing helper. Capping one target therefore does not reduce the next target's requested 120 HP. The separate `code_025878` traverses the same ranges for full healing. These are record visits, not promises of four or six occupied targets or a universal enemy limit. [Fixed and full group loops](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12897).

## [21294] Revival has a sampled-byte gate

The entry at CPU `$C2:5940` calls `Random`, keeps its low byte and returns when it is **at least $C0**. An accepted value continues only if the word at target +$44 is negative; otherwise it marks failure through `$2D` bit $80. It then shifts maximum HP right twice and stores the negative of that value at target +$72. The entry at `loc_02595A` checks the same negative-word condition but instead uses full maximum HP. [Random gate and two restoration amounts](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13052).

For the quarter-HP entry, the arithmetic is `floor(maximumHP / 4)` with no minimum-one operation at this point. The gate accepts 192 of 256 possible byte values. That is not a measured 75% gameplay success rate: caller selection, RNG distribution and other rejection conditions remain separate questions. [RNG implementation](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L11857).

[KWhazit](https://kwhazit.ucoz.net/trans/BoF2/magic.html) reports Renew as 70% success with quarter-HP restoration and Renew X as full restoration; the page credits Ben Siron's technical background. The source gate and published percentage are retained separately. Exact spell-to-entry dispatch and regional/field comparisons are needed before replacing that player-facing description with a different probability.

## [21295] Revival also resets battle state

After storing the restoration result, the common revival path separates party and enemy records:

| Branch | Selected changes before common cleanup |
| --- | --- |
| Party | Increment work byte `$23` twice; clear target +$8B; set +$86 to $40; call `code_02187B` with the target as direct page; clear target byte +$45 |
| Enemy | Increment work byte `$25` twice; set target byte +0 to $81; clear +$55 |

Both then set target +$78 bit $80, retain only mask $4A in byte +$6C, clear bytes +$76 and +$77, and call `code_02488B` under the target's direct page. A revival is therefore more than an HP result. This branch's existence does not establish which ordinary player commands can select enemy records. [Reset branches](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13077).

The [stat-modifier reference](stat-modifiers.md#21233) explains what the cleared +$77 bits would otherwise do after the routine reloads its base fields.

`code_0259BC` visits four occupied party blocks, chooses a reset path based on byte +$45 mask $C0, and then schedules full healing. Its exact action/item identity remains unassigned here. [Combined reset and healing](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13129).

## [21296] Absorption uses 76/256 before the cap

The AP-absorption entry at CPU `$C2:5BCA` and HP entry `code_025C22` call `code_02476B` and proceed only when it returns carry set. Their selected amount is:

```text
amount = min(30, floor(targetCurrentValue * 76 / 256))
```

The routines pass coefficient `$004C` to the full-width multiply helper and read the product's middle word at `$0005`. At a current value of 100 this gives 29, not 30; 102 reaches the cap of 30. These are integer examples derived from the instructions, not observed battles. [AP consumer](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13428), [HP consumer](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13470), [multiply helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10606).

Their application differs. AP absorption directly subtracts the amount from target AP, records it at +$72 for both target and caster, and directly increases caster AP up to maximum. HP absorption schedules the target's positive +$72 result, but directly increases caster HP up to maximum and calls `code_022DF0`. The two paths cannot be represented as identical immediate HP/AP subtraction. [Application instructions](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13447).

KWhazit's [spell reference](https://kwhazit.ucoz.net/trans/BoF2/magic.html) describes Sap/Drain as 30% absorption capped at 30. The selected instruction coefficient gives the more precise fractional behavior for these source entries; their complete success checks and action dispatch remain open.

## [21297] Status cures select masks and reset paths

`code_025909` reads byte +$45. If bit $40 is clear, it applies mask $CF, clears +$8B and jumps to `loc_025A04`. A neighboring entry instead applies mask $87 to +$45 and mask $FA to +$6C. Both route bit-$40 targets to a separate reset. These are distinct masks, not one universal clear-all-status operation. [Original status consumers](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13025).

At `loc_025BA2`, the ordinary branch clears +$8B and masks the **word** at +$45 with $FFDF; its low-byte bit 5 is cleared while the following byte survives. The bit-$40 branch instead retains only bit 0 in byte +$45, calls `code_02187B` under the target's direct page and enters `loc_025A04`. Complete status names and menu/battle dispatch need their own producer traces. [Mask and special reset](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13406).

## [21298] A displayed AP result may exceed the actual increase

`code_025B7D` rejects a negative word at target +$44, then directly stores `min(currentAP + 20, maximumAP)` at +$4C. It nevertheless stores the constant 20 at +$72. For an otherwise accepted target missing only 3 AP, the stored result is still 20 while the AP increase is 3. A +$72 value must therefore be interpreted with its consumer and flags, rather than assumed to be an actual HP/AP delta. [AP-restoration instructions](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13382).

## [21299] Remaining recovery questions

Complete spell/item dispatch, field-mode counterparts, final death transitions, enemy flag producers, every success check, end-round effects and SNES/GBA equivalents remain open. The guarded HP subtractions narrow the application question without proving the whole commit path.

The [status-progression reference](status-progression.md) now traces selected natural-recovery callbacks and a pending conversion. Its flag and outcome writes remain separate from HP stores and the complete death transition.

FionordeQuester's [original discussion](https://gamefaqs.gamespot.com/boards/563530-breath-of-fire-ii/79137882?page=1) separately reports healer target switching and Hoods' AP-free Herb choice in the retranslation context. That is credited community evidence, not a traced universal enemy-AI rule. The existing [bug descriptions](index.md#21202) retain their own original/optional-fix boundary. No game, save, patch or native port was run.

[Combat index](index.md) | [Magic effects](magic-damage.md) | [Physical effects](physical-damage.md) | [Spell metadata](spell-records.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
