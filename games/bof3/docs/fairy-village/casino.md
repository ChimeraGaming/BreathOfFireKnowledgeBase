# [31890] Casino Rules and Prize Selection

The two casino games share a saved payout selector but use different stakes, outcomes and rewards. These notes follow Raúl Correia and contributors' USA PlayStation `SLUS-00422` source at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. No original game or save was run. [Source project][project].

## [31891] One saved byte selects both reward sets

`g_CasinoPayoutSet` aliases `SaveData.casino_payout_set` at payload `0x01A`. This is separate from the room's type/subtype/style and the transient stake. The [save-frame reference](../save-data/index.md#31901) explains its offset origin. [Declaration][save], [alias][aliases].

`Fairy_StartCommu02SceneSetPayout` writes 1 before starting the shared scene. The ordinary `Fairy_StartCommu02Scene` does not reset it. High & Low indexes one of two multiplier rows with this byte; Numbers selects one of two 24-entry prize banks. Changing the selector can therefore affect both games. Full dialogue entry conditions, other writers and reset paths remain open; the callbacks alone do not establish a permanent change or a complete Clear Game rule. [Entry callbacks][entry], [payout consumer][payout], [prize consumer][prizes].

## [31892] High & Low stake and cash-out

The new-bet editor clamps its value to `0..100`, then to available Zenny. Confirming a nonzero stake subtracts it immediately. A lost batch sets the pot to zero. A successful batch replaces it with: [bet editor][bet], [result][payout], [percent unit][units].

```text
new pot = integer((old pot * selected multiplier + 50) / 100)
```

For ordinary nonnegative amounts this rounds to the nearest whole Zenny, with halves rounded upward. For example, pot 5 with multiplier 325 becomes 16. This is derived arithmetic, not a captured payout.

