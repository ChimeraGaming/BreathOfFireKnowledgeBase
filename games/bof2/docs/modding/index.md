# [22100] Modding

Contents: [retranslation](#22101), [patch composition](#22102), [randomization](#22103), [compatibility questions](#22104), [Portuguese VWF project](#22105), [text comparison](#22106).

## [22101] Ryusui's English retranslation

The author's v1.2b readme requires **unheadered USA SNES input**. It credits d4s and Team BOF2's German work as the foundation and Ryusui for the English edition. Its known-issues section explains that some German-patch visual effects were removed for stability or display problems. Those German features should not be advertised as English-patch features. [Original readme](https://watercrown.info/media/readme_bof2.txt), [author's translations page](https://watercrown.info/translations/).

The v1.2b release date has a small source conflict: the author's blog post is dated **2009-10-09**, while the readme says **2009-10-10**. The directory keeps the date unresolved instead of selecting one without explanation. Distribution permission is conditional on including the readme. [Blog archive](https://watercrown.info/category/breath-of-fire-2/), [readme](https://watercrown.info/media/readme_bof2.txt).

This review read the original pages and readme. It did not download or apply the IPS patch.

## [22102] A concrete patch-composition example

asilverthorn's `bof2.py` applies the v1.2b retranslation, overwrites a first-time check, applies the named Maeson 1.02a retranslation and menu-background patches, then lowers eligible non-overworld encounter entries. That is an inspected program sequence, not a recommendation that arbitrary patches compose safely. [Pinned source](https://github.com/asilverthorn/BoF2_Patcher/blob/d199fb8aa8248daab8e0c18359a3693f484fb11a/bof2.py).

The encounter loop uses two-byte entries over file `0x055A60-0x055B95` according to its `DataArray` call. It changes a first byte only when it is nonzero and below `0x90`; it leaves conditional values in the `0x90` range unchanged. Inclusive/exclusive details of that helper must be checked before treating the literal end argument as a format boundary. The later catalogue separately describes a half-open range ending `0x55B96`. [Patcher](https://github.com/asilverthorn/BoF2_Patcher/blob/d199fb8aa8248daab8e0c18359a3693f484fb11a/bof2.py), [ROM map](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/docs/reference/rom-map.md).

Its `valid_rom_file.py` compares the whole file's SHA-256 to the identified headerless image. It declares header-size constants but the inspected validation function does not strip a copier prefix. [Validator](https://github.com/asilverthorn/BoF2_Patcher/blob/d199fb8aa8248daab8e0c18359a3693f484fb11a/valid_rom_file.py).

## [22103] Painsong's scope

abyssonym's Painsong Version 2 README, dated 2015-09-06, documents a seed and flags for fusion, treasure, monsters, names/palettes, shops, equipment permissions, stats, spells, cooking and Othello. Its source copies the input to a seed-named output before writing changes. [README](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/README), [`randomize`](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/randomizer.py).

The source calls `lower_encounter_rate(outfile)` after flag-dependent randomization. Selecting a narrow set of flags therefore does not mean only those categories change. Its old Python 2.7 runtime and randomtools dependency also matter for reproducibility. No output ROM was generated here.

## [22104] Questions to check before comparing results

Record the base image, copier-header state, patch version, application order, randomizer version, flags and seed. A reported successful patch on one version does not establish another regional ROM or a GBA port.

The Code Hut editor's support note names **Definitive Edition v1.3**; the native recompilation has its own translation/mod workflow. These are different compatibility claims. This review has not independently inspected a current Definitive Edition patch payload or established all pairwise combinations. [Author editor page](https://codehut.gshi.org/NES-SNESdownload.html), [native languages documentation](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/docs/LANGUAGES.md).

## [22105] Dindo's Portuguese VWF project

Dindo's [original project post](https://www.romhacking.net.br/index.php?topic=2636.0) describes Portuguese text, a variable-width font and revised windows, based on Ryusui/d4s. Credits distinguish Dindo's translation/hacking, denim's dump, Taihen's menus/highlight, SatY's tilemap/font work and Venom Snake's revision. The post identifies USA input; its edit date is not a release date.

Taihen's [original site](https://hextinkers.org/) supplies a later **5 March 2025 release announcement**, explicitly naming Dindo's available VWF translation and Taihen's contribution. Its actual link leads to a [new project topic](https://www.romhacking.net.br/index.php?topic=2978.0) titled V1.01. That title was retrieved, but repeated body requests failed, so the package, revision's own date, updated input identity and full instructions remain unchecked. Font/tilemap credit alone does not establish map editing.

## [22106] Existing text-comparison support

Clyde Mandelin's [Wanderbar overview](https://legendsoflocalization.com/research/wanderbar/) describes a Windows emulator/browser plugin displaying corresponding Japanese text during English II, including selected battle/menu text. The author labels the SNES input North American v1.0 but explains in comments that this came from emulator information. No exact revision comparison is established. Download/source requests failed; package contents and licensing remain unchecked. The generic GBA host does not establish a II GBA plugin.

[Existing tools](../tools/index.md) | [Game versions](../releases/index.md) | [Return to master index](../master-index.md)
