# [41820] New Faerie Profiles and Crop Evidence

Red Herring's USA notes at `f668731` identify a birth-stat table. Alltra's archived crop experiments supply a separate player report that disagrees with part of the later USA crop summary. Neither source supplies a complete village simulation.

## [41821] Birth profiles have four-byte entries

The initialization note places the table at RAM `0x800FF024`. It describes each four-byte entry as probability, base Endurance, base Knowledge and base Style. Its listed profiles are:

| Stated probability | Base Endurance | Base Knowledge | Base Style |
| --- | --- | --- | --- |
| 15% | 150 | 0 | 0 |
| 15% | 10 | 150 | 0 |
| 15% | 10 | 0 | 150 |
| 15% | 10 | 80 | 80 |
| 15% | 80 | 80 | 0 |
| 15% | 80 | 0 | 80 |
| 5% | 10 | 0 | 0 |
| 5% | 150 | 150 | 150 |

These are the note's base values and probability labels. The byte encoding of the probability, selection arithmetic, later stat changes and birth delay are not specified. Its opening battle-delay description is unfinished. [Red Herring, Initialization][init].

## [41822] File offsets are overlay-specific

| File named by the note | Hexadecimal file offset |
| --- | --- |
| `BIN/WORLD/AREAE024.EMI` | `0xA8824` |
| `BIN/WORLD/AREAE025.EMI` | `0xA9024` |
| `BIN/WORLD/AREAE026.EMI` | `0xA9024` |
| `BIN/WORLD/AREAE027.EMI` | `0xAA824` |
| `BIN/WORLD/AREAE028.EMI` | `0xAE824` |
| `BIN/WORLD/AREAS041.EMI` | `0x93024` |
| `BIN/WORLD/AREAS042.EMI` | `0x92824` |

The shared RAM address does not make these whole-file offsets equal. The note's [conventions][conventions] scope the collection to the USA release unless stated otherwise. No other region or archive revision is established by this table. [Original locations][init].

## [41823] Crop observations disagree with the stated spoil cutoff

In posts 2 and 8 of [Growing Crops][thread], Alltra reports Acheron plus Bird Drop and an empty slot producing eight Target Seeds or one Dark Draught. The [USA crop summary](index.md#41803) assigns Acheron value 64 but says a score of at least 16 clears spoil. Those statements do not explain that reported drink result together.

Alltra describes two crop workers, both with 255 stats, working Hard, with different temperaments/hearts. The executable region/revision is unstated. second_advent offers and revises hypotheses in the thread; those proposed point values are not confirmed formulas. The report therefore remains a concrete disagreement, not a correction proved against the native routine. [Original posts 1-9][thread].

## [41824] Timing and group selection remain unresolved

The [second page][thread2] was only partially accessible; its later ratio/timing posts are not used here. Exact battle accumulation, job/stat scaling, the group-0/group-2 quirk and collection/reset order still need their original consumers.

Alltra credits DXie's earlier FAQ as the starting point; its crop rules are now on [the page about running the village](running.md#41848). The two-page discussion and Red Herring's original notes retain separate author and version scopes. No recipe or birth behavior was independently reproduced.

[Fairy Village](index.md) | [Items and crafting](../items/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[init]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Faerie%20Village/Initialization.md
[conventions]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Breath%20of%20Fire%20IV.md
[thread]: https://gamefaqs.gamespot.com/boards/196818-breath-of-fire-iv/53323618
[thread2]: https://gamefaqs.gamespot.com/boards/196818-breath-of-fire-iv/53323618?page=1
