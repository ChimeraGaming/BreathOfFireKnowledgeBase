# [30620] PlayStation and PSP Differences

Kevin Kline (kerokline) and contributors have published regional file comparisons and PSP code research in the bof3x project. This chapter consolidates those reports at commit `a4508d35525701c13edf4c0a44a667ccbca40c7c`. The reports concern particular Japanese and European UMD inputs. No PSP image, executable or save was examined here.

## [30621] Stored code and running code

The regional comparison reports unchanged Japanese PlayStation code in the PSP's EMI archives. That does not mean the PSP executes those original overlays. The separate code comparison identifies a native PSP executable containing counterparts of PlayStation executable and overlay functions, compiled with a different toolchain.

Its reported 9,624 paired PlayStation functions out of 13,134 concern the PSP-JP comparison. They measure the comparison tool's coverage, not byte matching, complete semantic proof or a PSP decompilation milestone. A separate check of 15 manually established pairs covers both PSP-JP and PSP-EU. Unpaired functions and compiler differences remain limitations of that method. [Regional comparison, section 5][regions]; [code pairing, sections 0-2][code].

## [30622] Archive differences

| Subject | Reported PSP representation | Boundary |
| --- | --- | --- |
| Type-1 arenas | The compared PSP entries are stored decompressed | Does not make all EMI payloads interchangeable |
| RAM destinations | The comparison normalizes cleared destination bit 31 | An address in one release is not automatically an address in another |
| Image load arguments | Some PSP image words set bit 0 | Needs the correct reader and release interpretation |
| Sound containers | Types 6, 10 and 7 use `PPHD`, `pPMS` and `pBVC` blocks | A format observation; no music or sample data is included here |
| Added files | `CAPLOGO.EMI`, `TURIMODE.EMI`, `TURISHAR.EMI`, `TMBGM000.EMI`, `TMBGM001.EMI` | Filenames alone do not establish complete content or runtime behavior |

The report aligns sections by type, content, size and order rather than assuming the same destination address. Its Japanese/European PSP comparison separates language-bearing changes from other changes. These are attributed measurements, not a local comparison. [Regional comparison, sections 2 and 5][regions]. [Original EMI directory and payload types](../file-formats/emi.md).

## [30623] Display coordinates

The European PSP presentation study distinguishes three rectangles:

| Coordinate system | Reported dimensions |
| --- | --- |
| Original draw environment | `320 x 240` |
| Widened intermediate frame | `384 x 240`, with primitive X coordinates shifted by `+32` |
| Ordinary presentation source | `(x=0, y=12, width=384, height=216)` |
| Display destination | `480 x 272` |

The ordinary source rectangle therefore scales by `480/384` horizontally and `272/216` vertically. Boot-shell states use a separate crop, and individual terrain culling bounds, fills and UI placements also change. Calling the entire port a uniform stretch of the original frame loses those distinctions. Runtime state and the exact function still matter. The upstream document labels some state interpretation as inference. [PSP presentation study, sections 1-3][wide].

## [30624] Two reported battle changes

The battle comparison describes an exception for event battle `0x1B`: when the end byte has bit 0 set and bit 2 clear, two PSP paths continue the fight without clearing that byte. The event is identified upstream as the Beyd/Zig duel; that identification and the resulting play experience were not tested here.

It also reports that area `198`, event battle `0x37`, writes item word `0x0317` to the enemy record. The report corrects an earlier interpretation of that field as Agility: PSP enemy offset `+0x98` corresponds to the first item word, while the PC record uses a different layout. The existing class/rate byte is left alone, so the word alone does not establish that an item can be stolen or dropped. [Battle comparison, sections 1-2][battle]. [Enemy item rows](../enemies/index.md#31403).

## [30625] Remaining evidence

The studies combine upstream binary comparisons, interpretation and host-port tests. Those are different evidence classes. Whole-game behavior, budget/digital binary equivalence, save compatibility and transfer to another PSP revision still need their own evidence. The [version register](../releases/index.md) keeps those unknowns separate.

Credit belongs to Kevin Kline and the bof3x contributors for these comparisons, and to the original projects cited in their reports. [Project record](../resources/index.md#resource-bof3-pc-port). These summaries do not relicense their source or Capcom's game material.

[regions]: https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/docs/region-diff.md
[code]: https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/docs/psp-code-diff.md
[wide]: https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/docs/psp-widescreen.md
[battle]: https://github.com/kerokline/BreathOfFire3PCPort/blob/a4508d35525701c13edf4c0a44a667ccbca40c7c/docs/psp-battle-changes.md
