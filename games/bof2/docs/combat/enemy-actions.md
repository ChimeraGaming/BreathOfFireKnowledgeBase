# [21247] Common Enemy Action Selection

This trace follows selected original USA SNES instructions in rages4calm's disassembly at `4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe`. CPU bank $C2 addresses are not headerless file offsets. It covers a shared decision path, not every boss or behavior row.

The caller at $C2:448B visits six enemy positions, $1400 through $1680 at $80 spacing. It calls the selector only for a nonzero first actor byte and a nonnegative actor +$55 byte. At $C2:610F the selector clears A's hidden high byte, reads byte +$52 into X and jumps through `$6119,X`. There is no multiplication by two at this consumer: +$52 is a byte offset into the pointer table. The table's comments label 52 pointer rows $00-$33, so those comment labels and stored byte offsets must not be interchanged. No local index-range check is present. [Caller](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10019), [dispatch and table](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L14149).

Rows $00, $0A, $0C and $0D share `code_026181`; other rows have separate consumers, some of which return to this common path. The selector byte's complete ROM loader and all named-enemy assignments remain outside this trace.

## [21248] Inclusive spell choice and four-cell rows

With the caller's eight-bit accumulator, `code_026181` first calls `Random` and compares A with $04. Values $00-$03 choose action $08 and target token $02. Otherwise actor byte +$50 controls a second decision:

| +$50 and second returned byte | Common-path choice |
| --- | --- |
| +$50 equals zero | Ordinary attack path, without a second call |
| +$50 nonzero, returned byte below or equal to it | Spell path |
| +$50 nonzero, returned byte above it | Ordinary attack path |

Equality reaches the spell path through a separate `BEQ` before `BCS`; this is not a strict-less-than threshold. For example, threshold 1 accepts bytes 0 and 1 on that second comparison, while threshold zero bypasses the comparison entirely. These are accepted-byte counts, not measured independent or uniform probabilities. [Common decision instructions](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L14214).

The spell path sets action $04, calls `Random` again, masks with $03 and adds that cell number to four times byte +$54. The selected byte comes from `bank05L.binary_0548F5+10B` and becomes scratch +$43. Thus it selects a cell in a four-byte row; it does not deduplicate repeated spell IDs or check current AP locally. The [execution-time spell gate](action-use.md#21251) remains a separate consumer. [Row lookup](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L14229).

Ben Siron's preserved [Handbook, Know Your Enemy](https://www.scribd.com/document/294410776/GameFAQs-Breath-of-Fire-II-SNES-FAQ-by-BSiron) separately reports attempted enemy spells despite insufficient AP. The inspected common chooser is consistent with that limited report; it does not establish every behavior row's AP policy. Siron wrote the guide, James Greene maintained it, lizardon uploaded the preservation and Scribd hosts it. Neither the guide's exact input revision nor a regional/GBA equivalence is established.

## [21249] Target flags and queued work

After the spell lookup, `code_0242A1` supplies its metadata index. Byte +$0D in the spell record selects these routes:

| Mask $60 | Route used here |
| --- | --- |
| $00 | `code_02692E` |
| $40 | `code_0268DF` |
| $20 | Literal target token $80 |
| $60 | Literal target token $C0 |

These two helpers have distinct eligibility and fallback code, traced in the [target-selection reference](target-selection.md). This table identifies the dispatched route without assigning every target token a complete player-facing label. The ordinary attack path sets scratch +$42 to $02, clears +$43 and calls `code_0268DF`. The first-roll action-$08 path does not clear +$43 at that local entry. [Target routing and common tail](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L14245), [action-$08 entry](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L14542).

At $C2:61F3 the common tail reloads actor Y from battle work +$26, stores target/action/argument at actor +$6D/+$6E/+$6F, then appends actor byte +$74 to battle work +$72 indexed by the 16-bit word at +$70 and increments that index. A remains eight-bit while X remains 16-bit. This is queued command work, not immediate HP application. The tail has no local capacity guard; the caller's normal six-position pass does not prove a universal queue limit or safety for edited behavior data.

Complete row-to-enemy bindings, all special-row mutations, remaining target/detection semantics, queue consumption and regional/GBA comparisons remain open. The native port's [optional enemy fixes](index.md#21202) are separate from these original decisions.

[Combat index](index.md) | [Action outcomes](action-outcomes.md) | [Action use and AP](action-use.md) | [Spell records](spell-records.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
