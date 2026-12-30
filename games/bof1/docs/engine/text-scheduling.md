# [10830] Text Printing and Battle Synchronization

USA SNES target in rages4calm's source at 492eeecab2f93acaf41d04cde1f533c31d5c522a. Original instruction guards, the author's original-code annotations and optional accelerated printing have different scopes. No dialogue bank or game image was retrieved.

## [10831] Printing delay is handler state

rages4calm identifies $80:B9FF as a once-per-frame text handler, drawing a character into the tilemap buffers at WRAM $7E:2000/$7E:2040. The source describes delay values read through $81:8E91 plus twice the Message Speed index: 4,3,0,1. With delay zero, the original still advances one character per frame. This is the author's original-handler account, not a new timing measurement or proof that four choices are exposed in every menu. [Handler annotation][text].

At $80:BA99 the guarded bytes decode as follows in the eight-bit accumulator path:

| Original operation | Effect |
| --- | --- |
| Load direct-page +$0C | Obtain character delay |
| Branch if zero to $80:BAA3 | Skip delay-state setup |
| Store to +$01 | Store the wait value |
| Load 4 and store to +$00 | Select state 4 |

These local state bytes are not a global elapsed-time counter. The raw wait value alone does not establish the exact interval between every pair of visible glyphs, especially across control codes. [Original guard][guard].

## [10832] Glyphs and control bytes use different entries

The configuration identifies bytes below $0E as control dispatch, with X equal to twice the code at $80:BA48. The guarded instruction is `JMP ($BA4B,X)`. Its annotations label $01 as end, $02 as new line and $04 as page wait. These are selected text controls, not field-event opcode numbers or a complete command table. [Dispatch guard and labels][controls].

The separate glyph entry at $80:BA6E receives the glyph code in A, including characters reached through dictionary words and names. Its guarded start shifts A left twice and transfers it to X before loading direct-page +$09. This identifies an entry/index relationship without supplying a complete font, dictionary format or encoding table.

## [10833] Victory text waits for a pointer byte

The source identifies battle routine $83:98F1-$83:9954, using direct page $0F00, as waiting until the text pointer's low byte $0F42 equals byte $0F0D. Only then does it append the next victory-text portion, such as stat gains or a learned-spell announcement. The comparison is between bytes, not full pointer equality. [Original-path explanation][watch].

rages4calm reports that an earlier accelerated-printing test skipped the watched value and left battle progression waiting. That is an upstream port test report. It does not prove that the original game's own speed hangs or that every message uses this handshake.

## [10834] Faster printing preserves a separate boundary

BofTextGlyph returns zero in Original mode after its separate text-pack callback, retaining the original speed continuation. Its optional Fast/Instant modes can return to the next-byte entry $80:BA02, or stop at the handler return $80:BAA3. The watch predicate additionally requires CPU D=$0F40 and $0088 bit 7 before comparing $0F42/$0F0D. [Hook and predicate][watch].

The optional per-frame cap of 2048 hook visits is a host runaway guard. It is not an original message-length limit. Page waits, message ends and the victory handshake are distinct stopping conditions; calling a mode Instant does not mean it bypasses all of them.

## [10835] Platform and format limits

The separate Japanese [攻略大作戦 GBA controls page][gba-guide] describes three message-speed choices and dimmed field abilities when unusable or short of AP. Those are player-menu descriptions, not evidence that GBA shares these SNES addresses, delay entries or affordability instructions. Original SNES AP affordability remains [unresolved](../combat/effect-gates.md#11265).

Complete delay initialization, all control handlers, dictionary cursor rules, pointer wrapping and regional/GBA comparisons remain open. The source guards state expected original bytes; they were not checked against a supplied game image. No text engine, port or gameplay timing test was run.

[Cooperative tasks](index.md#10801) | [Event and message entry contracts](../scripting/index.md#12004) | [GBA text table](../file-formats/index.md#10702) | [Research evidence](../research/index.md) | [Master index](../master-index.md)

[text]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_text.c#L1
[guard]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank80.cfg#L20
[controls]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank80.cfg#L27
[watch]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_text.c#L64
[gba-guide]: https://way78.com/gba/2001/bof1/start.html
