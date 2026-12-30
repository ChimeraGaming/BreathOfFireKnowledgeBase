# [20950] Formation Selection and Enemy Population

USA SNES instructions in rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe. These consumers add slot thresholds and candidate handling to the [overworld indexing](encounters.md) and [encounter-step](encounter-steps.md) references. Counts below describe possible masked inputs, not a measured RNG distribution.

## [20951] The random and scripted entry paths differ

code_00DE43 selects code_00DF20 when byte $0CA7 is zero, otherwise code_00DE9A. The following code_00DE68 makes the same distinction. The random selector below must not be assigned to every scripted encounter. [Entry dispatch][entry].

code_00DF20 saves direct page and sets it to $0F00. It calls code_00E279 with X=$928F and stores the returned Y at work $92, hence WRAM $0F92. Absolute temporary addresses such as $0000 and $0006 remain separate from those direct-page fields. [Random entry][select].

## [20952] Inclusive accumulation changes the eight slot weights

In the eight-bit accumulator path, code_00E279 masks a Random result with $3F, reads the first table byte and returns as soon as the cumulative value is greater than or equal to that masked result. Otherwise it advances X and Y and adds the next byte. There is no explicit length check in this helper. [Original comparison and loop][weight-helper].

The input at bank01H.binary_018FEE+$2A1, corresponding to within-bank address $928F, contains decimal bytes 16, 16, 12, 8, 5, 4, 2, 1. The named block starts at CPU $C1:8FEE; the normal data-bank setup uses its $81 bank alias. [Pinned table][weight-table], [data-bank initialization][bank].

| Returned slot Y | Table byte | Cumulative threshold | Accepted masked values | Count out of 64 |
| --- | --- | --- | --- | --- |
| 0 | 16 | 16 | 0 through 16 | 17 |
| 1 | 16 | 32 | 17 through 32 | 16 |
| 2 | 12 | 44 | 33 through 44 | 12 |
| 3 | 8 | 52 | 45 through 52 | 8 |
| 4 | 5 | 57 | 53 through 57 | 5 |
| 5 | 4 | 61 | 58 through 61 | 4 |
| 6 | 2 | 63 | 62 through 63 | 2 |
| 7 | 1 | 64 | None | 0 |

With these bytes, slot 6 already covers masked value 63, so slot 7 is never returned by this particular call. The table bytes sum to 64, but reading them directly as outcome counts would miss the inclusive comparison. Fractions such as 17/64 describe probabilities only if the relevant masked Random outputs are equiprobable. No such distribution or independence was measured here.

## [20953] Overworld and scene rows have different formulas

The selected Y indexes an overworld row as described in [20921](encounters.md#20921). The other branch uses scene word $0C99: if its $0F00 bits are nonzero it first subtracts $0110, then subtracts $0020, multiplies by eight and adds Y. The read base is bank05L.binary_055B96+$12A. These are sixteen-bit operations with their original wrapping, not a general bounds-checked scene API. [Scene branch][scene].

That branch is selected when $0C99=$0058 or the low byte of $0C9D is 3. A zero low byte takes the overworld path; the remaining values reach a self-loop. This local dispatch does not establish every scene's meaning or make arbitrary edited scene values valid. [Branch predicates][select].

## [20954] Seven-byte rows contain six candidates

The selected formation ID first indexes a separate graphics-pointer table. The routine then computes seven times that ID for data_monster_formations, copies the first byte into work $98 and scans the following six bytes. The meaning of that first byte is not assigned here solely from its store. [Row setup][rows].

Each candidate gets a fresh Random call masked with $1F. The candidate-indexed threshold is read before the candidate's enemy ID. An ID of $FF skips that position after the roll; it does not terminate the scan. The loop always advances its candidate index through six positions. The catalogue's description of five IDs followed by a terminator is therefore too narrow for this consumer: its sixth position is also tested as a possible enemy. [Six-position loop][population].

## [20955] Candidate thresholds and packed actor work

The six bytes at bank01H.binary_018FEE+$2A9 are 31, 29, 29, 27, 24, 27. `CMP` followed by `BCC` rejects only a draw above the threshold, so equality passes. [Threshold table][weight-table], [comparison][population].

| Candidate position | Threshold | Accepted values out of 32 |
| --- | --- | --- |
| 0 | 31 | 32 |
| 1 | 29 | 30 |
| 2 | 29 | 30 |
| 3 | 27 | 28 |
| 4 | 24 | 25 |
| 5 | 27 | 28 |

An empty $FF cell still consumes that position's Random call. Accepted candidates are packed into work blocks starting at $1400 and advancing by $80 only after the loader calls. A rejected candidate leaves no gap in that accepted-actor sequence. Candidate position is therefore different from live enemy slot.

Work $24 starts at zero and increments twice per accepted enemy; its final value is copied to work $25. Those fields contain twice the accepted count at this point, not the candidate index or a plain six-position count. This is one formation loader, not a universal population limit for every battle entry. [Count, loaders and pointer advancement][population].

## [20956] Other research uses the word formation differently

Omquark's [map overlay][omquark] supplies the table-index context reconciled in [20921](encounters.md#20921). It also contains memory writes and RNG controls; it is not a demonstrated map editor.

Arceor_Koga's original [Fire & Flames post][community] discusses party position, Condition and preemptive attacks in a retranslation playthrough. Its party formation multipliers are a different question from choosing an encounter-table slot. Those reports cannot by themselves verify the thresholds above or establish Japanese/GBA equality.

## [20957] Remaining questions

The full Random stream, state correlations, every formation's reachability, empty-row handling, scripted encounter population and alternate release tables remain open. Exact source comparisons are not retail tests. No game image, emulator, native port or upstream utility was run.

[Map index](index.md#20903) | [Encounter steps](encounter-steps.md) | [Escape's live enemy reads](../combat/escape.md#21222) | [Research evidence](../research/index.md) | [Master index](../master-index.md)

[entry]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L7915
[select]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L8037
[weight-helper]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L8494
[weight-table]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L155
[bank]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L813
[scene]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L8082
[rows]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L8101
[population]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00H.asm#L8131
[omquark]: https://github.com/Omquark/RandomStuff/blob/7e56cae5d5d83224a6fedf64895cb0e6cbbd4d8b/Bof2Util.lua
[community]: https://www.reddit.com/r/breathoffire/comments/lsogcz/walkthrough_the_fire_flames_with_breath_of_fire/
