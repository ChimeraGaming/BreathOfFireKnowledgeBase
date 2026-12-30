# [31540] Form Restoration and Action State

Ryu's dragon HP, human HP, remaining AP and action flags follow different paths. Ending a form is a staged restoration, not a percentage conversion of its remaining HP.

This page follows raulcorreia7 and contributors' US PlayStation `SLUS-00422` source reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. It credits glitch-in-the-herring's earlier [snapshot research][notes] and the original player accounts linked below. No original game files or runtime were used.

## [31541] The saved human record

Both the ordinary-affinity and fixed-row stat builders copy the party's current `PartyMember` rows into `s_BattleBattlerTemplates` before replacing the form's HP and statistics. The source locates this three-row mirror at RAM `0x801EBF20`. Some action flags have already changed in `Battle_EnterDragonForm`, so it is not a byte-for-byte snapshot from before every transformation operation. Sources: [entry][entry], [ordinary backup][snapshot], [fixed-row backup][fixed], [mirror declaration][data].

The return path copies a template row back. It separately carries Ryu's current AP and status across that copy, removing KO and selected action/damage flags. There is no calculation that converts remaining dragon HP into a fraction of human HP: human HP comes from the template. SLTE's [Accession guide][slte] describes the separate HP bars and return to the previous human HP; the source explains that behavior's record path. [Restoration consumer][restore].

## [31542] Restore Form's caller chain

Restore Form is ability `D9`, with zero AP cost in the US table. Its action-selection entry is `6C`, whose handler is `Battle_UpdateMemberActEffect`; its archive ID is `FFFF`, so this entry requires no separate effect-archive load. Sources: [ability row][ability], [selection table and loader][selection].

The handler places the active member in mode 6, step 4, sub-step 4, with the phase selector cleared. The party phase then calls `Battle_PartyKnockoutFormEnd`, which waits for existing form effects and queues effect 12 for Ryu. The effect dispatch table maps 12 to `Battle_UpdateFormChange`. Thus a routine named “knockout” also serves voluntary restoration. Sources: [activation][manual], [phase and effect allocation][ko], [dispatch table][dispatch].

## [31543] AP shortage and dragon knockout

