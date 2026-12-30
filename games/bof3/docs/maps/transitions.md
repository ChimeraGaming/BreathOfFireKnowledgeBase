# [30940] Area Changes and Camp Returns

Exit lookup, loading and returning from camp use different state. These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. No original map, save or game runtime was used. [Source project][project].

## [30941] Exit lookup stages a destination

`Area_RequestLinkAtCell` returns false after finding an exit and true when none matches. It fills the pending area, X, Y and facing fields and chooses entry metadata. It does not itself assign `g_GameRequest`. [Reader][links]. The [exit-record reference](../scripting/flags.md#32026) covers twelve-byte records, conditional/default rows and the wiki's index disagreement.

The reader extracts entry bits 4-6 into scratch byte 1, then masks the stored entry byte with `0x8F`. The map-loading bit survives, while those three middle bits take another route. Their complete downstream use remains open. [Reader tail][links].

Callers differ. The field-step `0xA7` branch invokes lookup, sets `GAME_REQUEST_AREA_CHANGE` and requests the actor's script without testing the lookup's return. A world-map `0xC0` branch invokes lookup without setting that request in the same branch. This does not establish safe behavior for a cell whose expected exit record is missing. [Field-step callers][step].

## [30942] Requests and same-area setup

`Game_RequestAreaChange` stores the destination, chooses entry metadata and sets `GAME_REQUEST_AREA_CHANGE`. Its area-ID guard is inside `PORT(...)`, absent from the matching build. It is not an original-game range check. [Request][change].

`Game_UpdateField` marks entry pending, runs the selected transition effect and changes to area-load mode. `Game_UpdateAreaLoad` calls `Game_EnterArea`, which loads the AREA archive only when the area ID differs and the active request is an area change. A same-area request skips that archive branch but still clears actors, rebuilds party state, initializes the renderer, runs setup and invokes the optional area callback. [Modes][update], [entry routine][change].

The routine retains the previous area and scroll-target position. A set chapter-advance bit advances the scenario byte, skipping ID 16, before area setup. This is control flow, not a complete story-prerequisite map. [Entry order][change], [broader engine sequence](../engine/index.md#30805).

## [30943] Entry bit `0x80` changes placement

`Game_EnterArea` copies entry bit `0x80` into `AREA_WALK_MAP_LOADING`. In the non-fishing placement path, `Game_SpawnParty` then stores supplied X/Y as the scroll target and returns before ordinary party positioning. Earlier record/sprite preparation still runs; this does not mean no party records are created. [Entry flag][change], [preparation and placement][spawn].

The later map-loading branch calls `Scene_SetupParty` with the lower seven entry bits. Without the high bit, placement chooses `Game_PlaceParty` or the leader-anchor path according to game flag `0x800`. Fishing has its own positioning branch. One entrance-coordinate rule cannot describe all these area types. [Entry completion][change], [placement][spawn].

## [30944] World-map points and camp destinations

`Game_SetEntryFromWorldMapPoint` acts only on cell code `0xA0`. It searches the current point list by integer X/Y, then stages the point's area ID, entry X `14.5`, entry Y `65` and point-type byte as facing. The loop has no explicit count limit. For other cell codes it returns without refreshing those fields. This function alone does not establish valid destinations for every other accepted world-map cell. [Point reader][world-point].

Despite its name, `Game_TryWorldMapExit` selects a camp destination. Its argument is unused. Outside the Desert of Death map, it looks up the current world-map area in ten rows: [camp selector][camp], [destination table][destinations].

| World-map rows | Camp destination | Integer X/Y |
| --- | --- | --- |
| Yraall, Yraall before Nue, Wyndia, Momo's Tower, Rhapala, Urkan Tapa and Dauna | `CAMP_ANGEL_TOWER`, area 90 | 19, 22 |
| Steel Beach | `ADULT_CAMP`, area 187 | 36, 44 |
| Kombinat | `CAMP_MORE` | 19, 22 |
| Dragnier | `CAMP_EVEN_MORE` | 19, 22 |

Area numbers follow the [USA area enum][area-types].

The desert branch instead tests `g_AreaSceneScriptActive`. Zero selects area 191 at `(30,22)`; nonzero selects area 192 at `(19,22)`. Both branches stage facing 4. Source identifiers describe the table; they are not a new map-name database. [Selector and table][camp], [data][destinations].

## [30945] Camp eligibility has separate gates

The selector first rejects game flag `0x4000` and masked loaded-character index `0x0C`. Their gameplay meanings are not assigned here. Outside the desert it also rejects `AREA_WALK_TRANSITION` and cell codes `C0 A0 A1 AE AF 91 26 27 28 29 2C`, using an `FF` sentinel. Passing these checks still requires a matching destination row. The desert branch bypasses the cell/transition checks after the two common gates. [Selector and blocked-cell reader][camp], [cell list][destinations].

`Game_WorldMapRequest` gives Enter and Start different paths. Enter can select a point destination or special scene. Start calls the camp selector, stores a return position and requests the staged camp area. A camp shortcut is not the same operation as entering a world-map point. [Input paths][world-request].

## [30946] The saved return record

`SaveData.return_point` begins at payload offset `0x768`. Its twelve-byte layout is: [save declarations][save].

| Relative | Payload | Field | Width |
| --- | --- | --- | --- |
| `+0x00` | `0x768` | X | 32 bits |
| `+0x04` | `0x76C` | Y | 32 bits |
| `+0x08` | `0x770` | Area ID | 16 bits |
| `+0x0A` | `0x772` | Pending byte | 8 bits |
| `+0x0B` | `0x773` | Facing byte | 8 bits |

These are save-payload offsets, not memory-card wrapper offsets. This is also separate from the Fairy Village return-armed byte described in the [village state reference](../fairy-village/state.md).

The world-map Start path copies the current actor's X/Y and current area, then increments the pending byte; it does not write facing there. The menu-to-camp path assigns pending to 1 and stores a jittered facing when no return is pending and the current area is a world map or the desert map. Its return branch clears pending and event flag 119 (`0x77`), then requests the saved X/Y with `FACING_DOWN_RIGHT`, rather than the saved facing byte. [Start writer][world-request], [menu writer and return][menu-return]. This does not account for every possible writer or edited-save state.

## [30947] Return triggers are narrower than an armed flag

`Scene_TestReturnPoint` excludes `ADULT_CAMP`. It then requires all of these conditions: [return hook][return].

- The low byte of `g_GameRequestFlags` equals `0x40`.
- `g_GameCellType` equals 1.
- The cell at candidate X and candidate Y plus half a cell has code `0xA1`.
- Candidate Y is greater than `0x107FFF`.
- Event flag 119 (`0x77`) is set.

On success it clears pending and flag 119, then requests the saved area and coordinates with `FACING_DOWN_RIGHT`. Testing equality with `0x40` is stricter than testing whether that bit is present. [Exact predicate and request][return].

A separate field-step branch runs when the `0xA6` corner test returns false. It requests the actor script, clears pending and requests the saved destination with the same fixed facing. That branch does not clear event flag 119 locally. Its full map/callback context remains open. [Field-step return][step].

## [30948] Sources and remaining gaps

Raúl Correia and contributors provide the source and the [area-system notes][wiki]. The notes explain the broader layout; the exact functions above distinguish exit lookup from the callers that issue a request.

The remaining work is to follow all return-record writers, the scratch entry bits, scene-specific placement overrides and the assumptions behind same-area requests. Other regional PlayStation releases and PSP need their own evidence. These observations do not establish that an editor supports every transition or scene type.

Related: [map representation](representation.md), [collision and height](runtime.md), [engine sequence](../engine/index.md#30805), [encounters and battle return](../combat/encounters-and-escape.md), [findings](../research/index.md#32502), [master index](../master-index.md).

[project]: https://github.com/raulcorreia7/bof3-decomp
[links]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/area/map/area_link_request.c
[change]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_area_change.c
[update]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_update.c#L103-L214
[step]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/actor/motion/actor_cell_staging.c#L30-L131
[spawn]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/battle/game_battle_start.c#L539-L683
[world-point]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_action_requests.c#L304-L338
[camp]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_action_requests.c#L166-L228
[destinations]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L3113-L3133
[area-types]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/area/map.h
[save]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h
[world-request]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_action_requests.c#L233-L298
[menu-return]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/mode/game_update.c#L284-L345
[return]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/state/scene/scene_return_point.c
[wiki]: https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/systems/areas.md
