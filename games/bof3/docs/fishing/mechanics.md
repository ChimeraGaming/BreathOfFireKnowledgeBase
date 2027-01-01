# [31720] Fishing Mechanics

This reference follows Raul Correia and contributors' US PlayStation reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. It extends the [fishing overview](index.md) with the actual casting, lure, fish and catch paths. The earlier fishing research by [glitch-in-the-herring](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Fishing/Catching.md) provides useful comparisons and is credited where its descriptions differ.

<!-- illustration:bof3-labyrinth-barramundi-in-31720-japanese -->
![Catching a バラムンディ in the ダウナ area brings up its size, 100 cm, and its 450 points. The total score and fishing rank are shown below.](https://nblog.cnobi.jp/v1/blog/user/816e2cead1c6bb7c1ffd4621b991000b/1364992983)

*Catching a バラムンディ in the ダウナ area brings up its size, 100 cm, and its 450 points. The total score and fishing rank are shown below.*

Japanese PlayStation version; photo of the screen. Capcom (game imagery); 今日も迷宮を往く (ブレスオブファイアⅢを今更プレイ 18日目 「忘れ物の回収を」). [Source](https://labyrinthwalk.no-mania.com/Entry/815/).
<!-- /illustration:bof3-labyrinth-barramundi-in-31720-japanese -->

<!-- illustration:bof3-rpgfan-catch-message -->
![CATCH! appears beside the line. This screen also shows the time left and a score.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-III-ss-059.jpg)

*CATCH! appears beside the line. This screen also shows the time left and a score.*

English screenshot from an RPGFan gallery; version and region not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iii-screenshots/).
<!-- /illustration:bof3-rpgfan-catch-message -->

The findings come from source inspection, without original game files or a runtime test. PAL, Japanese and PSP equivalence remains unchecked. Function names below belong to the reconstruction.

## [31721] State and update paths

The scene has separate ready, cast, wait, hooked, snagged, line-broken, escaped, reset, menu, survey and exit modes. Fish separately move through appearance, swimming, turning, chasing and fighting. A lure in the water is not automatically a hooked fish.

`Fishing_RunFrame` calls the party update, fish update, camera and actor dispatch. The fish update visits 30 actor slots and dispatches each active fish's mode. Menu/transition drawing can instead call `Fishing_RunSceneFrame`, which omits that fish-update call. These are distinct update paths, rather than a single continuously advancing timer. [Scene definitions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.h#L64), [frame functions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L7062), [fish dispatcher](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L5986).

## [31722] What each rod changes

The rod fields affect several different operations. A larger cursor is not a longer cast, and a high casting-bar speed is not faster movement of a caught fish toward the bank.

| Rod | Cast step / sweep | Range byte `R` | Cursor size `s` | Return / left / right / fast cursor speeds | Left / right failure counters |
| --- | --- | ---: | ---: | --- | --- |
| Wooden Rod | 8 / back and forth | 50 | 0 | -1 / -2 / +3 / -3 | 15 / 15 |
| Bamboo Rod | 16 / wrapping | 65 | 0 | -2 / -3 / +4 / -4 | 15 / 15 |
| Deluxe Rod | 2 / accelerating | 65 | 1 | -1 / -2 / +4 / -3 | 15 / 20 |
| Angling Rod | 20 / back and forth | 95 | 1 | -2 / -3 / +5 / -5 | 10 / 10 |
| Spanner | 20 / back and forth | 65 | 2 | -1 / -2 / +5 / -4 | 20 / 20 |
| Master's Rod | 20 / back and forth | 95 | 2 | -2 / -3 / +5 / -5 | 20 / 20 |

The six rows are in accessory-ID order 46 through 51. Source: [rod initializers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/data.c#L581), [rod field declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/fishing.h), [accessory IDs](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/item.h). The older [equipment notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Fishing/Equipment.md) identify the same rod-table structure; the current declaration names the formerly blank fast-return field.

A size value of zero still gives a cursor band: its width is `8*s + 24`, or 24, 32 and 40 for the three stored sizes. The fight compares the fish cursor with boundaries `center - 4*s - 12` and `center + 4*s + 12`. [Gauge drawing](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L1030), [fight comparisons](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L6343).

## [31723] Casting power and distance

The casting gauge ranges from 0 to 255. Sweep mode 0 reflects at either endpoint. Mode 1 reaches 255 and restarts at zero on the next update. Mode 2 uses a changing velocity rather than the same fixed step throughout the sweep. [Gauge initialization and sweep](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L538).

For a selected bar value `P`, the launch calculation is:

```text
distance = floor(R * P / 255) + 8
target_y = launch_y - distance * 32768
```

Positions use 16.16 fixed point, so 32768 is half a coordinate unit. The range byte by itself is therefore not the complete launch displacement, and these coordinates should not be relabeled as physical metres without establishing the display conversion. The camera target is clamped separately. [Launch routine](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L654).

## [31724] Lure types and vertical movement

The low nibble of `type_flags` selects one of six species-preference columns:

| Type | US accessories | Bottom-snag threshold |
| ---: | --- | ---: |
| 0 | Sinker, Float, Hanger, Deep Diver | 2 |
| 1 | Worm, Spirit, Caro, Heavy Caro | 0 |
| 2 | Toad, Baby Frog, Frog, Fat Frog | 8 |
| 3 | Old Popper, Popper, Top, Dogwalker | 16 |
| 4 | Coin | 0 |
| 5 | Ding Frog | 0 |

The last column is compared with `rand() & 15` when the lure reaches terrain and the frame-counter mask permits a check. It is not a per-second rate. The ordinary type-0 through type-3 groups have base tiers 0 through 3; Coin and Ding Frog use tier 3. [Lure initializers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/data.c#L591), [bottom contact and input](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L4275).

Idle, reeling and sideways movement use three different signed 32-bit 16.16 vertical velocities at offsets `+0x00`, `+0x04` and `+0x08`. The first Worm row has rates -1, +4 and +4 in `TO_COORD(1)` units: it sinks idle and rises when moved. Other rows can behave differently.

This typed layout and the complete 20-byte assertion resolve the source-level width question left open by the older [lure notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Fishing/Lure.md), which called the groups 16-bit despite spanning four-byte regions. This is a comparison of declarations and consumers, not an independent retail-byte measurement. [`FishingTarget` and assertions](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.h#L407), [lure movement](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L794).

## [31725] Technique input and temporary attraction

Technique recognition uses fresh presses of the reel button or left/down/right directions. Holding a button is not another fresh press. Four pattern trackers run together:

| Pattern | Press/pause sequence | Tier addition |
| --- | --- | ---: |
| 0 | Press, pause, press, pause | +1 |
| 1 | Press, press, pause | +2 |
| 2 | Press, press, pause, press, pause | +3 |
| 3 | Press, press, pause, pause, press, pause, press | +4 |

After a nonterminal step, its timer is set to 12. A required press succeeds when the remaining timer is below 4; a pause step advances without a fresh press when the timer reaches zero. Wrong timing resets that tracker. These are update-counter rules, not milliseconds. [Patterns](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/data.c#L567), [input recognition](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L5804), [pattern progression](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L5827).

On completion, the tracker offers `base lure tier + pattern addition`. It replaces the current attraction tier only if it is at least as high, and refreshes the lure's decay counter. The normal lure rows set that counter to 30. The floating-lure update later lowers an elevated tier one step per counter expiry until it returns to the base. A technique is a temporary state change, not a permanent upgrade to the lure item. [Technique completion](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L5827), [decay](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L794).

## [31726] Approaching and taking the lure

A fish can chase only through the appropriate waiting/lure state. Range uses the current attraction tier, base lure tier and the shared actor-range check. Manillo with a Coin has a special early range branch; the later bite-position check still applies. [Range eligibility](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L6882).

Chase behavior compares current attraction tier with that species' preference for the lure type, clamps the difference to -1 through 3, then chooses heading deviations. A negative difference can turn a fish away; the highest difference follows more directly and can take a doubled movement step.

The bite gate checks all of these:

- The lure and scene are in the waiting state, with no fish already hooked and no blocking popup.
- Absolute horizontal and along-pond differences are each no more than `0x7FFF` in 16.16 coordinates.
- Absolute integer height difference is below `0x400`.
- The species' bite threshold beats a four-bit random draw, unless lure flag `0x80` bypasses that draw.
- The species' preference value for that lure type is not 9.

Flag `0x80` therefore does not make every species bite every lure at any distance. It bypasses one random test; state, proximity and forbidden preference remain separate. [Chase and bite](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L6180), [proximity checks](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L6918).

## [31727] Tension, line failure and escape

The fish-fight update counts consecutive comparisons outside the rod's cursor band. Returning inside resets the counter. Reaching the rod's threshold resets the counter and enables a distance-dependent random test; threshold contact alone is not an unconditional failure.

| Fish cursor position | Additional condition | Result of successful distance test |
| --- | --- | --- |
| Greater than the upper signed boundary | Reel selection is negative and fish pull step is positive | Line-broken scene |
| Less than the lower signed boundary | No corresponding reel/pull condition in this branch | Escaped scene |

The helper computes a byte-masked distance and compares a four-bit draw with thresholds 1, 2, 4, 8 or 14. Its width input uses multiplier 1 on the upper-side check and 2 on the lower-side check. Preserve the signed-byte reads, unsigned boundary bytes and masks when interpreting exact edge cases; a simple continuous distance formula can hide their behavior. [Failure branches](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L6343), [distance helper](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L6764).

The fight also enters the line-broken scene if the fish's along-pond coordinate reaches `0x8000` or below. The older [catching notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Fishing/Catching.md) discuss both sides as rod snapping. The inspected dispatch tables distinguish **line broken** from **fish escaped**, and neither path removes the rod item.

## [31728] Stamina and pull behavior

The fight groups current stamina `S` using the fish's initialized maximum `M`. Let `Q = floor(M/4)` and `H = floor(M/2)`:

| Current stamina | Behavior grade |
| --- | ---: |
| `S < Q` | 3 |
| `Q <= S < H` | 2 |
| `H <= S < 3*Q` | 1 |
| Otherwise | 0 |

The decision timer is `(8 - grade) * ((rand() & 3) + 1)`. Decisions can select a jump, pulling, an idle phase or a retreating cursor step, using successive random draws. Stamina changes are clamped to `0..M`. Jump selection removes 5; other changes depend on the signed pull-step byte and explicit frame-counter masks. This is more detailed than draining a fixed amount whenever the player reels. [Fight and timers](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L6343), [stamina clamp](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L6736).

There is an important table-index detail. Cue 0 uses the separate 16-byte `g_FishingPullPatterns` block. Cues 1 through 22 read the `pull_odds` block stored in the preceding species row. The native-port helper preserves that address relationship while keeping host accesses inside a declared object. Reading the current species row's similarly named field would shift the behavior data by one. [`Fishing_GetPullOdds` and address explanation](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.h#L755).

## [31729] Which failures consume a lure

| Scene | First handler | Equipped lure removed? |
| --- | --- | --- |
| Snagged | `Fishing_LureConsume` | Removal of one is attempted |
| Line broken | `Fishing_LureConsume` | Removal of one is attempted |
| Escaped | `Fishing_FailStart` | No lure-removal call in this path |

The consume function uses the normal item-removal routine. When that routine returns zero, it clears the equipped lure ID and cached count. It does not remove the equipped rod. [Failure dispatch tables](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/data.c#L393), [consume function](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L4970).

## [31730] Spawned length and initial stamina

Each spot supplies counts by species. Length does not come from a uniform draw across the final size range. The source starts with an eight-bit random value, repeatedly subtracts `floor(L/2)` while it exceeds the species' catch limit `L`, then clamps it upward to at least `floor(L/2)`.

Initial stamina is calculated from that folded length `l` and species stamina scale `B`:

```text
stamina = floor(B * floor(10*l/L) / 10)
```

When length equals `L`, most species can then gain extra length while successive random low bits remain set. The bounded loop includes the `floor(L/10)` endpoint. Species index `0x15` is excluded from that bonus branch. Stamina was already initialized before the bonus, so the bonus does not rerun the stamina calculation. [Complete spawn routine](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L5898).

The older [fish notes](https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Fishing/Fish.md) record the folding and stamina formula. The inspected routine additionally establishes the lower clamp and post-stamina bonus order. Observed maximum lengths in a player guide should not be substituted for a proven universal maximum.

## [31731] Records, inventory and the session counter

After a successful landing, `Fishing_CatchRecord` compares the fish length with its saved species byte and writes a new record only when larger. This occurs before the catch-page code attempts to add an ordinary fish item. A full inventory takes a separate message path; the inspected path does not roll the best-length record back. Manillo uses the special shop-choice path rather than adding an ordinary fish item. [Record write](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L4575), [catch page and item insertion](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L4740).

The separate saved `fishing_sessions` word at payload offset `0x764` increments in `Game_FishingEnd`, immediately before fish spawning during scene entry. That is a session-entry path, not a per-cast or per-catch increment despite the function's name. [Entry routine](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_camera_look.c), [saved field](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h).

The [overview's score calculation](index.md#31703) remains the reference for converting saved lengths into points; these records and counters are different quantities.

## [31732] Source boundaries and remaining questions

The local header defines 22 ordinary `0x24`-byte species rows followed by a `0x14`-byte Manillo record without its own pull-odds block. That is more precise than treating all 23 entries as identical 36-byte records. [Species declarations](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.h#L366).

The older catching notes describe changes every three frames. The inspected functions establish update calls and several explicit frame-counter masks, but this review did not reproduce their relation to displayed frames or physical time. Rod size also affects the held-reel mask in `Fishing_FlashHookedFish`; it is not evidence of different fish travel distance per successful pull. [Held-reel updates](https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area030/04/area030_04.c#L4472).

Still needed: original-input timing traces, exact controller-to-technique behavior at timing boundaries, signed-byte failure-edge checks, all spot-to-entry mappings, and regional comparisons. No rod/lure behavior, random sequence, inventory outcome or displayed length was tested in the game.

[Back to Fishing](index.md) | [Equipment and Items](../master-index.md#31300) | [Masters and Giotto](../masters/index.md#31604) | [Source findings](../research/index.md#32502)
