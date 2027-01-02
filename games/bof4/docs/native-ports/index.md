# [40400] Native Ports and Recompilations

The two projects compared below translate the US PlayStation game's MIPS instructions ahead of time. Both retain recreated PlayStation hardware around the translated code. They are distinct from Capcom's [official Windows releases](../releases/index.md). The related Yorae fork is also covered under [field-editor support](../maps/index.md#40906).

<!-- illustration:bof4-yorae-battle-hud -->
![Nina faces two Eye Goo enemies, with a redrawn HP/AP display near her feet.](https://raw.githubusercontent.com/richenberg/yorae-breath-of-fire-iv-recomp/29f69709d26aded086490e8cd7bb897784107df8/site/shots/battle.webp)

*Yorae's battle screenshot shows its redrawn HUD over the field. It illustrates this native project's display, rather than a retail PlayStation capture.*

Yorae native project at 29f6970, based on USA SLUS-01324; project display. Capcom (game imagery); richenberg (Yorae project and screenshot publication); plaught-armor (upstream port); GitHub (host). Capturer not separately named. [Source](https://github.com/richenberg/yorae-breath-of-fire-iv-recomp/blob/29f69709d26aded086490e8cd7bb897784107df8/site/index.html#L533-L537).
<!-- /illustration:bof4-yorae-battle-hud -->

<!-- illustration:bof4-nk-battle-display -->
![The battle display of the Japanese PlayStation version, for comparison. ニーナ (Nina), マスター (Ershin), クレイ (Cray), サイアス (Scias), リュウ (Ryu) and アースラ (Ursula) stand against two シャドウ (Shadow). Each portrait shows HP above and AP below.](https://assets.st-note.com/img/1744668644-CH8k1YxaDR5EI7T2uy9wZlGF.jpg)

*The battle display of the Japanese PlayStation version, for comparison. ニーナ (Nina), マスター (Ershin), クレイ (Cray), サイアス (Scias), リュウ (Ryu) and アースラ (Ursula) stand against two シャドウ (Shadow). Each portrait shows HP above and AP below.*

Japanese version; photo of the screen. Capcom (game imagery); N.K. (カプコンはアクションだけじゃない！ 失われた竜の息吹は蘇るのか。ブレスオブファイアⅣの魅力を語る。). [Source](https://note.com/joyous_camel929/n/ncfdcbe9040db).
<!-- /illustration:bof4-nk-battle-display -->

## [40401] Project comparison

| Project | Inspected version | Language and framework | Platform evidence | Source license |
| --- | --- | --- | --- | --- |
| [rages4calm / BreathOfFire4PSXRecomp](https://github.com/rages4calm/BreathOfFire4PSXRecomp/blob/d1cf021ba2660f5773b63bdbea9aaaf586b41a80/README.md) | Pin d1cf021ba2660f5773b63bdbea9aaaf586b41a80; release v0.2.5 | C++, psxrecomp | Release metadata lists Windows x64, Linux x64 and Android ARM64 packages | PolyForm Noncommercial 1.0.0 |
| [plaught-armor / bof4-recomp](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/README.md) | Pin 8906ac0181269f2f9845b8f4d2cd9e44de643fc4 | Odin, ps-recomp | Author tests Linux x86-64; Windows scripts and macOS are untested | GPL-3.0 as declared |

The framework names differ. Do not treat psxrecomp and ps-recomp as interchangeable dependencies. Neither project's function inventory is a binary-matching percentage or evidence that every game system has been rewritten as ordinary source.

## [40402] rages4calm's project

The [pinned README](https://github.com/rages4calm/BreathOfFire4PSXRecomp/blob/d1cf021ba2660f5773b63bdbea9aaaf586b41a80/README.md) requires an owned US SLUS-01324 disc in CUE/BIN or CHD form. Its launcher accepts the user's game data. Windows launch instructions name .NET 8 Desktop Runtime x64 and OpenGL 3.3. Source builds use CMake and Python; follow the checked upstream instructions rather than substituting the Odin project's commands.

[Release v0.2.5](https://github.com/rages4calm/BreathOfFire4PSXRecomp/releases/tag/v0.2.5) was published December 29, 2026. Its package list was inspected, but nothing was downloaded or run here. The author reports automatic story runs to both endings with weakened enemies and expressly states that a person has not completed a full playthrough. Controller and platform coverage have separate limits. These statements do not establish retail fidelity.

The source uses [PolyForm Noncommercial 1.0.0](https://github.com/rages4calm/BreathOfFire4PSXRecomp/blob/d1cf021ba2660f5773b63bdbea9aaaf586b41a80/LICENSE). It is source-available under a noncommercial restriction; it should not be described as unrestricted open-source software. Framework and other dependency notices still apply.

## [40403] plaught-armor's project

The [build guide](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/README.md) generates translated game code locally from the owner's US disc. It names Odin dev-2026-10, SDL2 on Linux, the ps-recomp submodule and about 10 GB of build RAM. Vulkan rendering requires Vulkan 1.3 and specified features, including dynamic rendering local read and 64-bit shader operations; a software renderer is available.

Its [architecture notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/architecture.md) describe translated function dispatch, an interpreter fallback, BIOS high-level emulation, GPU/GTE and other device implementations. No proprietary BIOS image is required by the documented setup. This architecture still models PlayStation hardware; a native executable does not imply that the game engine has been independently reimplemented.

The [overlay research](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/overlays.md) and [disc-file documentation](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md) are useful sources even without building the port. Features in its quality-of-life layer can change loading, graphics, maps or battle behavior. Attribute those to the port, rather than to the original game. Upstream declares [GPL-3.0](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/LICENSE).

## [40404] Research and compatibility limits

The [save-operation reference](../save-data/operations.md) follows the Odin port's limited camp-menu hooks, autosave timing and failed-write bookkeeping. Its [card converter](../save-data/cards.md) has a separate raw-file and allocation boundary.

No project was built or played for this guide. No generated game code, original data or binaries are included. Matching methodology, exact disc hashes, mod combinations, full-playthrough behavior and physical-device performance remain separate checks.

The C++ project's function documentation credits plaught-armor's research for names and descriptions. This guide also credits the original source: an address repeated by a later project is not a new discovery here. See [credits](../credits/index.md) and [technical specifications](../technical/index.md).

[Return to the master index](../master-index.md)
