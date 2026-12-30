# [11240] Attack Consumers and Weapon Effects

USA SNES source observations from rages4calm's project at 492eeecab2f93acaf41d04cde1f533c31d5c522a. Original instruction guards, diagnostic readers and the author's documented findings have distinct scopes. These notes do not establish another region or the GBA game's behavior.

Contents: [battle work](#11241), [target coverage](#11242), [type bonuses](#11243), [AP effects](#11244), [field healing](#11245), [record flags](#11246), [limits](#11247).

## [11241] Attack input and damage output use different work fields

The diagnostic hooks identify a physical-hit entry at CPU $84:DC32 and a result store at $84:DE71. Their selected reads are:

| Location at these entries | Reader interpretation |
| --- | --- |
| CPU D register | Attacker's live work-block base |
| Attacker +$0E | Character/enemy ID byte |
| Attacker +$68/+69 | Equipped weapon word |
| Attacker +$5D | ATK, little-endian u16 |
| Attacker +$3C | Target work-block pointer, u16 |
| CPU Y at the result entry | Target work-block base |
| Target +$5F | DEF, little-endian u16 |
| CPU X at the result entry | Calculated damage |

The original guarded instructions at $84:DE71 store X to $0F3A and clear byte $0F17. This is a calculation boundary, not a demonstrated final HP subtraction. The probes only print these values and return without replacing the original path; no probe output was produced here. [BofDefxHitProbe and BofDefxDamageProbe](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_defx.c#L529), [instruction guards](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L860).

These live fields are separate from a weapon's ROM row, an enemy definition and a [persistent party record](../save-data/states.md). See [damage-width research](growth-and-drops.md#11223) for the earlier multiply/divide boundary.

## [11242] All-target boomerangs are different from two attacks

rages4calm's checked USA findings identify one ordinary party strike at $83:A874. Boomerang weapon-list IDs $5D-$5F instead pass through enemies at $83:A7EE-$83:A836 until the target list runs out. Those IDs belong to this weapon list; they are not full item words or a count of every attack effect.

The author reports no retail weapon marked for two strikes in the inspected image. The optional BofDeTwoHit extension works differently: at action end $83:AA0E it queues the same actor again for selected altered weapons, with its own alternating host state. It excludes Ryu's dragon state. A second queued action must not be described as the original boomerang's target loop. [Checked original behavior](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/BUGFIXES.md#looked-into-nothing-to-switch), [BofDeTwoHit](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L504).

The original loop description is the upstream researcher's finding. No attack sequence or every weapon record was independently tested here.

## [11243] The original bonus follows target types

At $84:DE9A, the source identifies a 1.5-times bonus using weapon/spell bits and the target's type. The guarded entry reads the element byte from $0000 and the target field at +$54. The author's notes describe a table of ten types and report no separate dragon type: DragonSD's effective matches are spirits, undead and the final two bosses, rather than every creature described as a dragon. [Type-bonus explanation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/BUGFIXES.md#checked-not-changed), [entry guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L896).

This is an attributed interpretation of the original type table, whose complete entries are not reproduced here. The optional BofDeElemSlayer replaces that step with a different enemy-ID/element matrix. Its lowest-set-bit rule, absorption and nullification codes describe the replacement, not an established retail per-enemy resistance matrix. [Replacement boundary](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L322).

## [11244] Weapon AP recovery is not an accessory discount

The same USA findings identify LoyalRP and EvilCN as restoring 3 AP per physical hit at $84:DE14. They separately identify AP-cost reads at $87:CBB5 in the field and $84:D784 in battle, and report that the inspected original accessories do not halve costs.

These are the author's original-code findings. Exact timing on misses, capped AP, reflected effects and all interrupted actions still needs consumer/caller evidence. An AP-restoring weapon and an item that reduces a casting cost are different effects. The optional Spirit Ring discount belongs to the altered balance rules and must not be assigned to a similarly named retail item without a version-specific match. [Checked AP paths](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/BUGFIXES.md#looked-into-nothing-to-switch), [optional equipment changes](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/DEFINITIVE.md).

## [11245] Field healing has a position-based dispatcher

The source identifies original field-cast entry $94:F5B8 with D = 0, direct-page $16 holding the spell's position in the caster's list and $1A holding the target block. Per-caster tables at $81:FF58 map that position to a handler selected at $94:F614. For example, the original Bo list uses position 6 for Cura, while Nina uses position 5 for Cura2.

This explains why reordering a learned-spell list is not enough to change field effects safely: the original dispatcher can reach the wrong handler or return without applying an effect. BofDeFieldCast is an optional adaptation for the changed lists. Its additional Ryu spells and direct HP/AP writes are replacement behavior, not proof that retail Ryu can cast those spells. [Original dispatcher explanation and replacement](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_debalance.c#L682).

The [magic-record reference](magic.md#11232) describes learning and menu metadata. A learned-list entry, its displayed AP cost and the field handler are separate consumers.

## [11246] A stored flag needs a consumer

rages4calm's checked notes report a holy bit in FirDgn's record but no identified reader for that byte of dragon records. The stated conclusion is that the bit appears ineffective in this source target. This does not prove that all releases ignore it, that a label alone determines damage, or that an altered patch has the same consumers. [Original finding and its qualification](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/BUGFIXES.md#checked-not-changed).

Likewise, a patch description calling a changed flag a fix does not establish an original gameplay effect. That comparison needs the original reader and the patch's actual code, not just the two stored values.

## [11247] Remaining attack questions

Complete hit/evasion tests, modifier order, all type-table entries, critical/counter scheduling, AP-recovery edge cases, field-handler contents and final HP application remain open. Some original behavior above is documented through upstream annotations rather than a complete instruction listing. No retail input, port, patch or game tool was run.

[Status, AP and field-menu consumers](status-and-casting.md) | [Combat index](index.md) | [Magic](magic.md) | [Item records](../items/index.md) | [Growth and drops](growth-and-drops.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
