# [51980] Native-Port Checkpoints

The default USA port build at `d96abd4` declares BozoEngine `0.7.93`; this reference inspects its tag commit `82209c15`. Checkpoints are separate from retail saves, SOL transfers, PS2 cards and PCSX2 states. No snapshot, original game data or upstream runtime was loaded or generated here.

## [51981] Header and host-byte encoding

The engine writer emits this header, then archive bytes without added alignment:

| File position | Field |
| --- | --- |
| `+0x00` | Eight bytes `BOZOSAVE` |
| `+0x08` | u32 format version, currently 1 |
| `+0x0C` | u64 game-tag byte count |
| `+0x14` | Tag bytes without a terminator |
| After the tag | Archive sections |

V supplies tag `SLUS-20499`. The reader checks magic, version and tag. Scalar `io` copies native host bytes without endian conversion: fields are little-endian on a little-endian host, rather than having an independently defined cross-endian encoding. Strings/containers use u64 counts; the helper rejects counts above `2^32`. That guard is not a game-data capacity. [File code][state]; [archive walkers][header]; [V tag][main].

## [51982] Ordered sections and build compatibility

`Archive::begin` reads a counted name, checks the expected name, then a u64 payload length. It checks that extent against the file, and field reads are bounded by the active section. `Archive::end` requires complete payload consumption. Fields inside a section follow a fixed order rather than individual name/type descriptors.

Sections run in registration order. A missing section is optional only when its entry has an `absent` callback and the next name differs; duplicate registrations are rejected. Format version 1 and a matching game tag therefore do not establish compatibility after section layouts change. [Boundary code][state]; [`serializeSection` and registration][header].

## [51983] Snapshot point and V's additions

The engine design places snapshots at a dispatcher safe point with no guest call left on the host stack. Requests wait for that point. Resumable library actions use typed continuation data; pending components can defer saving. Its other-game test examples are not V results. [Engine design][design].

V registers section `bofdq`, serializing `audioState`, `bofdq::tex::state` and `bofdq::vu1::state` in that order, with `audioUnsaveable` as its readiness callback. Its notice identifies compiled IOP-host, GS-local texture and VIF1/VU1 state. GS registers are excluded because the game sets them again each frame, according to the port source. [V section][port-state].

The texture hook saves its packet registry, GS memory and generation counters. Loading clears decoded texture/content caches and CLUT slot descriptors. Backing data and derived caches have different restore paths. [Texture serializer][texture].

## [51984] Runtime recovery and disk replacement

The engine documentation describes a pre-load runtime snapshot for recovery from failed mid-run loads. Disk writing is separate: write `path.tmp`, close, remove the old target, then rename the temporary file. The code reports failures; no transactional filesystem behavior was tested here.

The design includes in-memory card state among library data. It does not establish that every external card file, recording or host resource is rewound. [Recovery scope][design]; [writer sequence][state].

## [51985] Dependency and license boundary

V's CMake includes its engine-fetch code and adds the resolved source tree. The default manifest declares `0.7.93` and an expected archive hash; `BOZO_ENGINE_DIR` can override that dependency. The manifest's source archive was not downloaded or verified here. [Build wiring][cmake]; [pin][pin]; [fetch code][fetch].

The inspected engine tag credits The Bozos, boubou666 and Arzaroth, under MIT. Its code and version are a separate work from the V port and Capcom's game data. [Engine license][license].

Complete cross-build recovery, every optional component, original save/SOL serialization and game comparisons remain unverified. A checkpoint does not establish the original SOL transfer rules.

[Retail/raw saves](index.md) | [Card containers](containers.md) | [GS state](../file-formats/gs-textures.md) | [Native port](../native-ports/index.md) | [Master index](../master-index.md)

[state]: https://github.com/TheBozos/BozoEngine/blob/82209c15ccd9918ee78c4f4fa2fada8d455ea611/runtime/core/state.cpp
[header]: https://github.com/TheBozos/BozoEngine/blob/82209c15ccd9918ee78c4f4fa2fada8d455ea611/runtime/include/bozo/state.h
[design]: https://github.com/TheBozos/BozoEngine/blob/82209c15ccd9918ee78c4f4fa2fada8d455ea611/docs/save-states.md
[license]: https://github.com/TheBozos/BozoEngine/blob/82209c15ccd9918ee78c4f4fa2fada8d455ea611/LICENSE
[main]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_main.cpp
[port-state]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_state.cpp
[texture]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_tex.cpp
[cmake]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/CMakeLists.txt
[pin]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/cmake/bozo_engine.json
[fetch]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/cmake/bozo_engine_fetch.cmake
