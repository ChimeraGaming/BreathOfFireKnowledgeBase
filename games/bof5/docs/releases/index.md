# [50300] Game Versions

[Books and music](books-and-music.md) has a page of its own. [Official release history](history.md) adds attributed publisher dates and the Japanese PS3 Game Archives release without changing executable identities.

A [prototype catalogue record](history.md#50325) keeps its reported build timestamp, disc label and later archive publication separate from retail releases.

Dragon Quarter's Japanese, North American and European releases need separate identifiers and compatibility evidence. The same game title does not establish equal executables, text blocks or save behavior.

## [50301] Release records

<!-- releases -->

## [50302] Practical boundaries

The Bozos' native port checks a particular USA executable. Its European text importer uses `SLES-51496` as a donor, while the port still runs the USA game. DHverso likewise separates a European PS2 patch from a USA-based native-port translation. Those are different supported-input claims. [Port README][port]; [European importer][importer]; [translation README][translation].

The Japanese catalog identifies `SLPM-65196` and 2002-11-14. Its package evidence does not supply a matching executable hash. North American catalogues disagree; the [release history](history.md#50321) now attributes February 16, 2003 to Capcom's retrospective without treating it as a revision-specific identity. [RCGS physical package][catalog]; [North American catalog][usa].

## [50303] Remaining edition work

The [Korean release](history.md#50326) has a date and price but no product code yet. Budget reissues, other digital distribution and their binary relationships need further source checks. The [Japanese PS3 announcement](history.md#50322) documents one later package. The save editor's raw-file recognition is not certification of all regional saves. Keep each [save layout](../save-data/index.md) and [tool requirement](../tools/index.md) attached to its actual source.

[port]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/README.md
[importer]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_text_import.py
[translation]: https://github.com/dhverso/breath-of-fire-5-ps2-ptbr/blob/10cd5eace391b411114832bf423156620c9ee9e8/README.md
[catalog]: https://collection.rcgs.jp/page/PACKAGE0005400
[usa]: https://psxdatacenter.com/psx2/games2/SLUS-20499.html
