# [11290] EXP Distribution and Level-Up Work

Selected USA SNES reward sites, as identified by rages4calm at source revision `492eeecab2f93acaf41d04cde1f533c31d5c522a`. Original-byte guards, the author's explanations and optional native replacements provide different evidence. No battle was run.

## [11291] Total, divisor and recipient boundary

rages4calm describes original reward entry CPU $83:D0C6 as counting living party members, including ordinary reserves, until the first block marked away by +$48 bit $40. The account identifies total EXP at $0FB0, division at $94:E902 rounded upward, and no payment for an absent member (+$00 zero) or a member barred by +$49 bit 7. These are the author's original-path annotations; the full counting and division bodies are not supplied by these hook guards. [Original-path explanation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_defx.c#L3).

The [guarded original sites](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank03.cfg#L804) establish narrower facts:

| CPU site | Guarded instructions or consequence |
| --- | --- |
| $83:D0EB | Load Y from $0FB0, then store Y to $0000 |
| $83:D105 | Load X with $1000 and Y from $0004 |
| $83:D113 | Read actor +$48, test bit $40 and branch to $83:D181 when set |
| $83:D124 | Select 16-bit A, transfer Y to A and store it at actor +$3E |

The seven-byte $D113 guard ends at $D11A; its signed branch displacement is +$67, giving $D181. This is a loop exit, not merely skipping one recipient. Some nearby short comments call this a reserve boundary, while the longer explanation distinguishes ordinary reserves from story-away members. Keep the actual bit test explicit rather than equating every reserve with that bit.

## [11292] Queueing a level-up is a separate step

The author identifies a battle-direct-page list at +$30, with $80 as its terminator, containing slot indices of members whose awarded EXP crosses a threshold. The original victory path $83:9957-$83:99A3 then retests after each level and stops at level 99. This explains how one reward can lead to several level-up messages without treating the list as one entry per level. The complete original list builder and threshold loop remain untraced here. [Source explanation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_defx.c#L5).

The [threshold-table reference](growth-and-drops.md#11221) separately covers three-byte entries and the next-level lookup. An EXP total, a threshold and a queued notification are different values.

## [11293] Native EXP options change the contract

The optional `WHOLE AMOUNT` mode forces the divisor byte to 1, expands the walk using the roster at $7E:5038, terminated by $FF, and bypasses the original +$48 bit-$40 exit. `DEFINITIVE POOL` retains the divided share but reads the highest pre-battle EXP and uses it as the award base. The native helper reads and writes EXP as three little-endian bytes at actor +$54 through +$56. Its end helper copies the resulting total, capped at 9,999,999, to occupied regular-character blocks, including members excluded from ordinary payment. These are native option effects, not an original all-members EXP pool. [Actual option helpers](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_defx.c#L94).

For either option, the end helper removes story-away entries from the native level-up list. Its comment links this to issue 43 and reports delayed level-ups after the member returns. That handling and its eight-entry loop bound belong to the host implementation. [End helper](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_defx.c#L144).

## [11294] Original player reference

和尚油/しゃけ's [攻略大作戦 battle guide](https://way78.com/sfc/1993/bof1/battle.html) reports equal shares for non-KO members, including reserves and Karn's fused participants. This supports the practical distinction between ordinary reserves and story absence. Its Japanese SFC context and unspecified revision do not independently prove the USA bit assignments, upward rounding or list mechanics.

## [11295] Remaining questions

The full original count/division routine, zero-recipient handling, all eligibility-bit producers, complete award overflow handling and GBA/regional counterparts remain open. Original AP-affordability consumers also remain unresolved; EXP hooks do not answer that question.

[Combat index](index.md) | [Growth and drops](growth-and-drops.md) | [Victory text scheduling](../engine/text-scheduling.md#10833) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
