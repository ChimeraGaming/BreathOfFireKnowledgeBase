# [21260] Spell Metadata and Use Gates

Selected USA SNES spell consumers from rages4calm's disassembly at 4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe, compared with KWhazit's original spell research. This chapter concerns metadata and menu decisions, not a complete damage formula.

Contents: [description field](#21261), [target choice](#21262), [use checks](#21263), [cost display](#21264), [source differences](#21265), [limits](#21266).

## [21261] A description word contains more than a pointer

The [catalogue](../file-formats/index.md#20701) places 84 sixteen-byte spell rows at file 0x584F0. code_0242A1 masks the spell index to one byte and multiplies it by sixteen; this does not itself reject indices above the catalogue's known rows. [Index helper](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L9690).

code_03ACBB reads the word at row +$0A, masks it with $0FFF and passes the result to the message path. The battle menu uses the same mask. The complete stored word must therefore not be treated as an unrestricted address: the selected consumers use only twelve bits as the description/message reference. [Description reader](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L6493), [battle description](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L8156).

A separate battle consumer reads byte +$0B's high bit and sets work flag $2D bit 4. That confirms that the upper byte participates in another control path. The exact visual result of that work flag is not established here. [code_020A7F](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L1612).

## [21262] Multiple targets bypass the single-target selection path

code_0237C2 reads byte +$0D. Bit $20 chooses the multiple-target path; bit $40 distinguishes the target side in both the multiple and single paths.

On the multiple path, it writes target selector $80 or $C0 into the selected work record and stores the chosen spell/action fields directly. Otherwise it enters a target-selection state. This demonstrates different control flow, rather than merely different text in the menu. It does not establish every enemy skill's target override. [Original target setup](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L8207).

## [21263] Word loads can test flags in the following byte

code_023909 loads a 16-bit word starting at row +$0D. Its sign test therefore examines **byte +$0E bit 7**, not byte +$0D bit 7. When that flag is set, it compares selected work byte +$6A with the requirement at spell row +$0F.

The same word's $2000 test examines byte +$0E bit 5 and requires nonzero current AP on that branch. The routine then compares current AP with the stored 16-bit cost at +8 and checks byte +$0D bit $10 for battle use. It returns $20 on the accepted branch and $2C on rejection. [Battle use check](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L8389).

The field-side code_03B758 similarly tests the requirement and cost, but checks byte +$0D bit $08 for field use. These are menu eligibility/display paths; no complete execution-cost or status-interruption model is inferred. [Field use check](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L7638).

KWhazit identifies the requirement as Mood and discusses targeting exceptions in the [spell research](https://kwhazit.ucoz.net/trans/BoF2/magic.html). That attribution remains separate from the instruction widths above.

## [21264] Displayed cost can use current AP

The battle menu initially copies the stored cost at row +8. If byte +$0E bit $20 is set, it replaces the displayed value with the selected work record's current AP at +$4C. The field menu performs a corresponding substitution using its live AP fields. [Battle display](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank02L.asm#L8156), [field display](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/extracted/rom_banks/bank03H.asm#L3770).

A displayed current-AP value does not prove that the table's stored cost changed, nor does this path establish the damage or actual AP drain of every dragon transformation. The [separate dragon effect consumer](magic-damage.md#21286) now establishes AP clearing and selected integer arithmetic for its own entries.

## [21265] Keep source coordinates and interpretations explicit

KWhazit's page lists English magic data at 0x586F0 and Japanese data at 0x584F0. The former is 0x200 above this disassembly's headerless USA base. The page does not identify the compared English file's prefix or revision here, so this numerical difference must not be silently normalized or transferred between regions. [Original technical section](https://kwhazit.ucoz.net/trans/BoF2/magic.html).

The page also offers spell-specific exceptions and expressly credits Ben Siron's handbook for much of its technical background. It is useful complementary research, not a substitute for identifying the exact image and consumer.

## [21266] Remaining spell questions

The [action-use reference](action-use.md) now traces ordinary AP deduction, its $FFFF maximum-AP branch and execution-time replacement IDs. Full effect dispatch, targeting overrides, Mood updates, casting interruption and critical formulas still need separate traces. Selected [magic-damage stages](magic-damage.md) have original consumers, including a separately scoped dragon AP path. The [recovery entries](recovery.md) add healing/revival state and AP-result arithmetic without assigning every effect to a spell ID. A flag used by a menu does not guarantee that every later execution path follows it. No original spell, battle or modified image was run here.

[Combat index](index.md) | [Native event flags](../scripting/native-events.md) | [Table fields](../file-formats/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
