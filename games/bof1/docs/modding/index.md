# [12100] Modding

A patch's target image, version, header convention and purpose all matter. None of the patches below was downloaded or applied for this survey.

[English changes](#12101) | [Translations](#12102) | [Combining patches](#12103)

## [12101] English-language changes

| Work | Documented purpose and target | Evidence boundary |
| --- | --- | --- |
| War of the Goddess, FlamePurge | SNES USA rewrite with quality-of-life changes; listing v1.06 dated 22 January 2024 | Its author describes a rewrite, not a literal retranslation. Justin3009 and Landmine36 receive technical credits. [Listing](https://retrohackers.net/hack-details.php?id=6611) |
| Text Cleanup, FlamePurge, with mziab credited | GBA names/text changes; listing v0.9 dated 7 March 2020 | Lists a Mode7 input and claims clean-USA compatibility. The listing calls it obsolete after the SNES rewrite; that does not make the SNES patch a GBA replacement. [Listing](https://retrohackers.net/hack-details.php?id=1710/) |
| Improved, ThegreatBen | GBA rebalance; mirror lists v2.4 dated 24 April 2020 | Mirror credits Bregalad and Asaki for earlier contributions. The GBA recompilation specifically documents 2.2, so 2.4 compatibility is unknown. [Listing](https://retro-replay.com/romhacking/hacks/breath-of-fire-improved/), [recompilation input](https://github.com/Adeelshah001/bof1-Recomp/blob/1b85f95bb329880818c9d95adc18498568a99262/README.md) |

Definitive Edition is a separate package. The SNES recompilation documents optional 4.1 support, but this survey did not obtain its original release instructions. Do not infer that it is identical to the older War of the Goddess release.

## [12102] Translation packages and headers

[BR Games](https://www.brgames.org/traducao/314/breath-of-fire) credits ShadowJake, GreenGoblin and Hexagon for the Brazilian Portuguese SNES translation. It hosts a v1.1-named package and recommends the USA image. A [João13 mirror](https://joao13traducoes.com/2018/04/snes-breath-of-fire-v11-hexagon/) provides additional target and pointer-fix notes. These are hosts, not the translators.

The SNES recompilation's [language guide](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/LANGUAGES.md) distinguishes several repacks of Hexagon 1.1: the original package expects a copier header, while later repacks target a bare image. Its loader recognizes the patched result rather than trusting the filename.

The [original Terminus page](https://terminus.romhack.net/projects/bof/) credits FlashPV, Readiosys, Copernic, ManZ, Bahamut and Ryusui, including programming and compression-tool work. Its pre-final label differs from [TRAF's final catalogue entry](https://traf.romhack.org/?p=patchs&pid=642), dated 19 August 2013. The package relationship and compression format remain unchecked; a shared project name does not resolve that version difference.

The port guide also credits Vegetal Translations (Spanish) and Clomax (Italian). Their individual original packages were not reviewed. The port keeps translated saves in separate folders because character codes differ. Its German support was removed for specific loader/code and licensing reasons; this is a port limitation, not evidence that German SNES translations cannot work in emulators.

## [12103] Combining modifications

A port may import only a patch's data while keeping original code, then implement gameplay changes as separate options. That behavior is documented for the SNES port's translation loader; it is not equivalent to applying the entire IPS image to a cartridge dump.

Record the exact patch and input fingerprint before combining a randomizer, editor or translation. The inspected sources do not establish a universal safe patch order or compatibility matrix.

[Game versions](../versions/index.md) | [Native ports](../ports/index.md) | [Tools](../tools/index.md) | [Master index](../master-index.md)
