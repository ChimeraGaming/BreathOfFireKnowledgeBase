# [42200] Development Tools

Existing IV tools, separated by the files they operate on. This knowledge base documents their published scope and inspected source; it does not supply a replacement editor.

Contents: [selection](#42201), [archives/text](#42202), [game data](#42203), [saves](#42204), [translations](#42205).

## [42201] Choose the input first

| Task | Existing work | Important boundary |
| --- | --- | --- |
| US PS1 files, overlays and research exports | plaught-armor's bof4tools and Ghidra scripts | Part of the Odin port; not a verified PC archive tool |
| PC DAT archive extraction | Game Extractor Plugin_DAT_86 | Read support only in the inspected IV plugin |
| EMI dialogue extraction/editing | Red Herring's Breath of Fire Text Editor | III and IV have separate paths; no edited IV tested here |
| PS1 game-data editing | Tony Hedstrom's PS1 editor | Disc image, not a save editor |
| Windows game-data editing | Tony Hedstrom's separate PC packages | Steam/GOG package differs from older GOG-only branch |
| Individual saves | Universal Save Editor, Red Herring source, Tony Hedstrom PC save editor | Container and regional support differ |

Exact records, licenses and dated limitations are in the [resource directory](../resources/index.md#40202). No download binary or edited game was executed for this survey.

## [42202] Extraction and text

Historical references include [Red Herring's small EMI extractor](../resources/index.md#resource-herring-emi-extractor) and [Mr.Mouse's preserved MexScript](../resources/index.md#resource-mrmouse-emi-mexscript). Both expose raw sections. Their count, padding and input assumptions remain tool-specific; neither establishes complete model or texture decoding.

plaught-armor's [README](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/README.md) lists existing disc extraction, overlay extraction, map-block and research helpers under tools/. Its [overlay notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/overlays.md) describe Ghidra imports with separate address spaces and exported function metadata. Preserve the overlay identity when interpreting those exports.

watto studios' [IV DAT plugin](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_86.java) names the PC game but does not identify an exact edition. Its read-only capability flags matter more than the [general product page](https://www.watto.org/game_extractor.html), which advertises broader editing features for other supported formats. See [PC DAT layout](../file-formats/index.md#40705).

[Red Herring's text editor](https://github.com/glitch-in-the-herring/bof-text-editor/blob/7b8147b274a79e2f1038731c3cadc53d56337a2e/README.md) runs in Python and installs through pip. The author notes an Earley grammar with worst-case cubic parsing cost and suggests PyPy as an alternative runtime. Upstream documents extraction, patching a target, editing a copy and writing a separate text binary. Its default edit mode changes the target; preserve originals. The source is MIT, while Capcom data supplied by the user retains its own rights. No grammar completeness or safe relocation claim is made here.

## [42203] Tony Hedstrom's game-data editors

Tony Hedstrom identifies himself as the author of the Code Hut programs on the [original site](https://codehut.gshi.org/). The inspected listings distinguish:

| Package | Listed version | Published scope |
| --- | --- | --- |
| [PS1 ROM/ISO editor](https://codehut.gshi.org/PS1download.html) | 2.1 | PS1 image editing; later accessory support and improvements |
| [Steam 2026 / GOG 2025 PC editor](https://codehut.gshi.org/BoF4PC.html) | 1.0a | Current combined-storefront package |
| [Older GOG 2025 PC editor](https://codehut.gshi.org/BoF4PC.html) | 1.5 | Separate earlier branch/package |

The older branch's larger number does not establish that it supersedes the Steam package. Exact executable revisions, bundled instructions, source availability and reuse licenses remain unchecked. Do not assume an RHDN mirror has the newest PS1 version; the author points to his current site.

## [42204] Save editors

[Rom-weaver's IV catalog](https://github.com/rom-weaver/rom-weaver/blob/6d28a03a4bb363bedcb85508cc782268f4c14aaf/crates/rom-weaver-core/src/save/schema/catalog/ps1_breath_of_fire.rs) is another existing option for raw 128 KiB cards. Its 45 declared profiles combine three regional identifiers with fifteen block positions. It exposes currency and selected character values; names, skills, inventory and masters are outside that catalog. The source credits Red Herring for IV layout/checksum facts. Profile declarations and synthetic source tests do not establish an in-game edit test here. [License and authorship](https://github.com/rom-weaver/rom-weaver/blob/6d28a03a4bb363bedcb85508cc782268f4c14aaf/README.md).

[Universal Save Editor](https://universalsaveeditor.com/breath-of-fire-iv-save-editor/) provides existing desktop and browser versions. Its [Rust IV module](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/src/fmt/bof4.rs) was inspected for size checks, character records, currency, inventory and XOR integrity. Its GPL-3.0-or-later manifest and third-party notices credit Red Herring for IV layouts and names. No save session or in-game edit was tested here.

[Red Herring's editor](https://github.com/glitch-in-the-herring/bof4-save-editor) has a branch distinction: the default gh-pages branch at the inspected pin holds a short README and MIT notice, while [main](https://github.com/glitch-in-the-herring/bof4-save-editor/blob/456c6d67a1aa887f214eb9ccff58ab0ae3ce0155/src/utils/load.ts) holds React/TypeScript application source. That is useful source research, but it does not prove a working hosted release. Permission to reuse all current main-branch code is not resolved merely by the license on another branch.

[Tony Hedstrom's PC page](https://codehut.gshi.org/BoF4PC.html) also lists save editor 0.8. Its stated Steam support has not been tested in game by the author. This is separate from his game-data editors.

The [save chapter](../save-data/index.md) keeps source-confirmed fields separate from UI caps and unsupported container assumptions.

[John's Save Editors](https://johnssaveeditors.com/games/breath-of-fire-iv/) is a separate browser interface whose author reports a PC-save check; its PS1 card input remains untested on that page. The [card reference](../save-data/cards.md#41985) records its server-side processing, unstated storefront/revision and all-rights-reserved terms. No file was submitted here.

## [42205] Translation work

The [TRAF CRHack record](https://traf.romhack.org/?aff=coms&p=patchs&pid=602) lists French patch 1.0a, dated April 27, 2010. It specifies PAL-E and NTSC-U source games, excludes Japanese PS1 and PC, and credits its full team. kipy is credited for hacking and tool programming alongside translation and graphics work.

The listed contributors are Alb_a_tort, aquamario, Exeko, Inexpugnable, Jojo_le_héros, kipy and Nightmare. Its 100% label is the team's translation-progress statement. The patch and its application tool were not downloaded or tested here. The rages4calm port's separate translation-support claim does not expand the patch's original input specification.

Further IV-specific translation tools and original PC format research remain open leads. No generic tool is presented as IV-compatible merely because it handles another Breath of Fire game.

## [42206] Existing field map editor

plaught-armor's Odin recompilation has an in-game field editor, distinct from its extraction tools. It edits existing collision cells, vertex/tile heights, texture fields and exit records, and saves `.edit` files for the port to apply on later map loads. The source defines the five editor tools and their controls. [Editor source](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/map_editor.odin), [documented scope](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/field.md).

It does not add new tiles or models. Neighboring rooms held in a cached copy can remain unchanged until reloaded. No standalone original-disc export or independently tested retail patch is established. The separate `map-block` utility unpacks and repacks supported map-data parts; those source capabilities were read, not run. [Map-block source](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/tools/map_block.odin), [map reference](../maps/index.md#40905).

[Return to the master index](../master-index.md)
