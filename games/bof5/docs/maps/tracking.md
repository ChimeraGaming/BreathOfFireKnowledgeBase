# [50920] Existing Android Field and Battle Reader

ChimeraGaming's Pixel Navigator documents a USA Dragon Quarter profile. Its Android Java readers at `183ef1b58cb14e33775f539ab59e9f3109f71ae1` provide a second source family for live actors and scene selection, separate from The Bozos' port. No APK, asset pack, connection or gameplay test was used here. [Supported games][support], [README][readme].

## [50921] Field and battle snapshots use different records

| Reader constant | EE address | Requested extent |
| --- | --- | --- |
| `FIELD` | `0x007F6BA0` | 48 records, stride `0x1D0` |
| `BATTLE` | `0x0054F3A0` | 10 records, stride `0x220` |
| `PARTY` | `0x007FC2A0` | First 28 bytes for the leader snapshot |
| `MODE` | `0x007FD760` | Sixteen-byte initial snapshot |
| Camera values | `0x0073B190` | Three floats |

`readNative` takes leader x/elevation/z from `PARTY+0x10/+0x14/+0x18`. These are live EE locations, not raw-save offsets. The field actor pool and enemy battle pool must not be traversed with the same stride. [`DragonQuarterState`][state], [other enemy-record consumers](../scripting/actors.md).

The reader checks a fixed code slice and name marker before accepting its target. This is its own recognition rule, not independent certification of every USA revision or emulator layout. Its helper uses explicit little-endian assembly for scalar fields. [`readNative`, `half`, `integer`, `number`][state].

## [50922] Snapshot guards do not define game limits

The reader treats its mode byte value 2 as battle and rejects values above 5 for a transitional snapshot. That byte is at `0x007FD760`; the port's `kGameMode` at `0x007FD76C`, which compares 3 for battle, is a different field. No equality between these two mode encodings is implied. [State reader][state], [port constants][cheats].

For active battle slots, the tracker follows the status pointer at unit `+0x16C` and ID byte at `+0x176`. A second batch rereads the mode, active flag, pointer and ID before using status data. This reduces mixed-transition reads; it is not an atomic snapshot guarantee.

Its ID below 97, aligned-pointer range, HP/level/name checks and ten-slot iteration are reader acceptance rules. Do not turn them into universal game maxima. [`readNative`][state].

## [50923] Visible actor filtering is a display policy

`parseActors` reads positions at field record `+0x10/+0x14/+0x18` when byte zero has mask `0x02` set. It also requires a pointer at `+0xB0` in its accepted range, finite coordinates and x/z within the selected map bounds plus a five-unit margin.

Those conditions select actors for this companion view. They do not prove that every other field record is unused, invisible in the game or non-colliding. [`parseActors`][view].

## [50924] Scene lookup uses prepared catalog signatures

The tracking view requests 1,024 bytes at each of `0x01EC4000` and `0x01ECA000`. It compares them with prepared map-catalog signatures, first trying a shorter probe and then the full sample for shared probes. An unresolved sample can retain the previous selected map; the code separately tracks shared matches.

This is a companion recognition strategy, not a newly identified native map-ID field. Its catalog, rendered images, top-down images and actor renderings are prepared inputs. They were not fetched, and their package structure must not be presented as an original EMI or collision format. [`poll`, `onAttachedToWindow`][view].

## [50925] Scope, credits and open work

The inspected path supplies read-only memory requests and drawing, not demonstrated map editing. ChimeraGaming's project-owned material is GPL-3.0-only. The README and notices retain separate rights for game maps/data, artwork and dependencies; that license does not relicense Capcom assets. [README][readme], [notices][notice].

Independent runtime checks, complete scene coverage, supported emulator/core revisions, and original native actor/collision consumers remain open. Compare the [native warp contracts](index.md#50904), [event records](../scripting/index.md) and [resource directory](../resources/index.md).

[Return to Maps and World Data](index.md) | [Master index](../master-index.md)

[support]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Documentation/GameSupport/SupportedGames.md
[readme]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/README.md
[notice]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/NOTICE.md
[state]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Android/source/com/chimeragaming/pixelnavigator/games/dragonquarter/DragonQuarterState.java
[view]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Android/source/com/chimeragaming/pixelnavigator/games/dragonquarter/DragonQuarterTrackingView.java
[cheats]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_cheats.cpp
