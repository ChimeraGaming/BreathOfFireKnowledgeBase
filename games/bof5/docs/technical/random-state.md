# [50620] Random State and Battle Entry

The Bozos' USA `SLUS-20499 v1.00` research at `d8a149b` separates the library generator, the game's own generator and the comparison scripts' replacement seeds. These are inspected source observations and upstream reports. No original executable or replay was run here.

## [50621] Two generators have different state

| Source label | USA coordinate or state path | Inspected meaning |
| --- | --- | --- |
| Newlib `rand` | Function `0x00201C50` | The port serves this through its host library state; reading the original RAM state does not track that host state |
| Original library state in the PCSX2 reader | Read the pointer at `0x002AC220`, mask with `0x01FFFFFF`, then add `0xA8` | An eight-byte state, not a state stored directly at pointer-cell address plus `0xA8` |
| Game `Rnd` | Function `0x00156470`; word at `0x002BB1D4` | Source commentary associates this with damage rolls and the recurrence `x * 5 + 1`; `Rnd2` takes the low 31 bits |

The comparison's library-step model uses a 64-bit state with multiplier `0x5851F42D4C957F2D` and increment one. Its game-step model wraps at 32 bits. Those states and widths must remain distinct. [Host trace and constants][trace], [PCSX2 pointer read and step models][reader].

The notes report calls during menu waits as well as actions. A delayed press can therefore change later rolls without changing the selected command. This does not identify every caller or give drop probabilities. [Upstream account][generators].

## [50622] Battle entry reseeds the library path

The notes identify `battle_init` at `0x010174E0` seeding `rand` from main's u16 frame counter at `0x002BB1DC`. They identify `bem_set_comn` at `0x01032AA0` drawing an enemy speed percentage as `rand() % 10 + 95`, stored at status `+0x188`, alongside speed at `+0x70`. The expression gives values 95 through 104; it does not establish a uniform distribution. [Turn-order research][entry].

The same account identifies `mv_seq_set` at `0x01026CF0` sorting speed, with lower-index ties. Battle work at `0x00550EE0` holds list index `+0x68`, count `+0x69` and entries from `+0x6A`; `0x80 | unit` marks enemy entries. These overlay addresses and relative fields are USA annotations, not raw-save positions. Original scaling instructions and truncation remain unchecked. [Turn-list account][entry].

## [50623] Controlled seeds are comparison policy

The bot's current code builds a digest from phase, acting pointer, eligible party HP/AP and eligible enemy HP. It mixes whole values with FNV constants, then derives replacement states through SplitMix64 steps. The script header's older phase/change-count description is narrower than the inspected digest code. These are host comparison choices, not the game's native seed algorithm. [`digest`, `pin` and state filtering][pin], [Python counterpart][digest].

The contact helper also writes frame-counter value `0x1000`. That aligns the later library reseed for the comparison; it is not a retail initial value. [Contact helper][touch].

## [50624] Matching a replay has limits

The upstream account reports matching selected X010 and Tantra battle changes after controlling seeds, contact positions, frame boundaries and input delivery. It also records differences when frames or movement diverged. This supports those comparisons under their controls, not a complete equivalence claim or natural random distribution. [Comparison and corrections][comparisons].

Jeff 'Cosmos' Vughs' PAL route comments separately describe different New Game/load outcomes. His player observations do not map those outcomes to these USA generators. [Existing timing reference](index.md#50604), [original runner comments][sda].

## [50625] Remaining checks

Still needed: original generator instructions, all seed/call sites, enemy speed rounding, save/load state transfer, loot selection and matched regional traces. The Bozos and contributors retain credit for the locators, source and comparisons; Vughs supplies the separate PAL account.

[Technical reference](index.md) | [AP and turns](../combat/ap-and-turns.md) | [Enemy records](../scripting/actors.md) | [Master index](../master-index.md)

[trace]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_bot.cpp#L1100-L1147
[reader]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/tools/pcsx2/pcsx2_seeded.py#L226-L265
[generators]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L863-L873
[entry]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L918-L929
[pin]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_bot.cpp#L1178-L1209
[digest]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/tools/pcsx2/pcsx2_seeded.py#L192-L224
[touch]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_bot.cpp#L1634-L1640
[comparisons]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L947-L982
[sda]: https://speeddemosarchive.com/BreathOfFire5.html
