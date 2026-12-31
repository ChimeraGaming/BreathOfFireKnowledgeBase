# [11340] Item Grants and Bag Boundaries

Selected USA SNES instruction guards and native delivery code in rages4calm's source at `492eeecab2f93acaf41d04cde1f533c31d5c522a`. The original routines and the port's Archipelago replacement are different consumers. No game or network session was run.

## [11341] The original add entry has two carry-controlled routes

The guard at CPU `$94:EAAB` contains this complete local sequence:

| Result at the inspected boundary | Continuation |
| --- | --- |
| `$80:DAD8` returns carry clear | Return immediately through `RTL` at `$94:EAB1` |
| `$80:DAD8` returns carry set | Call `$80:DABF` at `$94:EAB2` |
| `$80:DABF` returns carry set | Clear carry at `$94:EAB8`, then return |
| `$80:DABF` returns carry clear | Branch to `$94:EABA`, beyond this guard |

The source identifies `$80:DAD8` with finding room in an existing stack and `$80:DABF` with finding an empty slot. The two helpers therefore do not have interchangeable carry meanings in this caller. The branch destinations above follow the guarded instructions; the full helper bodies and the `$EABA` continuation are not supplied by this guard. [Original add guard][add], [credited helper descriptions][delivery].

The separate `$94:EA6C` entry calls `$80:DAD8` and branches to `$94:EA7D` on carry set. Its other guarded site is `CLC; RTL` at `$94:EA7B`. The bytes between those sites were not recovered here. This supports keeping the count-in-place entry distinct from the add entry, rather than assuming every acquisition searches for a new slot. [Count-entry guards][add].

The hooks themselves add separate behavior: the progress recorder observes first, and Archipelago can skip a placeholder item and return through the original clear-carry return. That successful replacement return does not prove that an ordinary item was inserted. [BofGiveAdd and BofGiveCount][hooks], [placeholder handling][skip].

## [11342] Two native bag readers disagree about the last entry

`BofGameDataBagSlots()` returns 48 before event flag 0, or 64 after that flag or with the Full bag option. Sorting visits entries with an index below that returned count. The separate delivery helper converts the same result to a last index of `$2F` or `$3E`, and its loops include that last index. [Count helper and sorting][bag], [delivery bounds][delivery].

| Consumer | Initial range | Expanded range |
| --- | --- | --- |
| Sorting's count-based walk | 0 through 47: 48 entries | 0 through 63: 64 entries |
| Archipelago delivery's inclusive walk | 0 through `$2F`: 48 entries | 0 through `$3E`: 63 entries |

The last expanded entry seen by sorting is the word at WRAM `$7E:51BE`; delivery's last visited word is `$7E:51BC`. If only entry 63 is empty and no matching stack has room, this delivery implementation reaches its full-bag return without visiting that entry. This is a derived source case, not an observed lost-item report.

The source's opening comment also calls `$3E` “64 slots.” The disagreement remains unresolved: a count of 64 and an inclusive zero-based last index of `$3E` are different. These native readers do not establish the complete original `$80:DBD4` loop convention, menu capacity or save allocation. The earlier [inventory overview](index.md#11301) reports the count helper, rather than a universal original-game limit.

## [11343] The replacement grants one item per delivery

For non-gold words, native `give()` first searches eligible category-0 stacks, comparing identity through mask `$307F`. It increments the quantity byte by one only when the existing quantity is 1 through 8. Otherwise it searches for an entry whose quantity nibble is zero and writes `(word & $F0FF) | $0100`. Thus this replacement grants one unit; it does not interpret an incoming quantity nibble as a batch size. If neither route works, it returns zero. [Native give implementation][delivery].

Words recognized as gold take an earlier route. The helper reads a little-endian amount from item-record bytes +9/+10, adds it to the three-byte wallet at `$7E:5020..$5022`, clamps the result to 999,999 and returns success without checking bag space. That clamp and direct write describe the inspected replacement, not an independently traced original gold routine.

The delivery caller advances its received-item index only after `give()` succeeds. A full-bag failure leaves that item pending and sets a 120-frame retry delay; held story items have another path. These are port/network-delivery rules, not the original chest retry or event-flag rules. [Delivery caller][caller].

## [11344] Player descriptions have narrower version scopes

Ray Hardgrit's [July 2019 SNES play report][ray] describes buying individual Herbs and seeing a separate nine-Herb shop entry; it separately discusses the GBA quantity selector. This illustrates the shop interface, not the original grant routine or the expanded-bag boundary. Only those selected item/shop passages are used here.

The Japanese [表裏一体 fishing guide][fishing], from the site maintained by スバル, warns that fishing fails with a full inventory. Its index covers SFC and GBA and marks some fishing differences explicitly, but does not identify the tested revision or resolve these USA/native loop bounds. It is a player-facing caution, not proof that every original give routine shares one capacity test.

## [11345] Remaining acquisition questions

The complete original stack search, empty-slot allocator, failed-add continuation, fishing prechecks and capacity routine remain open. So do original shop affordability and gold caps, every flag/item transaction, regional/GBA equivalents and the reason for the native 63-versus-64 discrepancy. No original data bank, save or game image was inspected.

[Equipment and items](index.md) | [Acquisition records](index.md#11305) | [Research evidence](../research/index.md) | [Master index](../master-index.md)

[add]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank14.cfg#L96
[hooks]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_give.c#L1
[skip]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_ap.c#L534
[delivery]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_ap.c#L610
[bag]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gamedata.c#L173
[caller]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_ap.c#L695
[ray]: https://superadventuresingaming.blogspot.com/2019/07/breath-of-fire-snes.html
[fishing]: https://omoteura.com/breath-of-fire/fishing.html
