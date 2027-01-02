# [31260] Encounters and Escape

Random encounters need a valid battle arrangement on the current field, as well as a sufficient step count. Escape has a separate attempt counter, speed calculation and ending path.

This reference credits raulcorreia7 and contributors' US PlayStation `SLUS-00422` source reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`, and glitch-in-the-herring's earlier research where linked. The observations are from source, not a game run. [Existing threshold and enemy-selection tables](../enemies/index.md#31406) are kept in the enemy chapter.

## [31261] What advances the encounter counter

In the ordinary field-step completion path, `Actor_EndFieldStep` adds 1 to `g_EncounterSteps`, or 2 for directions `FACING_UP_RIGHT` and `FACING_DOWN_LEFT`. The check follows this update. These are named engine directions; the counter is not a timer or a count of displayed animation frames. [Step completion][step].

The previously unexplained leader field counter in the threshold check is also used for movement pace. `Party_UpdateWalkSpeed` selects value 4 for its ordinary run branch and 3 for walking. Poison in any field-party record takes the value-3 branch; other walk/game flags can affect the choice. `Area_EncounterCanStart` uses integer `steps * 7 / 10` when that field is below 4, and the unscaled step total otherwise. Thus 100 counter units count as 70 on the value-3 branch. This is source arithmetic, not a claim that every movement task or running animation advances the counter identically. Sources: [pace selection][pace], [encounter check][check].

## [31262] Zones and the start checks

Both zone readers mask X and Y to their low bytes, scan eight-byte rectangles in order and accept inclusive minimum/maximum bounds. The first matching rectangle wins. The inspected loops do not take a zone count or reject a missing match; well-formed coverage is an input assumption. [Zone readers][zone], [current-area reader][check], [zone layout][map].

Reaching the threshold is only one condition. The start check also rejects a disabled threshold, a zone with rate zero, leader field-status bit 0, hidden party members and certain area/draw states. In a non-world-map area, it calls `Area_EncounterBuild(4, 0)`, then checks the party positions against cell-corner mask `0x10`. A failed placement does not clear the step counter in this routine. [Start predicate][check].

The threshold's retained-value branch is also narrower than a fresh roll. When `keep_armed` is nonzero and a threshold exists, the routine compares it with the new zone's unmodified base. It keeps an existing smaller value; otherwise it stores that base without drawing a new random increment or rescanning accessories. This matters when tracing area-load calls to `Area_EncounterRollThreshold(1)`. Sources: [retention branch][check], [area-load caller][area]. Fresh-roll accessory arithmetic remains in [Enemies](../enemies/index.md#31406).

## [31263] A placement attempt can fail

The ordinary build call rotates the encounter direction by one modulo four. It starts from camera scroll coordinates with their low 15 bits cleared, giving a half-unit-aligned origin in the 16.16 coordinate representation. It then chooses a weighted enemy formation and rolls its candidate slots. Those enemy formations are separate from the party's Normal, Attack, Defense, Chain, Magic and Refuge formations. [Build sequence][build], [candidate tables](../enemies/index.md#31407).

The required stages are party placement, enemy placement and a connection filter. The routine then frames the encounter with the camera and checks screen visibility. A later call can choose another direction and roll another formation; passing the counter threshold does not establish one fixed group that must eventually appear. The [collision and camera reference](../maps/runtime.md) explains the underlying reach, connection and projection readers. [Source][build].

## [31264] Party positions and footprints

The source gives Garr and Peco a larger placement key and sorts those entries ahead of smaller footprints. This is a placement order, not a change to the saved party order. Formation, original party slot, party size and encounter direction select the initial offsets. If the sort changes the order, the routine also tries origin nudges. [Party placement][build].

For each party slot, the search makes two passes of up to eight checks. Each pass starts at the formation offset and moves along one axis in half-unit increments; a random bit chooses the axis order. A position must clear already placed party footprints, pass the origin-to-position connection test, pass the map reach check and have no actor found in range. A party slot with no accepted position makes placement fail. [Slot search and predicates][build].

Keep the source's unusual nudge call separate from a corrected geometric interpretation: it passes `g_EncounterOriginCellY` as both starting coordinates to `Area_CanWalkBetween`. No retail test here establishes whether that spelling is intentional or erroneous. The native branch also adds validity checks before reading character-slot mappings for unused party entries; the matching expression does not contain those checks. [Exact branch and call][build].

Players use this. With the formation スクラム (Defense), ペコロス (Peco) or ガーランド (Garr) in the first place and somebody other than Garr in front, a party that walks along the walls meets no fights. The Japanese article supposes that the two large figures find no room. The code above agrees: both have the larger placement key, and one member without a place is enough to stop the battle. That these two are the same thing is our conclusion, and it was not tested here. [RENOTE, page 19](https://renote.net/articles/322948/page/19).

## [31265] Enemy placement and final filtering

The base enemy-position table index is `placed + rolled * (rolled - 1) / 2`. It uses the rolled group size and the number already placed. The routine adds a five-unit offset on one axis, rotates by encounter direction and searches the spawn-offset table in half-unit increments. Map reach and overlap against earlier active enemies must both pass. A failed enemy search removes that candidate rather than forcing its position. [Enemy placement][build].

Next, an active enemy needs a connection to at least one party starting position. Finally, every party position must pass the footprint-on-screen check, while off-screen enemies are removed individually using their own reach and height. At least one enemy must remain. Formation weights and candidate probabilities alone therefore do not describe the final group distribution. [Connection and screen filters][build].

## [31266] Returning to the field

`Game_ReturnFromBattle` waits for camera movement and archive loading to finish, rebuilds the field party, clears `g_EncounterSteps`, restores the random-encounter identifier and rolls a fresh threshold. Ordinary area loading instead calls the retained-threshold mode described above. [Battle return][return], [area-load path][area].

World-map handling is a separate branch. The leader's world-map path can request a battlefield entry and set the walking transition flag; the non-world-map branch performs the local placement checks above. Do not apply local enemy placement directly to every world-map marker or transition. [World-map caller][world], [start check][check].

## [31267] When escape can succeed

`Battle_TryEscape` increments the one-byte attempt counter before deciding:

| Condition, in order | Route |
| --- | --- |
| Encounter identifier is not `BATTLE_ENC_RANDOM` (`0`) | Failure path |
| Ordinary encounter, attempt 3 or later | Success path |
| First or second ordinary attempt | Calculate the speed threshold and roll |
| That roll fails, but `outcome.surprise == 1` | Success path |
| Otherwise | Failure path |

The third-attempt rule does not override the scripted-encounter branch. The favorable-surprise branch also occurs after a random draw on the first two attempts. Sources: [decision order][escape], [encounter identifiers][records].

## [31268] The enemy speed read differs in native builds

The party numerator sums current Agility of unblocked party slots, then divides by `living_party_count`. The enemy loop tests battle slots 3 through 10 and divides its sum by `living_enemy_count`. For valid nonzero counts, both averages use integer division. [Escape routine][escape].

The enemy array index is an important boundary:

| Build branch | Index used after testing battle slot `s` |
| --- | --- |
| `MATCHING=1` | `g_BattleEnemyBattlers[s]` |
| Native | `g_BattleEnemyBattlers[s - 3]` |

The source declares eight enemy records. Matching subscripts therefore start at record 3 rather than record 0, and possible subscripts 8 through 10 lie outside that declared array. The values actually read there require the original memory state; substituting an ordinary average of living enemy records would change the modeled path. The native branch corrects the bias and guards the divisions against zero denominators. These are native behavior changes, not evidence that the original path had those guards. Sources: [caller][escape], `Port_EnemyBattlerIndex` and `PORT_WHEN` in the [portability definitions][port], [array declaration][records].

## [31269] Speed threshold buckets

Let `D` be the signed difference between the two calculated averages. The threshold helper evaluates `(D + 32) / 16` with signed division toward zero, then selects:

| Difference `D` | Base threshold |
| --- | ---: |
| `D <= -48` | 28 |
| `-47..-17` | 32 |
| `-16..-1` | 36 |
| `0..15` | 40 |
| `16..31` | 44 |
| `32..47` | 48 |
| `48..63` | 52 |
| `D >= 64` | 56 |

The negative ranges preserve truncation toward zero. The six ordinary table bytes are `20 24 28 2C 30 34` in hexadecimal; the table is labeled at RAM address `0x800B44F0` in this overlay. These ranges describe the helper's input, including the shifted enemy read above, not a substitute formula using corrected enemy averages. [Threshold helper and table][chance].

## [31270] Bonuses and the inclusive roll

The second attempt adds 8. Finding any unblocked party member with `STATUS_LOW_HP` (`0x2000`) adds another 8, then immediately breaks the scan. It adds one low-HP bonus, not one bonus per marked member. The final threshold is capped at 64. [Source][chance].

Success uses `threshold >= (rand() & 63)`, so equality succeeds. Under a uniform masked draw, its conditional probability is `min(threshold + 1, 64) / 64`. For helper input `D = 0`, a first attempt without the bonus has threshold 40 and succeeds on 41 of 64 possible masked values. This is arithmetic over the source comparison; no RNG distribution or retail success frequency was measured. [Comparison][escape].

## [31271] Escape endings and earlier research

The saved battle counter advances [on entry](../fairy-village/gifts.md#31804), before the outcome; it is not the victory-reward total.

On failure, the routine cancels party turns and enters the action phase. Its bypass of the normal state-event setup is already documented under [enemy battle AI](enemy-ai.md#31233). On success, the source clears enemy battlers, shows the escape message and enters result step 3, the reload/write-back route, rather than the victory payout step. [Success ending][success], [result handlers][ending], [victory rewards](rewards.md).

glitch-in-the-herring's [earlier escape research][notes] documents the shifted enemy read and threshold table. Its per-critical-member bonus formula and strict random comparison differ from this pinned source: the inspected loop breaks after one bonus and accepts equality. Preserve the source/version distinction rather than combining those formulas.

## [31272] Remaining checks

Retail memory traces are still needed for the shifted enemy reads, exact final-group frequencies, placement failures and movement-state transitions. No original map, executable, save or game runtime was loaded. PAL, Japanese and PSP equivalence remains unverified.

Villanover's [Speedrun.com report](https://www.speedrun.com/bof3/forums/2gr7p) describes a possible encounter-suppression party arrangement and explicitly requests replication. It had no replies when inspected. The placement predicates above offer relevant source context; they do not reproduce that report or prove that an arrangement disables encounters everywhere.

[Combat](index.md) | [Maps](../maps/index.md) | [Enemies](../enemies/index.md) | [Master index](../master-index.md)

[step]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_cell_staging.c#L138-L155
[pace]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/party/party_leader.c#L277-L315
[check]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/encounter/area_encounter_check.c#L12-L182
[build]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/encounter/area_encounter_build.c
[zone]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/encounter/area_encounter_zone.c#L5-L37
[map]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/map.h
[escape]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L1861-L1913
[chance]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L2096-L2149
[port]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/port.h
[records]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/battle/records.h
[return]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_camera_look.c#L21-L60
[area]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_update.c#L103-L154
[success]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/15/battle_attack_command.c#L2058-L2090
[ending]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/battle/battle/03/battle_result.c
[world]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/party/party_leader.c#L172-L192
[notes]: https://github.com/glitch-in-the-herring/bof3-notes/blob/7091821fb835d2bedc2f488e10246bf883386798/Mechanics/Battle/Escape.md