A pot of **10,000 or more** takes the forced payment path before another round. This is a continuation threshold, not a cap on the winning pot. Payment calls `Party_AddZenny(pot,0)` and clears the transient pot; [wallet and record effects](#31898) are separate. [Round transition and payment][pay].

## [31893] High & Low has two multiplier rows

The source stores hundredths. The row is indexed by the successful batch length minus one, rather than repeatedly applying the one-card multiplier. [Table][multipliers], [consumer][payout].

| Correct comparisons in the batch | Set 0 | Set 1 |
| --- | ---: | ---: |
| 1 | 1.20 | 1.00 |
| 2 | 1.80 | 1.10 |
| 3 | 3.25 | 2.40 |
| 4 | 7.00 | 9.20 |
| 5 | 18.15 | 29.00 |
| 6 | 36.00 | 58.00 |
| 7 | 72.00 | 217.00 |
| 8 | 144.00 | 560.00 |

The preserved Thundercleese/Incossee guide prints the Set 1 values without establishing this source byte's complete entry conditions. Its table should not replace both rows. [Player reference, Casino section][faq].

## [31894] Cards and early reveals

`FairyCasino_RollCardValue(9)` rejects values outside `1..9`. The shuffle rejects duplicates until it has all nine values. The reveal step compares each card with the previous card; one wrong prediction loses the whole submitted batch. [Value reader and shuffle][shuffle], [reveal][reveal].

At deal completion, a two-bit draw of zero enables bonus reveals. A second four-bit draw selects one extra card for values `0..7`, two for `8..13`, or three for `14..15`. Chosen positions are distinct among the eight cards after the first. The display therefore shows the initial card plus at most three extras in this path. These branch ranges are not measured frequencies. [Deal and bonus display][deal].

The preserved guide reports up to five visible cards; this path yields at most four in total. No regional cause or retail comparison is established. The draw macro also supplies a nonmatching fallback for stalled rejection loops; that fallback is not the matching PlayStation path. [Guide][faq], [draw macro][draw].

## [31895] Numbers answers and guess scoring

`FairyCasino_NumbersPickAnswer` subtracts 500 Zenny and chooses three distinct values from `1..9`. The local routine has no affordability check; the complete preceding dialogue gate is not traced here. There are eight guess rows. An unsuccessful guess copies its three entered values to the next row; after the eighth failure, the answer is shown. [Answer and fee][answer], [row advance][next].

The editor permits repeated digits in a guess. Scoring first counts exact-position matches, then counts equal values at different positions. It does not consume matched digits in a one-to-one matching pass. For example, answer `123` and guess `111` produce one hit and two blows in these loops. That example describes the implementation, not three distinct correct digits. [Editor and scorer][score].

## [31896] Numbers prize indexing and weighting

The source table has 48 two-byte `(item, category)` records. Each set contains eight groups of three. With zero-based attempt `a`, selected candidate `p` and payout set `s`, the byte offset is: [table][prize-table], [selection and lookup][prizes].

```text
offset = 48*s + 6*a + 2*p
```

The category byte selects the item family; these IDs are not full inventory words or raw-save offsets. `CASINO_PRIZE_FIELD` expresses the matching flat byte access differently from the nonmatching row access. Its `ReturnIfOob` guard is inactive in a matching build. [Access macro][header], [bounds definitions][bounds].

Candidate selection is not a direct uniform choice among three. A two-bit result `0..2` is used directly. Result 3 subtracts another two-bit draw and clamps to `0..2`. If those draws are uniform and independent, candidates have weights `5/16,5/16,6/16`; original RNG behavior was not measured. Duplicate entries can further combine the chance of receiving the same item. [Selection branch][prizes].

## [31897] A full inventory does not keep the award step active

After the win message, `FairyCasino_NumbersGivePrize` recomputes the same item/category and calls `Item_Add(...,1,0)`. Failure opens the full-inventory/discard message. Either result then sets the substep to 6, the play-again prompt. This differs from the [copy shop's pending result](mechanics.md#31828), which stays pending on failed insertion. No full-inventory interaction was tested. [Award and next prompt][award].

## [31898] Wallet and earned-Zenny record

`Party_AddZenny` adds the paid pot to the wallet, then clamps the wallet to `9,999,999`. With its second argument zero, it also adds the full amount to the earned-Zenny counter before the wallet-cap check. Casino payment ignores the helper's return value and clears the pot. [Wallet helper][wallet], [payment caller][pay].

The bet editor deducted the initial stake directly. Cash-out therefore records the gross paid pot in this counter, rather than net gambling profit or only the amount that fits below the wallet cap. `Fairy_ShowPlayRecordMessage` displays the same saved earned-Zenny field. Arbitrary overflow and all other writers remain separate questions. [Stake subtraction][bet], [record display][record].

## [31899] Credits and remaining work

Raúl Correia and contributors provide the inspected implementation. The recovered guide is listed under **Thundercleese**, bylined **Incossee**, and credits **Jim Irwin** for input and corrections. Likander uploaded the readable preservation to Scribd; uploader and host are not credited as its writers. Only the header, casino section and credits were reviewed. [Preserved guide][faq]. [RRPG's job page][rrpg] supplies a separate Japanese player reference.

Still needed: complete scene/dialogue prerequisites, all selector writers and resets, full prize-name mapping, original RNG traces and regional/PSP comparisons. The guide's complete mechanics and numerical advice have not been independently verified.

[Fairy Village](index.md) | [Saved state](state.md) | [Jobs and names](jobs-and-names.md) | [Finding register](../research/index.md#32502) | [Master index](../master-index.md)

[project]: https://github.com/raulcorreia7/bof3-decomp
[save]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/save_data.h#L97-L111
[aliases]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/match/bss_aliases.h
[entry]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L212-L227
[bet]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L93-L161
[payout]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L507-L533
[pay]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L536-L566
[wallet]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/party/party_zenny.c
[units]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/common/util.h
[record]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L165-L177
[multipliers]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/overlay_data_2.c#L51-L54
[shuffle]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L659-L713
[reveal]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L363-L487
[deal]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L250-L315
[draw]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/game/fairy.h#L8-L10
[answer]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L992-L1032
[next]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L1183-L1223
[score]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L1080-L1180
[prizes]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L1128-L1180
[prize-table]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/overlay_data_2.c#L91-L140
[header]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/commu02_08.h#L145-L151
[bounds]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/bounds.h
[award]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L1226-L1271
[faq]: https://www.scribd.com/document/793648536/BoF-III-Faerie-Vil-Guide
[rrpg]: https://rrpg.jp/breath_of_fire_3/work.html