The [maintenance reference](selection.md#31521) records rounding and the strict less-than check. When AP is insufficient, the maintenance routine selects the same mode/step/sub-step `6/4/4` route. It does not set AP to zero in that branch. An AP balance of 2 against maintenance 3 therefore remains 2 before restoration carries it forward. This is source arithmetic, not a retail test. [Caller][upkeep], [AP preservation][restore].

Knockout has its own priority. `Battle_PartyKnockoutStart` first considers the willpower-survival flag. A dragon-form branch follows before Soul Gem, Manly Clothes and the ordinary living-party-count decrement. It selects the form-ending phase and clears Influence when this member is the recorded caster. The restoration code removes `STATUS_KO` before reinstating the human record. These branches distinguish losing the dragon's HP from an ordinary human knockout. Sources: [knockout branches][party], [restoration mask][restore].

## [31544] What restoration keeps and clears

| State | Inspected Ryu return path |
| --- | --- |
| Human HP | Comes from the saved template row |
| AP | Current transformed AP is saved separately and reapplied |
| Status | Current status is retained with KO cleared |
| Fatigue | Refreshed from the persistent character record |
| Stat multiplier bytes | All eight are zeroed |
| Selected action flags | Dragon form, berserk/control flags, charging and several damage/selection modifiers are cleared |
| Equipment and ordinary statistics | Rebuilt from persistent character data and party formation |
| Ability/menu cursor | Restored through saved form cursor fields |

The Ryu-specific capture/reapply branch tests young/adult character IDs `0` and `7`. Its separate return variables are `g_BattleSavedFormAP` at `0x801EB4C8`, status at `0x801EB4CC`, damage flags at `0x801EB4D0` and action flags at `0x801EB4D4`. These are US overlay RAM addresses. Poison and other status bits are not all cured by the KO-only status mask. The exact action-flag mask matters; “all buffs disappear” is too broad a description. Sources: [saved fields][data], [capture, copy and restoration][restore], [stat rebuild][party].

## [31545] Large forms restore the other party members

The presentation's merge path is selected for Behemoth (`03`), Tiamat (`0B`) and Mammoth (`0D`). It is separate from the party-dependent Fusion hybrid selector. The merge routine moves the active transformed record into battle slot 0, hides slots 1 and 2, saves the original party count and temporarily sets both party and living counts to 1. It also cancels queued party actions. Sources: [form test][merge], [merge operation][collapse].

On return, `BATTLE_STATE_RELOAD_PARTY` restores the saved party count, recounts living members from the templates and queues effect `11` hexadecimal (17 decimal) for the remaining slots. That effect runs `Battle_UpdateFormRestore` and reinstates each template row. This is different from battler effect 11 decimal, used by Rei. Sources: [party rebuild and child effects][restore], [effect table][dispatch].

## [31546] Battle-ending restoration

The result setup scans unblocked party slots for either the active dragon flag or the flag used by Weretiger. Rei gets effect 11 decimal; another transformed member gets effect 12. In that latter branch it also clears the Weretiger flag from all three templates before restoring the party. The next result step waits while a form-effect flag remains set. [Result setup and wait][result].

This makes battle-end cleanup a separate caller from manual restoration, AP shortage and knockout. The checked source is not a complete account of every scripted encounter's ending callback. [Battle rewards](../combat/rewards.md#31249) documents examples of such callback exceptions.

## [31547] Kaiser control and available commands

Berserk Kaiser sets `BATTLER_ACTION_DRAGON_FORM_BERSERK`. True Kaiser and Failure Kaiser instead set `BATTLER_ACTION_DRAGON_FORM_CONTROLLED`. The normal command-selection pass skips the berserk state. [Entry flags][entry], [command selection][commands].

For an active dragon without the controlled flag, the ability panel is forced to Attack type and category switching is disabled. The controlled flag bypasses those restrictions. The fixed-form builder replaces the Attack list while leaving the other ability categories in the battler record, explaining the importance of this flag beyond the form's displayed name. Sources: [ability-panel consumers][abilitymenu], [fixed-row writer][fixed]. Item and Examine command restrictions are separate checks, not consequences of the ability-list count.

## [31548] Weretiger is a different flag path

The upstream name `BATTLER_ACTION_DRAGON_FORM_QUEUED` is misleading if read as “Ryu is about to transform.” Weretiger's completed effect sets this bit (`0x0001`) and clears its charge counter. Ryu's active dragon bit is `0x0002`. They share some presentation and ending routines but do not have the same control state. Sources: [Weretiger completion][weretiger], [flag definitions][flags].

Weretiger's stat consumer triples Power. Its forced-attack target helper tests `rand() % 20 < charge`, capped to an effective charge of 5 once the counter reaches 6. A successful test chooses another living party member, provided Rei is not alone; otherwise it selects an enemy. The round-end countdown increments this counter up to 6 when the action lock permits it. This is a round-based risk progression with a maximum threshold of `5/20`, not an assertion of measured attack frequencies. Sources: [Power consumer][power], [target helper][target], [round-end increment][count].

Rei's return effect reloads his character graphics, clears that flag and rebuilds party stats. It does not use the Ryu template/AP/status capture branch. [Rei restoration][ghost].

## [31549] Influence can replace forced targeting

`Battle_CheckInfluenceTarget` accepts the stored Influence target only while Influence is active, the target is unblocked and the target differs from the acting member. For a party actor it copies that target and returns false. The forced-command caller then uses the selected target and skips the Weretiger risk helper. [Target predicate][influence], [command caller][actions].

When no usable Influence target exists, Weretiger reaches the charge-based helper. Berserk Kaiser instead takes the caller's separate random branch: with another party member alive, masked values 3 through 7 select a party target and 0 through 2 an enemy target. These are source branch counts under uniform masked draws, not measured probabilities for a complete encounter. [Source][actions].

Transformation can also end Influence: the solo Accession display clears it if Ryu was the recorded caster, the large-form merge clears it, and the relevant knockout branches clear it when the caster falls. talsian10's [original Influence discussion][thread] reports sustained targeting of a Vulcan with Weretiger and berserk Kaiser; the replies discuss caster knockout and transformation. Those player experiments remain attributed reports, while the named source predicates provide the implementation scope. Sources: [solo entry][caster], [merge][collapse], [knockout][party].

## [31550] Native checks and remaining cases

The form-panel refresh has native-only zero-maximum checks before dividing HP/AP to size the gauges. The matching expression performs the divisions directly. The random-party helper also has a native-only empty-choice fallback. These guards must not be described as original console validation. Sources: [gauge code][restore], [random-party helper][target].

Remaining work includes original-game restoration traces, every scripted exit, unusual simultaneous status/KO cases, all special-form action handlers and regional/PSP comparisons. The original source structure does not establish those runtime results.

[Dragon reference](index.md) | [Gene selection](selection.md) | [Combat](../combat/index.md) | [Master index](../master-index.md)

[entry]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L997-L1060
[snapshot]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1137-L1160
[fixed]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_gene_menu.c#L1521-L1589
[data]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_data.c#L813-L883
[restore]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_screen_effects.c#L601-L805
[party]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L728-L851
[dispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_damage_numbers.c#L242-L250
[ko]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_party.c#L987-L1047
[manual]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_actor_effects.c#L31-L58
[selection]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_action_effect.c
[ability]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L2161-L2162
[upkeep]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L874-L925
[merge]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/bmagic/magic151/03/accession.c#L21-L35
[collapse]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/bmagic/magic151/03/accession.c#L188-L255
[result]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c#L30-L90
[commands]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_commands.c#L43-L70
[actions]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_actions.c#L108-L143
[target]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_actions.c#L276-L318
[influence]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c#L100-L151
[abilitymenu]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L155-L224
[weretiger]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/bmagic/magic064/03/weretiger.c#L258-L277
[power]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_hit_results.c#L488-L512
[count]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_round_end.c#L339-L370
[caster]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/bmagic/magic151/03/accession.c#L120-L139
[ghost]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_screen_effects.c#L434-L475
[flags]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h
[notes]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Battle/Dragons/Accession/Transformation.md
[slte]: https://www.arrpeegeez.com/2023/02/breath-of-fire-iii-walkthrough-dragon.html
[thread]: https://gamefaqs.gamespot.com/boards/196817-breath-of-fire-iii/52676347
