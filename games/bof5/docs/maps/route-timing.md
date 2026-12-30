# [50940] Enemy Route Search and Timer Budget

The Bozos' USA `SLUS-20499 v1.00` notes at `d96abd4` identify a native route-search consumer of Timer 0. The corresponding port source replaces those reads with its own calibrated count. This is distinct from the [host walking helper](index.md#50905) and from a complete native navigation format.

## [50941] Original search work can continue next frame

The notes locate `Route_check` at `0x001DCF80` and `route_ck000` through `route_ck040` from `0x001DD220`. They describe thirteen Timer 0 reads: ten stop work when the count reaches `193`, or `0xC1`, while three record a starting count. Search progress is retained at `0x0051E598`, `0x0051E59C` and `0x0051E5A0`. `Route_Vcnt` is at `0x002BB128`; `Route_data_max` at `0x002BB12C`. These are live EE addresses, not file offsets. [Original route/timing research][notes].

The same source identifies `main` at `0x00124820`, resetting Timer 0 before `swap_dbl_buff` each frame, with mode `0x8B`. This is a work budget, not a fixed-duration enemy turn or a declared path-length limit. [Frame timing][notes].

## [50942] Hardware count and host checkpoints are different units

PSI-Rockin's [PS2Tek timer reference][timer] describes a sixteen-bit counter at `0x10000000`, mode at `0x10000010`, clock selector bits 0-1 and timer-enable bit 7. Decoding the reported `0x8B` selects HBLANK counting with the timer enabled and the gate disabled. This hardware interpretation does not establish the game's search algorithm. [Pinned platform reference][timer-source].

The native port's `routeTimer` instead computes a count from checkpoints since its frame-reset hook. With finite ordinary settings, its result is the integer part of `B + K * checkpoints / 1000`, clamped to `0..65535`. Defaults are `K=2.5`, `B=0`; a count is not allowed to wrap below the stopping threshold. Exact mode `engine` selects the engine's masked sixteen-bit Timer 0 value instead. These are host policies, not the retail clock equation. [`routeTimer`][port].

## [50943] Thirteen original read sites share one override

| Role stated by the notes | Native instruction addresses |
| --- | --- |
| Starting-count stores | `0x001DDD88`, `0x001DE524`, `0x001DEF58` |
| Budget checks | `0x001DD764`, `0x001DD92C`, `0x001DDB4C`, `0x001DDEE4`, `0x001DE0AC`, `0x001DE2D4`, `0x001DE6E4`, `0x001DE8AC`, `0x001DEAD4`, `0x001DF19C` |

`nativeInstruction` sends all thirteen to `routeTimer`, writing general register 3. Its reset hook is `main+0x34`, address `0x00124854`; the `Route_check` entry hook is separate. The code corroborates the override sites, while their native budget/store roles are attributed to the notes. [`nativeInstruction`][port]; [Frame timing][notes].

## [50944] Calibration does not prove console timing

The authors report comparisons with PCSX2 and identify both the engine's coarse cycle costs and repeated unchanged-count reads as causes of different search progress per frame. They calibrated the replacement against selected battles. They also leave real-PS2 timing unresolved and describe later action differences caused by movement timing. These are bounded upstream observations, not independent retail tests or proof that every navigation result matches. [Comparison and timing discussion][notes].

The route node layout, collision-to-route conversion, complete step algorithm, candidate ordering and PAL/Japanese timing remain open. The threshold and hook table do not supply a map editor or an implementation of those missing formats.

[Maps and world data](index.md) | [AP and turns](../combat/ap-and-turns.md) | [Research](../research/index.md) | [Source credits](../credits/index.md) | [Master index](../master-index.md)

[notes]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md#frame-timing-2026-12-05
[port]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_port.cpp
[timer]: https://psi-rockin.github.io/ps2tek/#eetimers
[timer-source]: https://github.com/PSI-Rockin/ps2tek/blob/1c9166066c3ab9ad089a4d12088acaa9476df4b6/index.html
