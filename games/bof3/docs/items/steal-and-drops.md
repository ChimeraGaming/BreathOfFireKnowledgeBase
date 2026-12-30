# [31340] Stealing and receiving battle drops

Stealing inserts an item during an action. Defeat drops first enter a battle list, then a later victory step attempts to insert them into inventory. These separate paths explain why an item roll, a displayed reward and a successful inventory write are different events.

This reference follows Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. No original game, save or transaction was run. The existing [enemy reference](../enemies/index.md#31403) gives the two rate tables and exact Agility brackets; they are not repeated here.

[Acquisition stages](#31341) | [Pilfer and Steal](#31342) | [Success and messages](#31343) | [Charm and event writes](#31344) | [Collection](#31345) | [List boundary](#31346) | [Victory insertion](#31347) | [Versions and sources](#31348) | [Open checks](#31349)

## [31341] Three separate item states

| Stage | State read or changed | Inventory insertion |
| --- | --- | --- |
| Enemy loading | Copies both area drop rows, including rates and flags, into the live enemy | None |
| Pilfer or Steal | Reads live row 0; successful insertion clears its item and rate | During the action |
| Enemy defeat | Rolls eligible live rows and collects item references/counts in `BattleOutcome` | None here |
| Victory rewards | Sorts/displays the collected list, then passes each counted entry to `Item_Add` | Later, when the loader is ready |

Sources: [enemy loader][load], [Steal][steal], [Pilfer][pilfer], [defeat collection][drops], [victory consumers][victory].

An item reference is a halfword: high byte is category, low byte is the category's item index. Two references with the same low index but different categories are different rewards. Guide labels such as common and rare do not make the two enemy rows an exclusive choice: the inspected collector visits both eligible rows separately. [Item decoding][steal], [collection][drops].

## [31342] Pilfer and Steal have different damage effects

Both use the first-row Agility-based stealing roll, but their queued effects differ:

| Ability | ID | Effect lookup | Checked effect |
| --- | ---: | ---: | --- |
| Pilfer | 65 (`0x41`) | `0x1F` | `Battle_DealHalfWeaponDamage` |
| Steal | 216 (`0xD8`) | `0x00` | `Battle_DealNoDamage` |

Pilfer's damage effect calculates weapon-element physical damage, then applies signed right shift `>> 1`. Steal's effect only marks damage processing complete. Pilfer also has a clone-animation step that calls `Battle_MarkDamaged`; its stealing roll and later report are separate from that presentation/hit path. Sharing the stealing odds therefore does not make the two actions interchangeable when keeping a target alive. Sources: [ability rows][ability-rows], [effect IDs][effect-ids], [effect dispatch and bodies][item-effects], [Pilfer steps][pilfer].

This establishes the selected handlers, not a measured animation order or a complete damage-versus-steal trace for every interrupted action.

## [31343] Success messages and inventory failure

`BMagic_StealRoll` attempts `Item_Add(category, index, 1, 0)` after a passed roll and a nonzero row item. Only a true return clears row 0's rate and item. The routine does not add the stolen item to the victory list. [Exact Steal routine][steal].

| Message resource | Branch in the Steal routine |
| --- | --- |
| `0x38` | Inventory insertion succeeded |
| `0x39` | Insertion failed, or the roll failed while the rate was nonzero |
| `0x3A` | Passed roll found no item, or failed roll found rate zero |

Pilfer uses the same three resource IDs, storing decimal `56`, `57` or `58` before its later report step. A failure message alone therefore does not distinguish bad luck from inventory rejection. Arbitrary edited item/rate combinations can also produce different branches from ordinary rows. [Steal messages][steal], [Pilfer report][pilfer].

The general insertion helper rejects item ID zero, a zero byte count and a category without a reusable slot. An existing full stack also returns false. Keep this separate from the [shop ownership check](shops.md#31325), which adds equipped copies; these steal callers do not perform that extra ownership count. [Inventory insertion][add].

## [31344] Charm flags survive a rate-only event change

Charm's ordinary rate increases are covered under [Enemies](../enemies/index.md#31405). Its per-row bit matters when following later writes. It marks each eligible row separately, and increasing one row does not consume a shared counter for the other. The routine does not restore a stolen item or a rate cleared to zero. Red Herring's [Charm notes][notes-charm] document the original assembly and identify the two rate/flag pairs. [Charm consumer][charm].

`BATTLE_EVENT_EFFECT_ITEM_RATES` can then overwrite row 0's rate when selector bit `0x02` is set, or row 1's rate with bit `0x01`. That event effect writes neither item reference nor Charm flag. A rate-only change therefore does not rearm an already marked row for another Charm increase. The eventual stealing/drop consumer uses the resulting live rate. [Event writer][event-rates], [Charm][charm].

The ordinary enemy loader copies complete drop rows from the area record. These are live battle values, not permanent edits to a bestiary table. Which original enemies use each event packet still needs its own record and caller trace. [Loader][load], [enemy event reference](../combat/enemy-ai.md#31232).

## [31345] Collection merges full item references

`Battle_DefeatEnemy` calls the drop collector after adding the current EXP/Zenny and cancelling the defeated enemy's queued turn. A passed drop roll searches existing entries for the full item halfword. A match increments that entry's byte count; otherwise the collector writes a new reference with count one. It clears the live row's item in either case, but does not clear its rate. [Defeat and collection][drops].

This is different from successful stealing, which clears both fields. For example, stealing row 0 removes that row's later item, while row 1 remains a separate possible drop. Neither path transfers a failed first-row roll's probability to the second row. The [inclusive drop comparison](../enemies/index.md#31403) is also different from the strict stealing comparison.

The collector does not call `Item_Add`. It has not established that the party has room for the eventual award, and its merged byte count has no stack-99 check here. [Collector][drops], [list declaration][list].

## [31346] Sixteen storage slots and a count cap of fifteen

`BattleDrops` occupies `0x30` bytes: sixteen `u16` item references followed by sixteen byte counts. `BATTLE_DROP_COUNT_MAX` is 15. Storage size and the counted range are different. [Definitions][list].

In a hypothetical source state with `drop_count == 15`, a new distinct successful drop is written to slot 15. The increment is skipped because the count is already at the named maximum. Sorting, display and payout loops use `slot < drop_count`, so that extra slot is outside their counted range. Repeated references already among slots 0-14 can still increase their existing count. [Insertion order][drops], [sorting and grant loops][victory], [display loop][display].

This is a boundary consequence of the inspected code, not a reproduced retail encounter or proof that an original encounter can produce sixteen distinct rewards.

## [31347] A displayed award can exceed what inventory accepts

`Battle_EndVictoryScreen` sorts the counted entries by the complete numeric item reference and swaps the paired quantity bytes with them. The result panel reads this list, not the inventory insertion result. Its row renderer omits item zero or amount zero and prints a quantity for amounts of at least two. [Sort][victory], [result renderer][display].

Later, `Battle_GrantQueuedItems` waits for `EMI_IsReady()`, then calls `Item_Add` for every counted reference/quantity. It does not test the return value, rewrite the displayed count or return a failed entry to its enemy. The victory reward dispatcher places this after the Zenny-payment step. [Grant and dispatch table][grant].

For an ordinary existing stack of 98 and a queued award of two, `Item_Add` sets the stack to 99 and returns false: one item fits, although the list still records two. This is source arithmetic, not a retail test. A new slot stores the byte-sized count directly, so the helper is not a universal validator that every edited count stays at or below 99. [Insertion helper][add], [inventory reference](index.md#31302).

## [31348] Earlier research and version boundaries

Raúl Correia and the decompilation contributors supply the named functions and structures. Red Herring's Charm research and [RRPG's drop reference](https://rrpg.jp/breath_of_fire_3/drop.html) provide separately credited explanations. RRPG distinguishes the stealable row from a second drop and notes that leaving a stealable item can make it eligible to drop.

In [gideon's garb, post 2][discussion], second_advent explains that stealing need not remove a different item drop and that the enemy's changing state matters. That research predates this guide. The precise armor-state trigger and numerical armor odds in the discussion were not verified by this generic consumer trace. GameFAQs hosts the post; second_advent wrote it.

Matching drop collection indexes the rate table directly. Its `Port_ClampU8` calls are no-ops under `MATCHING=1`; native builds clamp the count and use a bounded rate-table reader. The native count clamp does not change the write-before-count-increment order described above. The inspected Steal/Pilfer sources retain direct scale-table indexing. These branches do not establish safe handling of every edited rate or target. [Collector][drops], [port definitions][port], [stealing sources][steal].

## [31349] Remaining checks

Complete original encounter tables, every item-rate event, interrupted Pilfer/Steal timing, all scripted result routes, full inventory outcomes and Japanese/PAL/PSP comparisons remain open. No exact random sequence or measured frequency was reproduced. Field chests, NPC gifts and village stock are separate acquisition paths.

[Equipment and items](index.md) | [Enemy drops and stealing odds](../enemies/index.md#31403) | [EXP and rewards](../combat/rewards.md) | [Ordinary shops](shops.md) | [Master index](../master-index.md)

[load]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_enemy_setup.c#L223-L245
[steal]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/bmagic/magic216/00/steal.c#L33-L101
[pilfer]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/bmagic/magic065/00/pilfer.c
[drops]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_enemy_events.c#L16-L69
[victory]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_victory.c#L222-L243
[ability-rows]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c
[effect-ids]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L2149-L2163
[item-effects]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c
[add]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_add.c
[charm]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_item_effects.c#L1461-L1492
[notes-charm]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Spells/Manipulation/Charm.md
[event-rates]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_enemy_event_effects.c#L51-L60
[list]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h
[display]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_levelup.c#L248-L350
[grant]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/batl_end/00/battle_victory.c#L295-L332
[discussion]: https://gamefaqs.gamespot.com/boards/196817-breath-of-fire-iii/51828435
[port]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/port.h
