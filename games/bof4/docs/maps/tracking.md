# [40980] Existing Android Map and Actor Reader

ChimeraGaming's Pixel Navigator has a USA PlayStation IV profile and Java map/actor readers at `183ef1b58cb14e33775f539ab59e9f3109f71ae1`. This is an existing Android companion, separate from plaught-armor's native port. Its source supports a viewer/tracker classification; map editing was not established. No APK, game-data pack or emulator connection was tested. [Supported versions][support], [project README][readme].

## [40981] Camera bytes and address origins

`Bof4FieldActors.update` requests the field ID at `0x11C944`, NPC bytes at `0x1172B0`, party objects at `0x116FB0`, palette data at `0x38200`, a bank directory at `0x83800`, the selector at `0x1172AF` and eighteen camera bytes at `0x1381BC`. These are the reader's PS1 memory offsets, rather than the `0x80xxxxxx` CPU addresses used elsewhere in this guide. Do not transfer them to a save-file buffer. [`Bof4FieldActors`][actors].

`Bof4FieldMap.update` requires eighteen bytes, decodes nine signed little-endian halfwords and checks each transformed row's squared length against 2 with tolerance 0.03. Its normalization divides by `4096*sqrt(0.5)`. That extra display normalization belongs to the companion; it does not redefine the game's fixed-point matrix format. [`update`, `matrix`][map].

## [40982] Companion packs are not retail containers

The field renderer loads `geometry/<area>.bin` through its asset provider, accepting magic values `0x31564642` or `0x32564642`. Its decoded objects include palettes, textures, floors, scenes and props. The actor reader accepts a separate `BOF2`-tagged bank with animation, palette and metadata sections.

Those checks describe Pixel Navigator's prepared inputs. They are not EMI magic values or proof that the original disc uses those wrappers. `resolve` also declines geometry marked `RuntimeDependent`; the presence of a profile does not establish complete scene coverage. [`mesh`, `resolve`][map], [`source`][actors].

## [40983] Live refresh and attribution

The actor reader derives an area name from the field ID and skips its `E005` case. It refreshes the party sprite-bank cache when the directory bytes or area change, then clears decoded sprite/atlas caches. Camera-aware projection and actor refresh are concrete source paths, rather than a screenshot-only feature claim. Their behavior on hardware remains untested here. [`update`][actors], [`coordinates`, `project`][map].

ChimeraGaming is the project author. Its README identifies original project material as GPL-3.0-only and expressly keeps game artwork, extracted maps/data and third-party libraries under their own rights. The notices retain dependency and provenance credits. This guide summarizes the source and links it without copying packs or implementation. [License scope][readme], [notices][notice].

[Native-port editor](index.md#40905) | [Original field geometry](../graphics/index.md) | [Field actors](../graphics/sprites.md) | [Master index](../master-index.md)

[support]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Documentation/GameSupport/SupportedGames.md
[readme]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/README.md
[notice]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/NOTICE.md
[actors]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Android/source/com/chimeragaming/pixelnavigator/games/breathoffireiv/Bof4FieldActors.java
[map]: https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Android/source/com/chimeragaming/pixelnavigator/games/breathoffireiv/Bof4FieldMap.java
