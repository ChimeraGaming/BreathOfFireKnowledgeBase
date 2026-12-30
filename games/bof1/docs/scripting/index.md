# [12000] Events and Scripting

Selected USA SNES event-entry evidence from rages4calm's recompilation at 492eeecab2f93acaf41d04cde1f533c31d5c522a. A field-script cursor, native handler address and message ID are different identifiers.

Contents: [flag operand](#12001), [flag families](#12002), [labels](#12003), [native entries](#12004), [limits](#12005).

## [12001] One established script operand

The source identifies CPU $85:9647 as a story-flag operation. The guarded original instructions transfer Y to X and load a byte from $90:0002,X. BofProgScriptFlag interprets Y as the event-script cursor in bank $90 and reads the flag operand at cursor +2. [Original instruction guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank05.cfg#L1160), [observer and operand read](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_progress.c#L414).

For a cursor whose operand lies in the bank's ROM window, the reader's headerless LoROM address is:

    file offset = 0x80000 + (cursor + 2 - 0x8000)

This is a byte operand. It does not establish the values or meanings of the two preceding bytes, a global opcode number, the command's total length or every later cursor update. The observer does not validate arbitrary malformed script pointers, and its conversion must not be generalized across a bank boundary.

The [event-flag store boundary at $80:CE25](../engine/index.md#10803) is a different address. Reaching an event operation and observing a later RAM bit change are related evidence, not the same measurement.

## [12002] Separate flag families

The progress source groups changed WRAM bytes as follows. Ends are exclusive; names such as X and F2 are the observer's labels.

| WRAM range | Family label | Established scope |
| --- | --- | --- |
| $7E:5400-$7E:5440 | C | Chest flags |
| $7E:5440-$7E:5480 | X | Unnamed group |
| $7E:5480-$7E:54C0 | E | Story/event observation group |
| $7E:54C0-$7E:54D0 | F2 | Unnamed group |
| $7E:54D0-$7E:54E0 | H | Hidden-item flags |
| $7E:54E0-$7E:5500 | B | Object flags |

Within one family, the observer computes flag number 8*(byte_address-family_base)+bit_number. A flag number without its family is ambiguous. These ranges are an observation scheme, not proof that every bit is used or that every flag can be set by the byte-operand operation above. [Family and DiffBits](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_progress.c#L108).

The source separately identifies temporary chapter bytes $0C84-$0C87 and excludes their changing title-screen values from the normal frame comparison. Do not merge them with persistent flags or infer save offsets from these RAM addresses. [Source scope](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_progress.c#L1).

## [12003] Existing labels need their original attribution

LabelsBuiltIn names E:$3F as Nina joining, E:$86 as Ox joining and E:$1D as adult Nina joining. These labels belong to the upstream research. The cited design-rando.md report is absent at its pinned path, so the source labels are not presented as independently reproduced setter traces. [Built-in labels](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_progress.c#L164).

Chest and hidden-item labels instead come from the current ROM lists, connecting a flag to an item and location. This is useful for identifying a consumer relationship, while still being separate from an exhaustive quest-state catalogue. [Location records](../items/index.md#11305).

## [12004] Party operations and messages are native entries

The same source identifies these different entry contracts:

| CPU entry | Recorded input | Scope |
| --- | --- | --- |
| $84:EB3A | Low byte of A | Party-operation dispatcher |
| $80:B4D0 | X | Field-message ID adjustment |
| $94:F2FC | Selected formation | Formation choice shared by random and scripted battles |

These are native CPU entry points, not automatically field-script opcode values. The party guard begins by preparing a word index from the low-byte operation; it does not provide a complete operation-name table. [Party and message observers](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_progress.c#L404), [party instruction guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L855), [formation observation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_progress.c#L333).

CallSite distinguishes two-byte JSR and three-byte JSL return frames when attributing a call. That method assumes the hook is reached with the expected return frame still on top of the stack. A coroutine, tail jump or different wrapper requires separate checking. [CallSite](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_progress.c#L347), [cooperative tasks](../engine/index.md#10801).

The [text-handler reference](../engine/text-scheduling.md) separately follows printing delay, selected text-control dispatch and victory-message synchronization. Its control bytes are not field-event opcode numbers.

## [12005] Remaining script questions

The bank-$90 command dispatch, complete cursor rules, conditions, branches, movement operands, object references and all operation meanings remain open. The port's diagnostic hooks and optional changes are existing implementations; reading them is not a runtime validation or a reconstructed event engine.

No GBA opcode, pointer or flag mapping is inferred. Dialogue transcripts describe displayed story text; they do not supply a machine-language event format.

[Engine dispatch](../engine/index.md) | [Map and item relationships](../items/index.md) | [Save data](../save-data/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
