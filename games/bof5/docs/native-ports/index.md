# [50400] Native Port and Recompilation Research

The Bozos' existing Dragon Quarter project statically translates the USA game's PlayStation 2 code to C++ and supplies host runtime services through BozoEngine. This knowledge base documents that project; none of its game-processing tools or generated game code is bundled here.

## [50401] Inputs and pipeline

The pinned preparation script checks the USA executable's SHA-1, separates resident EE code and collects `MWo3` overlay modules from the player's EMI archives. It retains original symbol names where their definitions pass its checks, wraps modules for the recompiler and gives each module a header identity. [Preparation source][prepare]; [module wrapper][wrap].

The project's tools attribute the wrapper to Onimusha_Recomp and VP2S_Recomp. Its own license credits The Bozos, boubou666, Arzaroth and contributors. BozoEngine is a separate dependency with its own license. [License][license]; [wrapper provenance][wrap].

## [50402] Reported coverage

The README reports resident-code and 302-overlay translation, a scripted route through the story, selected comparisons with PCSX2, and memory-card/save-state work. Some route testing uses cheats. Selected comparisons without cheats are documented separately. Neither a module count nor a scripted route proves every optional encounter, menu, timing condition or regional revision. These reports were read, not independently reproduced here. [Status and comparison sections][readme].

## [50403] Platforms and changes

The inspected README describes Windows and Linux distributions. It also describes host options, cheats, widescreen changes, save states and imported translations. Those features belong to the native port and must not be recorded as features of the original PS2 release. Linux comparison results and remaining physical desktop/GPU checks are stated separately upstream. [Platform and status notes][readme].

Use the [version register](../releases/index.md), [format notes](../file-formats/index.md) and [source directory](../resources/index.md) for the detailed input and licensing boundaries.

The [module reference](../file-formats/modules.md) distinguishes retained-symbol counts, generated section choices and runtime identity from function-body matching or complete game coverage.

The [checkpoint reference](../save-data/checkpoints.md) pins the default BozoEngine dependency and separates host archives, optional dependency overrides and retail save/SOL formats.

[prepare]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_prepare.py
[wrap]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/wrap_elf.py
[license]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/LICENSE
[readme]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/README.md
