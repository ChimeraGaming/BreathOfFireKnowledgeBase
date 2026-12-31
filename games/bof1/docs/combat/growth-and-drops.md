# [11220] Experience, Damage Width and Drops

USA SNES source notes from rages4calm's recompilation at 492eeecab2f93acaf41d04cde1f533c31d5c522a. These describe selected original readers and the port's optional changes. No formula here is transferred to the GBA releases.

Contents: [experience](#11221), [Nina](#11222), [damage overflow](#11223), [drops](#11224), [encounters](#11225), [older research](#11226), [spell reference](#11227).

## [11221] Experience is a three-byte threshold

The source's exp_entry reads a little-endian unsigned 24-bit value at headerless file offset:

    0x5C000 + character_index * 0x126 + entry_index * 3

Each row has 98 entries; entry 0 is the total EXP needed for level 2. Thus the threshold for reaching level L+1 uses entry L-1. The base maps to CPU $8B:C000 in this USA LoROM image. BofGameDataExpForNext accepts character indices 0 through 7 and levels 1 through 98; its zero return for level 99 or unsupported input is an accessor result, not an additional EXP table entry. [exp_entry and BofGameDataExpForNext](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gamedata.c).

Seven original load sites are identified: $83:998C, $83:D1E1, $83:D1EE, $83:D1FC, $83:D20A, $84:DEFA and $84:DF02. Four load the third byte separately. A two-byte table viewer would truncate high thresholds. The size check in build_row covers nine row-sized spans, but that guard does not establish nine supported playable-character curves.

The [EXP-distribution and level-up reference](reward-distribution.md) separately covers recipient-boundary guards and the author's original queue account. Threshold storage alone does not establish the payment population or notification order.

## [11222] Nina's original curve and the optional replacement

The source identifies Nina as row 2 and reports a 513,000 EXP jump from level 46 to 47. The port's smooth option replaces intermediate thresholds for levels 22 through 46, retaining the original values through level 21 and from level 47. It derives an average progression shape from six other characters and rounds the replacement thresholds to hundreds. The source explicitly calls this a design choice.

The option intercepts table loads; it does not rewrite a character's saved EXP. BofNinaExp declines the replacement when the separate Definitive level changes are enabled. These are compatibility rules for this port, not evidence that the original game interpolates Nina's curve. [build_row, BofNinaExp and option description](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gamedata.c).

## [11223] Why high attack can produce a weak hit

The original-code explanation identifies a 32-bit ATK times 100 product at direct-page $0004-$0007 after CPU $84:DCA2. At $84:DCBA the upper word is reused for target DEF; the division at $84:DE78 consequently consumes only the lower 16 bits.

    dividend = (ATK * 100) modulo 65536
    ATK 655: dividend 65500
    ATK 656: dividend 64

The last line follows integer arithmetic: 65,600 minus 65,536 is 64. It is not a measured battle result. The source explains a reachable case: normal recalculation caps ATK at 511, ATK-Up can add 50 once, and zombie conversion at $84:D4D5 doubles ATK without that cap. A pre-conversion ATK of 328 reaches 656.

The optional BofDamageDivide hook at $84:DCC0 saturates an overflowing product to 65,535 before division. It retains the original 16-bit dividend path; it is not an unrestricted 32-bit damage formula. Its multiplier can also differ when Definitive balance is enabled. [Original-code explanation and hook](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gamedata.c), [instruction guards](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg).

## [11224] The last defeated enemy supplies the drop roll

rages4calm identifies CPU $84:C1BC as the item-drop path: only the last enemy defeated gets this roll. The test accepts a random byte when it is at most the threshold selected through $81:F38F. On the source's byte-roll model, a threshold t therefore accepts t+1 of 256 values. Accessory flag $0FBC bit 7 halves the random byte before that comparison, so the ordinary expression does not directly describe the accessory case.

A second roll chooses the common or rare member of the reward pair, reported as 14/16 and 2/16. The port's drop multiplier changes the threshold at $84:C1E1 and leaves that second choice alone. Enemy chance class, the selected pair and the probability of obtaining one specific item are separate quantities. [Original behavior comments, BofAssistDropChance and BofDropRoll](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_assist.c), [comparison guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg).

These are the author's source findings. The underlying random generator's distribution and correlations were not independently measured. See [reward records](index.md#11202) for the table path.

## [11225] Encounter checks and scripted battles

The source identifies $8A:DE1C as a once-per-step random-encounter check called from $87:8437. It reports a roll after nine steps, with rate/64 probability per eligible step and a rate that rises every eight steps through the table at $81:FE7D. The rate is available at the two call sites $8A:DE99 and $8A:DEF8; $80:CA13 uses a bit table at $84:E000.

Story battles instead call $94:EC40 directly. Disabling the random-encounter check therefore does not disable those scripted calls. The source separately identifies a temporary no-battle counter at WRAM $1091. A complete expected-distance calculation still needs the actual rate-table values, initial state and random-generator behavior; rate/64 is not a constant encounter probability for an entire walk. [Encounter explanation and hooks](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_assist.c).

## [11226] Older research remains useful

Meeplelard's [RPG Duelling League compilation](https://www.rpgdl.com/forums/index.php?topic=1759.0) explicitly credits Elfboy's damage tests and Twil's later RAM/code observations. Elfboy reports five ordinary damage outcomes and unresolved rounding; later posts revise earlier guesses. These layers should not be merged into one exact algorithm. The thread identifies SNES statistics but does not supply a revision-identified test image.

Twil's linked [enemy-stat notes](https://twilkitri.fewiki.net/stuff/bof1enemystats.txt) preserve named fields alongside unknown byte labels. That historical interpretation is a comparison source, not a replacement for the pinned reader's [31-byte record layout](index.md#11201).

## [11227] Existing spell and status reference

Novalia Spirit's [Magic Guide](https://gamefaqs.gamespot.com/snes/563529-breath-of-fire/faqs/51630), version 1.0 dated January 31, 2008, covers the SNES game. Its introduction reports 25% success for Wisdom-dependent spells when target Wisdom is at least the caster's, and 37.5% otherwise. This is the author's reported rule; the relevant machine-code consumer remains untraced here.

The author also states that several element and status labels are descriptive names rather than known official terminology. Use the original guide for spell-specific exceptions. No full spell list is reproduced.

The [magic reference](magic.md#11234) adds the source-recorded original status thresholds and keeps the optional rebalance values separate. The complete Wisdom selector still needs tracing.

[Combat index](index.md) | [Maps and encounter groups](../maps/index.md) | [Save data](../save-data/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
