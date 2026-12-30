# [11250] Status Writes and Casting Costs

USA SNES evidence from rages4calm's source at `492eeecab2f93acaf41d04cde1f533c31d5c522a`. Original instruction guards are distinguished from the author's original-code annotations and the port's optional Definitive rules. No battle or field action was run.

Contents: [status writes](#11251), [death protection](#11252), [AP subtraction](#11253), [field menu](#11254), [special commands](#11255), [item handlers](#11256), [limits](#11257).

## [11251] Sleep and silence have different byte writes

At CPU `$84:D040`, the guarded eight-bit instructions mask incoming A with `$3F`, set `$40`, and write the resulting byte to target `Y+$74`. At `$84:D06E`, the guarded instructions instead set `$80` in incoming A and write to the same field. rages4calm identifies these as the sleep and silence stores. The first operation replaces both upper bits of its input; it is not simply an OR with `$40`. [Original guards](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L946), [handler explanation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L526).

The source separately identifies member `+$49` bit 6 as the original zombie flag. That is a different field from these battle stores. Its discussion of the external Definitive hack describes reusing that zombie flag for Kaiser; the native port instead adds a separate marker and conditionally bypasses the two stores. Those Kaiser changes do not establish original immunity or a shared status-bit layout. [Original flag and separate changes](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L47).

## [11252] One instant-death gate reads a shield byte

The guard at `$84:D574` reads the byte at target `Y+$6A`, compares it with `$84`, and branches to `$84:D5A9` on equality. The source identifies this as the original Star shield protection. This is a byte comparison, not a demonstrated full equipment-word validation. [Guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L937), [original protection and replacement](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L581).

The optional replacement also tests two accessory slots for Diamond bracelet or Ivory charm. Those extra tests belong to its altered rule. The selected original guard does not establish all death immunities, the later random test or every effect that can cause defeat.

## [11253] A guarded AP subtraction is a 16-bit store

At `$84:D79B`, the original guard specifies a carry-set subtraction of the word at absolute `$0000` from A, followed by a store to direct-page `+$52`. The source identifies A as the caster's AP, the word as cost and CPU D as the caster's work-block base. The arithmetic at this boundary is therefore:

    stored word = (incoming AP - cost word) modulo 65536

This describes the guarded subtraction and store, not the preceding affordability checks. In particular, the guard contains no saturating-to-zero branch. [Guard and width](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L941), [BofDeApSpend entry contract](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L761).

BofDeApSpend changes the outcome when AP does not exceed cost, including a separate Ryu reversion action. Its added zeroing and reversion must not be inserted into the original subtraction model. The [earlier AP notes](attack-effects.md#11244) concern cost readers and weapon recovery, which are different consumers.

## [11254] Field-menu routing also depends on list position

For the ordinary field-magic path excluding Bo, Ox and Deis, rages4calm identifies `$87:CB2B` as receiving the spell-list index after a shift. Index `$08` routes to Warp at `$87:C9D2`; index `$14` routes to Nina's whole-party CuraX path at `$87:CB56`; the other path chooses a member at `$87:CB3C`. The guard at `$87:CB31` corroborates comparisons with `$14` and `$08`. These are numeric indices in this caller's convention, not spell IDs. [Original menu explanation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L594), [guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank07.cfg#L558).

Deis's separate path at `$87:C9C2` maps index `$08` to Warp and `$00` to Exit at `$87:C9FD`; the remaining path does nothing according to the source annotation. Its guard at `$87:C9C8` compares those two values. Reordering a list can therefore affect both this menu route and the later [position-based field effect dispatcher](attack-effects.md#11245). The port's remapping is an adaptation for changed lists. [Deis route](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L624).

## [11255] Displaying a command does not make it usable everywhere

The source describes Ryu's original field Magic list as a read-only display of his dragons. Its optional ordinary spell list needs four separate menu hooks: AP-cost display, casting, redraw and opening. This is evidence that a menu entry, its displayed cost and its action route are separate consumers. [Original menu and hook roles](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L659), [guarded sites](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank07.cfg#L565).

Gobi has another gate: the guarded original instructions at `$83:CBD1` load `$0DE1`, test bit `$04`, and branch when it is clear. The source identifies the test as restricting his fish abilities to underwater battles. The optional hook bypasses that restriction and continues to the level check at `$83:CBD8`; it does not prove unrestricted retail use. [Guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank03.cfg#L864), [original contract](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L674).

## [11256] Existing item handlers are separate from added spells

The source's original-handler annotation identifies `$94:F86F` as a poison-cure entry, `$94:FACE` as the Smoke effect lasting `$7F` steps and `$94:F90D` as a 150-HP whole-party recovery entry. It states that these item handlers finish by removing an item from the bag. These are attributed source observations; their full original instruction bodies were not inspected here. [Handler references](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L635).

The adjacent Ryu implementation reuses those effect descriptions for optional field spells. Its AP success/failure return, RAM writes and learned-list changes are replacement behavior. They do not show that original Ryu learns these spells, nor that every original item and spell uses identical consumption or targeting rules.

## [11257] Remaining questions

[Selected effect gates](effect-gates.md) add original undead-type, robe and ATK-up consumers, plus the separate magic-result flag clear. Complete status loaders and cures, every instant-death gate, original AP affordability/reversion callers, field-item bodies and regional/GBA equivalents remain open. The guards verify selected expected instructions in the source configuration; they were not checked against a supplied game image. The original-code annotations remain credited to rages4calm.

[Combat index](index.md) | [Magic records](magic.md) | [Attack effects](attack-effects.md) | [Items](../items/index.md) | [Save-state fields](../save-data/states.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
