# [21217] Enemy Target Selection

Selected original USA SNES instructions in rages4calm's disassembly at `4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe`. These helpers extend the [common enemy-action trace](enemy-actions.md#21249); they do not cover every special enemy selector or later effect target. CPU addresses are not file offsets. No battle was run.

The pointer table at `$C1:8BA3` maps even target tokens `$02/$04/$06/$08` to party work records `$1000/$10A0/$1140/$11E0`. Tokens `$0A` through `$14` map to six enemy records at `$1400` plus `$80` per position. Token zero maps to zero; it is not the first party member. [Pointer table][pointers].

Before an ordinary party-target roll, `code_0268DF` calls `code_026996`. That helper reads actor +$68 through the actor pointer at battle-work +$26, uses it to index `binary_018FEE+$0C`, then requires `(Random() & 15)` to be strictly below the selected byte. Equality fails. It then scans party tokens 8, 6, 4 and 2 for character byte +$46 equal to 3, requiring a nonzero first record byte, +$45 bit 7 clear and +$86 bit 0 set. A successful check returns that token in Y with carry set, bypassing the ordinary roll. [Override check][override].

The producer `code_024334` sets +$86 bit 0. A separate producer, `code_02434E`, sets bit 1, calls `code_02488B` to [rebuild live statistics](stat-modifiers.md) and then sets battle-work +$42 to $02. Keep these bits separate from the persistent status byte. Their complete command bindings and reset lifetime are not established just by these stores. [Bit producers][producers].

KWhazit's [battle-command reference][kwhazit] describes Lin Pu's Bait/Dare as drawing enemy attacks and Sten's Play Dead/Rip as redirecting fooled attacks toward the back. The Japanese [RRPG skill page][rrpg] gives corresponding player descriptions for さそう and しにまね. These references supply names and context; they do not independently identify every USA field, threshold or instruction. Their command descriptions remain separate from rages4calm's source trace.

## [21218] The fallback walks backward instead of rerolling

When the override does not succeed, `code_0268DF` passes row `($22 >> 1) + 1` to `code_0243F1`. That helper selects a byte from a sixteen-cell table row. The byte becomes Y and indexes the target-pointer table. This establishes table-driven selection, not equal chances for all party members. [Party selector][party], [row helper][rows].

The selected record is rejected if byte +$45 has bit 7 set. With +$86 bit 1 clear, it is accepted immediately. Otherwise `code_0269DD` is called and a zero result accepts it; a nonzero result enters fallback.

Fallback starts at token `$22`, not at the rejected token. It visits descending even tokens and applies these local tests:

| Record state | Local result |
| --- | --- |
| +$45 bit 7 set | Continue backward |
| +$86 bit 1 clear | Accept |
| +$86 bit 1 set and work byte $23 equals 2 | Accept without calling `code_0269DD` |
| Otherwise | Accept only if `code_0269DD` returns zero |

For example, if the initial token 2 is rejected and token 8 passes fallback, token 8 is returned. There is no second random member draw. The local fallback loop has no lower-bound or occupied-record check; valid battle state and the outcome gates must be considered before interpreting an impossible all-invalid input.

The complete Play Dead check remains unresolved. In `code_0269DD`, four shifts of +$68 do not change X before the first table load, which still uses the incoming X. A later load replaces X from work +$28 and indexes another row through that record's +$68. These instructions do not justify replacing this helper with a simple Wisdom comparison from a player summary. The input conventions, intended table access and final sampler still need a complete trace. [Detection helper][detection].

## [21219] Enemy-side selection uses a different fallback

`code_02692E`, called by one of the [spell metadata routes](enemy-actions.md#21249), selects a row through `($24 >> 1) + $10`. Its sampled target token is accepted when the pointed record's first byte is nonzero. If it is zero, the helper starts at token `$0A` and walks forward by two until it finds a nonzero record. [Enemy-side selector][enemy].

This helper does not locally repeat the party selector's +$45 or +$86 tests, nor check enemy +$55. Its fallback is the first occupied enemy position, rather than another sample or the party selector's reverse scan. The loop has no local upper-bound check, so it does not establish safe behavior for edited data with no valid record.

Full row weights, actor-field producers, command bindings, group-target tokens, special enemy overrides, detection arithmetic, later retargeting and regional/GBA counterparts remain open. The [native port's optional enemy fixes](index.md#21202) must not be inserted into these original paths. The Japanese FAQ at つかC's site was a fresh alternative lead, but its body was inaccessible during this check; no indexed formula from it is promoted here.

[Combat index](index.md) | [Common enemy decisions](enemy-actions.md) | [Spell records](spell-records.md) | [Action outcomes](action-outcomes.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)

[pointers]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L41
[override]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L15513
[producers]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L9789
[party]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L15392
[rows]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L9925
[detection]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L15557
[enemy]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L15444
[kwhazit]: https://kwhazit.ucoz.net/trans/BoF2/skills.html
[rrpg]: https://rrpg.jp/breath_of_fire_2/skill.html
