# [10400] Native Ports and Recompilations

Two inspected projects target different original machines. Their upstream platform and compatibility claims have not been reproduced in this survey.

[SNES](#10401) | [GBA](#10402) | [Build requirements](#10403)

## [10401] SNES recompilation

[rages4calm's BreathOfFireSNESRecomp](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/README.md) uses RetroPortingToolKit's snesrecomp and requires the user's USA SNES image. It advertises Windows, Linux and Android, plus optional widescreen, gameplay changes and user-supplied patches.

<!-- illustration:bof1-native-bestiary -->
![The Field Guide bestiary lists enemies and shows selected Frogr statistics and encounter information.](https://raw.githubusercontent.com/rages4calm/BreathOfFireSNESRecomp/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/images/field-guide-bestiary.png)

*The native Field Guide can also present enemy records. Its displayed statistics and encounter notes belong to this project interface.*

USA SNES-based native project at 492eeec; added interface. Capcom (original game imagery); rages4calm and contributors (native project and screenshot publication); GitHub (host). Capturer not separately named. [Source](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/README.md#screenshots).
<!-- /illustration:bof1-native-bestiary -->

Its generated code is not a complete replacement for the console execution model. In the [recompiler contract](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/README.md), `emit=false` retains an interpreted boundary; `emit=true` requests analysis, and only proven-safe instruction variants become native code. The [generation configuration](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/generate.toml) enables instruction blocks, region-paced execution and AOT resume. Do not describe this as every instruction running natively.

The [movement reference](../maps/movement.md) gives one concrete boundary: optional hold-B running redirects an original doubled-speed path, while a separate host hook keeps followers aligned. That option is not an original SNES controller feature.

The root [license](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/LICENSE) is PolyForm Noncommercial 1.0.0. It is not MIT. Translation patches and original game content retain their own rights.

## [10402] GBA recompilation

[Adeelshah001's bof1-Recomp](https://github.com/Adeelshah001/bof1-Recomp/blob/1b85f95bb329880818c9d95adc18498568a99262/README.md) documents a Windows x64 release using GBARecomp, SDL2 and local TinyCC compilation. Its stated setup combines a clean USA GBA image with ThegreatBen's Improved 2.2 patch. That is a modified-game target, separate from the SNES project and the USA matching decompilation.

The README describes preserving the input image and keeping generated files and saves beside the launcher. It also records incorrect or stale tiles at widescreen edges. Source inspection does not establish long-play stability. No root project license was found in the inspected tree; the included MIT BIOS component does not settle the whole project's license.

## [10403] Build requirements actually documented

| Project | Checked build configuration | Limit of this review |
| --- | --- | --- |
| SNES recompilation | CMake 3.20 or later, C11, C/C++ toolchain, required snesrecomp submodule and its runner CMake support | Generated C and the user's image are separate inputs. [CMakeLists.txt](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/CMakeLists.txt) |
| GBA recompilation | Windows build guide names LLVM-MinGW 23.1.7, CMake, Ninja, SDL2 2.32.10, TinyCC/libtcc, miniz and toml++ | Guide-specific dependency versions, not a tested setup here. [Building guide](https://github.com/Adeelshah001/bof1-Recomp/blob/1b85f95bb329880818c9d95adc18498568a99262/docs/building.md) |

[Decompilation](../decompilation/index.md) | [Modding](../modding/index.md) | [Resource directory](../resources/index.md) | [Master index](../master-index.md)
