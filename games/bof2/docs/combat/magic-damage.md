# [21280] Magic Damage and Dragon AP

Selected original USA SNES instructions in rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe. The spell [metadata and use gates](spell-records.md) are separate from these effect calculations. Addresses below are CPU addresses, not ROM file offsets; the source's bank-02 labels correspond to the $C2 bank in this image.

Contents: [targets](#21281), [Wisdom](#21282), [later steps](#21283), [equipment](#21284), [enemy traits](#21285), [dragon arithmetic](#21286), [dragon entries](#21287), [other research](#21288), [limits](#21289).

## [21281] Ordinary magic rolls once per processed target

code_024C0B receives base power in A and uses work word $28 as target selector. A nonnegative selector reaches the single-target calculation. Negative $8000 scans enemy work blocks $1400 through $1680 at $80-byte intervals; other negative selectors scan party blocks $1000 through $11E0 at $A0-byte intervals. Enemy entries require a nonzero first byte. Party entries additionally require the word at +$44 to have its sign bit clear.

Each accepted target calls loc_024C61 separately, which adds `Random() & 7` to base power before selecting a target coefficient. Thus this path does not make one shared damage roll for the whole group. These four/six scanned positions are the bounds of this particular loop, not a definition of persistent save-record sizes or every battle's storage. [Dispatcher and calculation](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11155).

## [21282] Party Wisdom and enemy classes use different coefficients

loc_024C61 reads target byte +$68. For party work below $1400, its strict comparisons produce these ranges:

| Party Wisdom | Integer coefficient k | Applied fraction |
| --- | --- | --- |
| 0-14 | 317 | 317/256 |
| 15-30 | 296 | 296/256 |
| 31-46 | 276 | 276/256 |
| 47-78 | 266 | 266/256 |
| 79-110 | 245 | 245/256 |
| 111-158 | 235 | 235/256 |
| 159-206 | 215 | 215/256 |
| 207-255 | 194 | 194/256 |

The first breakpoint is **15**, not 16. For enemies, +$68 instead indexes a coefficient table after multiplication by two. Classes 0-7 select k = 296, 286, 276, 266, 258, 245, 235 and 225. The inspected routine contains no local class-range check. [Comparisons and enemy lookup](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11208), [data_018FBD, enemy coefficients beginning eight bytes later](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L143).

For ordinary values without intermediate overflow, the first result is:

    d = min(999, floor((base_power + (Random() & 7)) * k / 256))

code_005D0D multiplies two unsigned words into four bytes; loading the word at $0005 selects product bits 8-23. This explains the integer division by 256, rather than decimal rounding of a percentage. [Multiply helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10606).

The native port's optional Bof2DeWisdom deliberately sends enemies through the party branch. Its source explains the resulting lowest-Wisdom behavior. That replacement must remain separate from the original class table above. [Original/replacement distinction](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/src/bof2_definitive.c#L4).

The [stat rebuild](stat-modifiers.md#21231) identifies source fields for +$68. Its [enemy class-increase branch](stat-modifiers.md#21235) reads actor+$07 when an incoming class 7 increments to eight; the optional literal-seven correction is separate.

## [21283] A capped intermediate is not the final HP change

After the first cap, the ordinary path calls these consumers in order:

| Consumer | Selected behavior |
| --- | --- |
| loc_024D21 | If caster word +$6B bit 15 is set, add floor(d/2); cap at 999 |
| code_024D7B | Target +$6C bits choose further scaling paths |
| code_024DCB | Element/trait or party-equipment adjustment |
| loc_024F74 | Further action/gear exceptions before storing target +$72 |

The BIT instruction reads sixteen bits here: word +$6B bit 15 is **byte +$6C bit 7**. The bit's complete gameplay identity is not assigned here. The later routines can change the intermediate again, including setting it to zero. A 999 cap at one stage therefore does not prove a universal final-damage cap. Work field +$72 is an effect result at this point, not a traced HP subtraction. [Call order and caster-bit step](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11264), [later consumers](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11363).

## [21284] Three equipment fields can contribute resistance

For party targets, code_024E8C tests the low four bits of work byte $4A against item-row +$0C. It examines equipment IDs at target +$58, +$5A and +$5C. Each matching piece advances the coefficient index by two bytes:

| Matching pieces | Retained damage fraction | Reduction |
| --- | --- | --- |
| 0 | 256/256 | 0 |
| 1 | 208/256 | 3/16 |
| 2 | 176/256 | 5/16 |
| 3 | 144/256 | 7/16 |

The caller multiplies, truncates, then enforces minimum 1 and maximum 999. It does not count accessory fields in this loop. Multiple matching bits on one piece still contribute only one match. This is the behavior of this element handler, not a claim that accessories have no other magic effects. [Equipment tests](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11524), [scaling](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11405), [coefficient table](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank01H.asm#L143).

## [21285] Enemy trait tests have a defined priority

The enemy branch of code_024DCB uses target byte +$5D and work byte $4A. The first matching work bit wins, in ascending order below. The masks deliberately retain their source values without assigning untraced element names.

| Work $4A condition | Enemy +$5D test, in order |
| --- | --- |
| Exactly zero | Mask $01 halves; otherwise unchanged |
| First set bit $01 | Mask $21 doubles; otherwise unchanged |
| First set bit $02 | Mask $07 halves; else mask $28 doubles |
| First set bit $04 | Mask $01 halves; else mask $04 doubles |
| First set bit $08 | Mask $09 halves; else mask $02 doubles |
| First set bit $10 | Mask $01 halves; else mask $10 doubles |
| First set bit $20 | Unchanged |
| First set bit $40 | Mask $01 halves; else mask $10 gives zero |

Unmatched cases return the input. Halving truncates and forces a minimum of 1. Doubling uses a 16-bit shift and does not apply a 999 cap within that branch. The table describes this consumer, including mixed-mask priority, rather than a complete enemy taxonomy. [Original branch](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11427).

## [21286] Dragon power uses a truncated AP ratio twice

[KWhazit](https://kwhazit.ucoz.net/trans/BoF2/magic.html) describes dragon power using the remaining-AP fraction squared and labels the accompanying damage chart as estimated. The instruction sequence below preserves the integer truncation that such a continuous estimate omits.

<!-- illustration:bof2-rpgfan-dragon-battle -->
![A blue dragon faces a Bugbear and a Harpy, whose names and health bars appear below.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-II-ss-015.gif)

*A blue dragon faces a Bugbear and a Harpy, whose names and health bars appear below.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-ii-screenshots/).
<!-- /illustration:bof2-rpgfan-dragon-battle -->

<!-- illustration:bof2-gesato-ray-dragon -->
![レイ (Ray) fights as a dragon against ニカノル, ランド (Rand), ニーナ (Nina) and ディース (Bleu). ニカノル is the name given to the hero here.](https://www.gesato.com/sfc/bof2/image/rei1-1.PNG)

*レイ (Ray) fights as a dragon against ニカノル, ランド (Rand), ニーナ (Nina) and ディース (Bleu). ニカノル is the name given to the hero here.*

Japanese Super Famicom version. Capcom (game imagery); ゲームの里 (ブレスオブファイア2 使命の子 裏技・小ネタ). [Source](https://www.gesato.com/sfc/bof2/koneta.html).
<!-- /illustration:bof2-gesato-ray-dragon -->

<!-- illustration:bof2-gamespark-kaiser-dragon -->
![Ryu, changed into カイザードラゴン (Kaiser Dragon), fights イフリート (Ifrit).](https://www.gamespark.jp/imgs/zoom/78144.jpg)

*Ryu, changed into カイザードラゴン (Kaiser Dragon), fights イフリート (Ifrit).*

Japanese Super Famicom version, pictured in a 2014 article. Capcom (game imagery); 河合 律子 (article writer); Game\*Spark (publication and host). Photographer or capturer not separately named. [Source](https://www.gamespark.jp/article/2014/10/09/52161.html).
<!-- /illustration:bof2-gamespark-kaiser-dragon -->

<!-- illustration:bof2-legends-ifeleet -->
![A red dragon fights the enemy that the English version spells Ifeleet. It is イフリート in Japanese.](https://legendsoflocalization.com/media/reviews/bof2/naming/naming%20%2813%29.png)

*A red dragon fights the enemy that the English version spells Ifeleet. It is イフリート in Japanese.*

English Super NES version. Capcom (game imagery); Legends of Localization (Breath of Fire II (Super NES) Localization Review). [Source](https://legendsoflocalization.com/articles/bof2-localization-review/).
<!-- /illustration:bof2-legends-ifeleet -->

loc_024FDC reads caster current AP at +$4C, then immediately clears that word. Maximum AP comes from +$4E. Both inputs are halved with a right shift before the ratio calculation. For the domain `0 <= current_AP <= maximum_AP <= 511`, with `maximum_AP >= 2`, the selected arithmetic is:

    q = floor(256 * floor(current_AP / 2) / floor(maximum_AP / 2))
    s = max(1, floor(q * q / 256))
    raw = floor(base_power * s / 256)

This describes integer operations before the subsequent element handler. It is not the continuous expression `base_power * (current_AP / maximum_AP)^2`. For example, with base power 256 and maximum AP 127, current AP 126 gives raw 256, 125 gives 246, and 63 gives 61. Those are arithmetic examples, not observed battle results. [AP consumer](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11706).

The domain matters: code_005D8F divides a 16-bit numerator by only the **low byte** of the supplied divisor. The AP routine uses XBA to swap bytes after halving current AP. The formula above assumes those values fit the intended byte operations. Zero divisors, altered AP beyond that domain and other malformed states are not described by a generic full-width ratio. [Division helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank00L.asm#L10669).

## [21287] Dragon entries differ from ordinary magic

The three entries beginning at CPU $C2:6028, $C2:602E and $C2:6034 load base powers 256, 512 and 999 before jumping to loc_024FDC. The following entry at $C2:603A instead writes 999 directly to $1472. It must not be folded into the same AP-scaling rule. Individual spell/form IDs for these entries remain a separate dispatch question. [Entry instructions](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L14032).

loc_024FDC calls code_024DCB once, then stores the result either to one selected target or to occupied enemy work blocks in the same six-position range. It does not call the ordinary target-Wisdom and random-addition path described above. The relationship between the group selector and that single element call still needs caller tracing; this is not evidence of a fresh resistance calculation for every enemy. [Calculation and result loop](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L11706).

## [21288] Existing command and spell research

[KWhazit's battle-command reference](https://kwhazit.ucoz.net/trans/BoF2/skills.html) compares Japanese and English names and discusses ordinary and shaman-induced commands. It explicitly leaves some checks and Jab's penalty uncertain. Those reports are useful player guidance but do not supply a verified global action table. The [site credits Ben Siron's Handbook](https://kwhazit.ucoz.net/trans/BoF2/index.html) for much of its technical background. The original Handbook route and another mirror retry did not return readable bodies during this check.

<!-- illustration:bof2-rpgfan-sten-rip -->
![With Sten selected, the second battle command is Rip.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-II-ss-05.gif)

*With Sten selected, the second battle command is Rip.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-ii-screenshots/).
<!-- /illustration:bof2-rpgfan-sten-rip -->

<!-- illustration:bof2-gesato-sten-shinimane -->
![With ステン (Sten) selected, the second battle command is しにまね, called Rip in the English version. He faces トゥルボー on the bridge at ハイランド城 (Highfort).](https://www.gesato.com/sfc/bof2/image/thurubo-1.PNG)

*With ステン (Sten) selected, the second battle command is しにまね, called Rip in the English version. He faces トゥルボー on the bridge at ハイランド城 (Highfort).*

Japanese Super Famicom version. Capcom (game imagery); ゲームの里 (ブレスオブファイア2 使命の子 裏技・小ネタ). [Source](https://www.gesato.com/sfc/bof2/koneta.html).
<!-- /illustration:bof2-gesato-sten-shinimane -->

KWhazit's [magic page](https://kwhazit.ucoz.net/trans/BoF2/magic.html) separately reports resistance and spell exceptions. Its source-coordinate convention remains the [documented unresolved difference](spell-records.md#21265); no regional formula equality is assumed.

## [21289] Remaining effect questions

Full action dispatch, per-enemy decisions, state-bit producers, ordinary AP deductions, complete HP/death application, dragon group-element callers, special-case effects and SNES/GBA comparisons remain open. The [recovery reference](recovery.md) now identifies selected original HP subtraction sites and traces healing, revival and absorption consumers. These notes summarize existing source and research. No original battle, ROM, save or modified game was run.

[Physical damage consumers](physical-damage.md) | [Combat index](index.md) | [Spell metadata](spell-records.md) | [Items](../items/index.md) | [Shaman arithmetic](shaman-union.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
