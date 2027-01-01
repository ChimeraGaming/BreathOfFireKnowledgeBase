# [21206] Actor Status Progression

USA SNES instructions in rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe. This follows one status-pass dispatcher, selected flag producers and recovery callbacks. It does not assign a player-facing name to every raw flag or establish all status durations.

<!-- illustration:bof2-erio-15-04-japanese -->
![リンプー (Katt) sleeps in the fight with 大ミミズ (J-Worm) under スイマー城 (SimaFort), and a small z replaces her level. ニーナ (Nina) is down with 0 HP.](https://eriomura.sakura.ne.jp/images/games/burefai2/15/bure347.jpg)

*リンプー (Katt) sleeps in the fight with 大ミミズ (J-Worm) under スイマー城 (SimaFort), and a small z replaces her level. ニーナ (Nina) is down with 0 HP.*

Japanese version on Nintendo Switch Online. Capcom (game imagery); eriomura.com (ニンテンドースイッチオンライン　ブレスオブファイア2　第15話). [Source](https://eriomura.com/blog/6712).
<!-- /illustration:bof2-erio-15-04-japanese -->

<!-- illustration:bof2-rpgfan-skull-status -->
![Two one-eyed enemies face GDN, Bow, Sten and Spar. A skull replaces the level number beside GDN, who has 0 AP.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-II-ss-019.gif)

*Two one-eyed enemies face GDN, Bow, Sten and Spar. A skull replaces the level number beside GDN, who has 0 AP.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-ii-screenshots/).
<!-- /illustration:bof2-rpgfan-skull-status -->

## [21207] Party and enemy callbacks have different recovery work

code_020D3D dispatches through battle work byte $01. Its first entry increments byte $19 with saturation at $FF and clears battle work $70-$7F. Four successive entries select party positions $1000,$10A0,$1140,$11E0 and enter code_02531A. That callback advances the dispatcher byte by two, including for empty positions. The fifth entry visits enemy positions $1400 through $1680 with $80 spacing through code_0253D2, then checks outcome state. These are this pass's bounds, not a universal actor-pool definition. [Dispatcher and callers][dispatch].

For an occupied position, the selected callbacks perform these masked Random tests:

| Callback | First recovery test | Second recovery test |
| --- | --- | --- |
| Party code_02531A | Clear +$6C bit $20 if `(Random & $0F) < 5` | None in this fragment |
| Enemy code_0253D2 | Clear +$55 bit $80 under the same test | A new call clears +$6C bit $20 under that test |

Each test accepts masked values 0 through 4. A 5/16 probability requires equiprobable masked outputs; independence and the actual Random stream were not measured. The occupied-position paths make these calls even when the relevant bits are already clear. Neither local recovery test reads Wisdom. That local observation is not a complete binding of flags to named Sleep/Hush commands or proof about other callers. [Party recovery][party], [enemy recovery][enemy].

The callbacks also clear different transient flags. The enemy path clears +$67 bit $80 and +$6C mask $93; the party path clears +$6C mask $92 and performs additional work described in the [stat-modifier reference](stat-modifiers.md#21238). Both can clear +$6C bit $40 when +$78 bit $02 was set. They must not be represented as one identical clear-all-status helper.

## [21208] A pending status uses two subsequent visits

The currently unnamed fragment beginning at CPU $C2:5C70 selects target work $28, rejects empty records and +$45 bit $80, and calls the physical calculation before its shared application tail at loc_025C83. The tail continues only when code_025CB7 returns with the zero flag clear, then rejects target accessory bytes $49,$4B,$4E through code_024762. That helper compares bytes at +$5E/+$60, not complete equipment words. [Producer fragment][producer], [comparison helper][equipment].

The tail also rejects an existing +$45 mask $60. On acceptance it stores `(old_status | $20) & $3F` at +$45 and byte 2 at +$8B. During code_02531A, a set +$45 bit $20 decrements +$8B; zero after that decrement enters the conversion. Starting from the producer's 2, the first subsequent visit leaves 1 and the second reaches zero. An edited initial zero instead wraps to $FF on its first eight-bit decrement. This is a callback count, not a real-time delay or an unconditional two-turn promise. [Initialization][producer], [countdown][convert].

Conversion calls loc_024A2A first, then retains low mask $07 in +$45 and sets $40, clears +$6C bit $08, and decrements battle byte $23 twice. If that byte reaches zero it sets outcome $F1 bit $40. This fragment does not write target HP. The outcome bit's whole-game meaning requires its readers, rather than interpreting it as an HP store or a complete defeat transition. [Conversion and outcome writer][convert], [outcome dispatch](action-outcomes.md#21215).

## [21209] Original reports and remaining boundaries

Ben Siron's [Handbook][handbook], maintained by James Greene and preserved by lizardon on Scribd, describes Rotting lasting a full round before Zombie and marks some natural status-recovery explanations as uncertain. Dhyerwolf's [original RPGDL notes][rpgdl] instead distinguish Idle as Paralysis from party Sleep and explicitly discuss differing animation/behavior. These are separately credited terminology and player reports, not a machine-level mapping of every flag above.

Complete command-to-producer assignments, all status-pass entry conditions, action interruption, repeated application, natural-recovery flag names and field/regional/GBA counterparts remain open. The selected countdown and recovery paths narrow those questions without proving all status rules. No game image, save, patch, native port or battle was run.

[Combat index](index.md) | [Modifier bits](stat-modifiers.md) | [Recovery and revival](recovery.md) | [Action outcomes](action-outcomes.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)

[dispatch]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1964
[party]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12050
[enemy]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12160
[producer]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L13505
[equipment]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L10457
[convert]: https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L12121
[handbook]: https://www.scribd.com/document/294410776/GameFAQs-Breath-of-Fire-II-SNES-FAQ-by-BSiron
[rpgdl]: https://www.rpgdl.com/forums/index.php?topic=6466.0
