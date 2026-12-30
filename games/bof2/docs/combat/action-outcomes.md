# [21210] Action Dispatch and Unused Item Returns

rages4calm's USA SNES disassembly at `4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe` exposes several callers beyond the [item reservation and execution entries](action-use.md). The working direct-page base is `$0F00` in the main battle dispatcher. Actor-relative offsets below refer to its selected live work block, not a save record. [Dispatcher setup][entry].

Contents: [action dispatch](#21211), [backtracking](#21212), [next-round cleanup](#21213), [whole-round cancellation](#21214), [outcome gate](#21215), [reference and limits](#21216).

## [21211] The action byte indexes a pointer table directly

`code_020A45` copies actor `+$6F` into work `$43`, actor `+$6E` into `$42`, transfers that action byte to X and jumps through the word table at `$C2:0A55`. The table therefore uses byte offsets: action `$04` reaches spell execution `code_020A7F`, and `$06` reaches item execution `code_020AFD`. The printed table comments number rows 0, 1, 2, 3; those ordinal labels are not the stored action values. [Instructions and table][dispatch].

This explains why a cleanup comparison with action `$06` can concern an item even though the table comment beside its pointer says `03`. The excerpt has no general bounds check on that action byte. It does not define safe behavior for odd or out-of-range edited values.

## [21212] Menu backtracking returns the previous selected actor's item

At `code_020295`, input byte `$00DC` bit `$08` branches to `loc_0203B5`. That path backs up the queued selection and moves to an earlier party entry. While searching, it skips actors whose `+$45` low byte has either `$C0` bit, whose `+$6C` has either `$44` bit, or whose `+$86` has `$10`. The full meanings of these status bits remain unassigned. [Input branch][back-input], [selection and tests][back].

At `loc_020400`, the resulting actor is selected through work `$26`. If its action is `$06`, the action byte becomes zero. A nonnegative reservation word at `+$89` then returns one by incrementing the whole bag high byte at WRAM `$7E:5061 + reserved_offset`, and both reservation bytes become `$FF`. This precedes the actor's state reset and reopening of command selection. [Return and continuation][back].

The exact test is a 16-bit sign test, not a check that the offset is within the bag. Ordinary UI constraints and malformed offsets remain separate questions.

## [21213] Next-round setup returns an item that never reached execution

`code_020D50` advances round byte `$19` but holds it at `$FF` on overflow. It clears the queued-selection words and calls `code_02531A` for work block `$1000`; following entries do the same for `$10A0`, `$1140` and `$11E0`. [Round setup and callers][round].

For a block with nonzero start byte, `loc_025334` checks reservation `+$89`. A nonnegative value increments the bag high byte and clears action `+$6E`. The later common part sets the reservation to `$FFFF` even when it was negative, then clears selected temporary state. It does not require the old action to equal `$06`. [Original per-actor path][round-actor].

Consequently, reservation is temporary ownership of one count until execution or another cleanup resolves it. An item skipped before its turn can return through this next-round path. This is different from the item-use routine's [retention/break roll](action-use.md#21255), which clears its reservation itself.

## [21214] A separate whole-round path also returns reservations

The menu entry `code_020521` selects state `$10`, which dispatches to `code_023B24`. Its first handler considers `$F0`, work `$2D` bit `$20` and helper `code_0244AA`. If it proceeds through the four actor handlers, each nonempty block has selected command/status work cleared and any nonnegative reserved offset returned once. Reservation becomes `$FFFF` before the increment. [Menu entry][menu], [state table][menu-states], [shared path and four handlers][whole].

The initial alternative selects substate `$0A`, not `$14`. Its table entry `code_023BC6` selects block `$1000` and rejoins `loc_023B74`; subsequent states visit the same remaining three actor handlers. Both initial branches therefore pass through the reservation returns above. Their continuations differ: the direct sequence reaches `code_023BB0`, while the alternative reaches `code_023BCB`, which later writes substate `$14` for `code_023BDA`. The [escape reference](escape.md) now follows its calculation and the later `$F1` bit `$10` writer; complete forced-mode producers remain open. [Initial branch, shared handlers and later continuations][whole].

## [21215] The outcome gate refunds before choosing its continuation

`code_020C16` enters `loc_020C91` when work `$F1` is nonzero. With `$F1` zero, it loads the byte at absolute `$1DD0` with an eight-bit accumulator: bit 7 set causes `$F1` bit `$40` to be set and reaches the same path. This is not a signed word test. The path refreshes selected party display work, visits four blocks and returns any reservation unequal to `$FFFF`, then calls bag cleanup `code_03B613`. [Accumulator setup][entry], [gate and return loop][outcome].

This return loop uses equality with `$FFFF`, unlike the sign tests above. It also continues over empty blocks rather than ending at the first empty block. After cleanup, successive shifts test `$F1` bits in priority order `$80`, `$40`, `$20`, `$10`, `$08`; lower-priority set bits do not override an earlier branch. The surviving `$08` branch also tests work `$2C` bit `$04`. [Continuation dispatch][outcome-next].

Not every outcome enters through this refund loop: `code_020D82` can jump directly to `loc_020CC3` after its own round cleanup. These callers must remain distinct. [Direct continuation caller][round-end].

The [status-pass trace](status-progression.md) follows that caller's party/enemy visits and one producer of $F1 bit $40, without assigning every outcome branch a player-facing name.

## [21216] Player terminology and remaining questions

The recovered Handbook distinguishes victory, party defeat, the entire opposition fleeing and successful party Run. Its round/action description is useful context, but does not label `$F1` bits or prove a one-to-one mapping for the branches above. The preserved third-edition header names Ben Siron as writer and James Greene as maintainer; lizardon uploaded the inspected Scribd copy. Its internal date is May 12, 2001, while the preserved GameFAQs wrapper says May 20. [Handbook, header and combat overview][handbook].

The exact physical-button mapping of the input branch, complete outcome-flag producers, every action replacement, invalid reservation offsets and field/GBA/regional equivalents remain open. No game, port or upstream tool was run. These findings describe original disassembled instructions, not optional native fixes.

[Combat](index.md) | [Action use](action-use.md) | [Items](../items/index.md) | [Recovery](recovery.md) | [Research](../research/index.md) | [Credits](../credits/index.md) | [Master index](../master-index.md)

[entry]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L25
[dispatch]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1519
[back-input]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L413
[back]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L571
[round]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1982
[round-actor]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12050
[menu]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L778
[menu-states]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L381
[whole]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L8696
[outcome]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1799
[outcome-next]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1891
[round-end]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L2019
[handbook]: https://www.scribd.com/document/294410776/GameFAQs-Breath-of-Fire-II-SNES-FAQ-by-BSiron
