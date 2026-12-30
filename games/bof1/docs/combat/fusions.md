# [11280] Karn Fusion Consumers

USA SNES target in rages4calm's BreathOfFireSNESRecomp at 492eeecab2f93acaf41d04cde1f533c31d5c522a. The original-code annotations and guarded instructions distinguish form numbers, battle data and field checks. The project's optional Definitive changes are a separate behavior.

## [11281] Form numbers and names

The source identifies Karn's active form as the high nibble of WRAM $7E:5030, with values 1 through 4. In the original order, Shin is $10 and Debo is $20. The optional fusion-order change exchanges their identities without renumbering that stored nibble. The source describes Shin's members as Karn, Bo and Gobi, and Debo's as Karn, Ox and Gobi. [rages4calm's fusion notes][fusion].

The first two names occupy eight bytes each at CPU $8B:97BD and $8B:97CC. They are not the entire fusion records. The optional change exchanges these name bytes while leaving AP costs and learning levels attached to the original slot order. Renaming a slot alone therefore does not describe a complete form change. [Data pairs][pairs].

## [11282] Battle and field data use separate tables

The source identifies these consumers rather than one self-contained fusion structure:

| CPU address | Source-described use |
| --- | --- |
| $81:EFF6 + 3*n | Members taken by a battle fusion |
| $81:F3B6 | Word table indexed by battle form 0 through 3, read at $84:DDF8 |
| $81:F063 | Battle sprite table |
| $81:F40E | Field palettes |
| $81:F43F | Field sprite sets |
| $81:F821 | Event-script form masks |

The notes label the original Shin and Debo multiplier words $01B4 and $0200. Those words are inputs to the cited damage reader; a complete damage equation or fixed-point denominator is not established by this table alone. The optional implementation exchanges two-byte multiplier and palette entries, one-byte sprite/mask entries and the selected member bytes. [Consumer annotations][fusion], [exchange widths][pairs].

## [11283] The woods check accepts original Shin

At CPU $8F:EB2D the guarded original bytes are `C9 10 D0 AD`: an eight-bit `CMP #$10` followed by `BNE $EADE`. The entry annotation says Karn leads and A contains $5030 masked with $F0. This particular check accepts original Shin, not every form containing Bo. [Original instruction guard][woods-guard], [entry contract][woods].

BofDeWoods changes that result only when an optional switch is active. The fusion-order option recognizes Shin at $20; the separate field option accepts nonzero forms other than Debo. That broader rule belongs to the port option. It must not be substituted for the original comparison.

For player context, tankMage's August 2022 [walkthrough][guide] instructs using Bo or Shin at the front to cross the forest west of Romero. Its introduction uses SNES names and warns that the GBA release differs. This supports a practical route, not a byte-level test of every fusion or release.

## [11284] Member checks and followers are separate consumers

The guarded CPU $8A:E2B0 instruction is `JMP ($E2B4,X)`. Its entry annotation defines X as twice the fusion slot and identifies it as the field member-requirement dispatcher. BofDeFusionNeeds exchanges X=0 and X=2 only for the optional order change. [Original jump guard][needs-guard], [entry contract][needs].

The source separately identifies follower-hide operands at $8A:E262/$8A:E272, Shin field-action operands at $87:8C38/$87:A630, Debo's at $84:FF79 and a member check using $0DE1 bit 2 at $87:CA79. Their existence does not establish every action body, party-membership predicate or failure message. [Field consumers][fusion], [original Shin labels][shin], [original Debo label][debo].

## [11285] Event masks also need the correct form identity

The optional source exchanges adjacent bytes at $81:F821/$81:F822 in addition to names, graphics and code operands. rages4calm notes that the referenced external order patch leaves those script masks unchanged, so a script reacting to the original Shin number could instead react to Debo. This is the source's patch comparison; the external patch package and all script callers were not independently checked. [Comparison and table][fusion], [selected exchange][pairs].

The native implementation snapshots the user's bytes and applies exchanges to an edit copy. Its image-length guards are host implementation checks, not original SNES bounds checks. [BofDefinitiveFillFusion][fill].

## [11286] Remaining questions

Complete original stat assembly, AP affordability, unfusing/restoration, every form's terrain actions and all event-mask callers remain open. No game image, patch, emulator or port was run. These CPU/WRAM addresses have not been transferred to Japanese SNES or GBA editions.

[Magic and command routes](magic.md#11233) | [Walk attributes](../maps/index.md#10902) | [Combat](index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)

[fusion]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L27
[pairs]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L243
[woods]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L202
[woods-guard]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank0f.cfg#L172
[needs]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L374
[needs-guard]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank0a.cfg#L402
[shin]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank07.cfg#L541
[debo]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank04.cfg#L875
[fill]: https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c#L272
[guide]: https://retromaggedon.com/index.php/breath-of-fire-walkthrough-snes-gba/
