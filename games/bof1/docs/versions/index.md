# [10300] Game Versions

[Books, comics and music](books-and-music.md) has a page of its own. [Official release history](history.md) separates commercial dates and later rereleases from the input identities below.

These are targets identified by inspected community projects. They are not a complete retail release catalogue. Dates and serials without checked release evidence remain unknown in the structured records.

[Differences between the versions](differences.md) compares Japan, America and the Game Boy Advance.

[Input identities](#10301) | [Headers and revisions](#10302) | [Release records](#10303)

## [10301] Identified input images

| Target | Identification supplied by source | Source |
| --- | --- | --- |
| SNES USA, no copier header | 1,572,864 bytes; LoROM; SHA-1 `b8a9e3023b92e0f4139428f6d7a9e0f9db70f60e`; CRC32 `c788b696` | [SNES recompilation identity file](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/rom_identity.txt) |
| GBA Europe, English/French/German | `ABFX`, revision 0, title `BOF EUR`; SHA-1 `fdc7e7b6ab680229dcd159eb4dd7d1967b9e88ee` | [Normmatt README](https://github.com/Normmatt/bof/blob/6e322d6aa970300ae4734c50d2e437ad052aecdb/README.md), [Makefile](https://github.com/Normmatt/bof/blob/6e322d6aa970300ae4734c50d2e437ad052aecdb/Makefile) |
| GBA USA | `ABFE`; 4,194,304 bytes; SHA-1 `b30533f68037b47d5439bab0182169e4a643a38d` | [Adeelshah001's target description](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/README.md) |

Fingerprints are transcribed reference values, not measurements of a local game file. `ABFX` and `ABFE` are GBA header game codes, not interchangeable cartridge serials.

## [10302] Header and revision cautions

SNES tools may expect a bare image or a file with a 512-byte copier header. This external prefix is separate from the cartridge's internal header. vinheim3's browser randomizer checks the bare USA CRC32; other patch packages have different header requirements. [Randomizer input check](https://github.com/vinheim3/randomizers/blob/4871072c754783ed3a14d824408b9d626bf12005/bof.html), [translation loader documentation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/LANGUAGES.md).

Some GBA patch listings identify a modified Mode7 image. Its fingerprint is not the clean USA fingerprint above. The [Text Cleanup listing](https://retrohackers.net/hack-details.php?id=1710/) describes that distinction and also claims compatibility with an unmodified USA image; that compatibility was not tested here.

Japanese SNES/GBA releases, other regional revisions and digital rereleases still need individual identity and compatibility records.

## [10303] Release records

Unknown catalogue fields are retained explicitly. These records identify checked project targets; they do not assign patch dates to retail releases.

<!-- releases -->

[Technical specifications](../technical/index.md) | [Modding](../modding/index.md) | [Master index](../master-index.md)
