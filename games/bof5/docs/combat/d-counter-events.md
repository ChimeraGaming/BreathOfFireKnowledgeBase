# [51280] D-Counter Events and Dragon Actions

The [stored counter units](index.md#51201), a displayed percentage, and an action's cost describe different quantities. The Bozos' USA `SLUS-20499 v1.00` notes supply selected callers and replay observations. Japanese player references and Jeff 'Cosmos' Vughs' PAL run comments supply separate reports; their timings and step counts have not been tested here.

<!-- illustration:bof5-capcom-scene-dragon -->
![Capcom uses this scene of Ryu for リュウの竜変身.](https://www.4gamer.net/games/227/G022777/20150831057/SS/007.jpg)

*Capcom uses this scene of Ryu for リュウの竜変身.*

Publisher image from an August 31, 2015 series announcement; pictured platform and revision unidentified. Capcom (game imagery and announcement); 4Gamer / Aetas (publication and host). Capturer not named. [Source](https://www.4gamer.net/games/227/G022777/20150831057/).
<!-- /illustration:bof5-capcom-scene-dragon -->

<!-- illustration:bof5-lp-dragon-ryu -->
![Ryu changes into his dragon form during the battle with Bosch.](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2007/101-092.png)

*Ryu changes into his dragon form during the battle with Bosch.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Scintilla (Breath of Fire: Dragon Quarter playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-Dragon-Quarter/Update%2007/).
<!-- /illustration:bof5-lp-dragon-ryu -->

## [51281] Activation and reported turn increments

The port notes name story flag `0x3A`, or the deep dungeon, as the gate for `Dragon_counter_addition`. This names a flag selector, not a verified save-file byte or a complete account of every caller. [Counter commentary][counter].

The same notes attribute these increments to `btl_loop070_80`:

| Battle-work flag | Reported increment per turn | Equivalent stored units |
| --- | ---: | ---: |
| `0x4000` set | 2.00 percentage points | 200 |
| Flag clear | 0.01 percentage points | 1 |

The unit column converts the reported percentages using hundredths of one percentage point. It is not a fresh disassembly of those immediate values. The notes connect the flag to D-Dive, the station battle's initialization and cooldown, as described in [the AP reference](ap-and-turns.md#51243). Their word "turn" has not been traced through every actor and scheduling branch. [Turn commentary][turns].

## [51282] D-Breath input and frame observations

The selected upstream Chetyre replay describes holding R2 for the special-command page and selecting with Circle while that page is held. D-Breath then asks for a target and another press; its report gives a rise of 0.05 percentage points per frame while held. The scripted delays and 3,000-frame hold in that replay are test-policy choices, rather than native input limits. [Replay and input notes][breath].

ilapaj's article instead gives 3 percentage points per second. Those quantities would agree at sixty relevant updates per second, but the two accounts do not establish that clock relationship for every platform or scene. The PAL runner separately reports a 0.05-point damage-recognition interval in the final event. That interval is not automatically the counter's general update period. [ilapaj][ilapaj], [Vughs, segment 12][sda].

## [51283] Charge and repeat attacks are separate rules

ilapaj reports a one-point D-Dive entry cost and a two-point D-Charge cost. The article displays October 31, 2022, despite the `2022-10-01` URL segment. Its disc revision is not identified. [Original Japanese article][ilapaj].

The `dragonquarter-triage` system page describes D-Charge as AP-free, limited to ten applications and lost on cooldown. It also distinguishes repeated dragon attacks while AP remains from the game's combo and consecutive-attack systems. These are attributed guide rules, not recovered action records. [System guide][triage].

## [51284] Walking reports need a defined step

ilapaj reports 0.01 points per twenty field steps. Vughs instead estimates roughly eight to twenty footsteps for the same rise during his PAL endgame segment, with repeated routes producing different totals. Neither account defines the exact movement accumulator, carryover, animation step or rounding. Their wording therefore does not establish a measured regional change or a universal twenty-step instruction rule. [ilapaj][ilapaj], [PAL route comments][sda].

## [51285] The display hook does not add to the counter

The port's native site at EE `0x00172ECC` is labeled `Dcounter_disp +0x1C`. It retains the indicated register move and marks the draw as `Place::DCounter` for the renderer. That display-placement hook is distinct from the addition site at `0x0015E88C`. A HUD drawing locator must not be used as the counter's arithmetic routine. [Display site][display], [existing addition-hook reference](hp-and-damage.md#51263).

## [51286] Remaining checks

Still needed: original movement and D-Charge routines, exact turn ownership, all flag writers, per-frame timing, damage/counter ordering, dungeon entry/reset paths and regional comparisons. Source comments, selected replay observations and player reports remain separate evidence. No game, save, video or protected audio was loaded.

[Combat](index.md) | [AP and turns](ap-and-turns.md) | [Ranking and SOL](ranking-and-sol.md) | [Master index](../master-index.md)

[counter]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L603-L607
[turns]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L586-L591
[breath]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L848-L854
[display]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_port.cpp#L238-L241
[ilapaj]: https://ilapaj.com/posts/2022-10-01-dragon-quarter/
[sda]: https://speeddemosarchive.com/BreathOfFire5.html
[triage]: https://w.atwiki.jp/dragonquarter-triage/pages/16.html
