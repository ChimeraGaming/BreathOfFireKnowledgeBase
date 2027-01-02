# [41800] Fairy Village

**To play:** [Running the faerie village](running.md) covers the faeries, jobs, shops, hunting and crops.

This chapter covers plaught-armor's USA PlayStation crop-state research at `8906ac0` and selected original player reports about the inn. It is a limited reference, not a complete account of village jobs, population, food or construction. No original village data or gameplay was processed. [Crop notes][crop], [Mario Petillo's guide][guide], [えくるあ's report][report].

## [41801] Crop state has named original consumers

The notes identify village overlay `ov_800f8800_027`. Per-frame update `0x800FB738` calls `0x800F97E0` when village-level byte `0x8011B9C0` is at least 3 and no output is waiting. One output crop waits at a time.

| Relative to block `0x8011B9BC` | Named state |
| --- | --- |
| `+0x1C`, `+0x1E`, `+0x20` | Three ingredient `(ID,count)` slot starts |
| `+0x22` | Produced item ID |
| `+0x23` | Produced quantity; zero permits the next production path |

Recipe routine `0x800F8CC8` sets the output, while `0x800FDEE8` gives it. Ripening uses battle counter `0x8011B67C` and workers assigned job 3, with worker records at `0x8011B9FC`, stride `0x28`. The note does not supply a complete worker/timer equation, so these locators do not establish a fixed number of battles per crop. [The faerie village crop][crop].

## [41802] Score, spoil and group are separate inputs

The source assigns fish IDs 45-74 a value/group pair through table `0x800FEE68`. Value times quantity contributes to score, but each ingredient slot contributes to its group's slot count. More items in one slot therefore do not mean more group votes.

Bird Drop, Rotten Meat and Scorched Rice, IDs 112/113/34, contribute quantity to a spoil score instead. Other non-fish items contribute quantity to the ordinary score; both kinds count in group 2. The note describes majority/tie preferences but also flags a group-selection quirk when group 0 trails group 2. Its complete branch behavior and empty/invalid slot handling remain unresolved here. [Ingredient interpretation][crop].

## [41803] Recipe rules after group selection

These are the note's rules once its group has been determined:

| Condition | Reported result |
| --- | --- |
| Score below 8 | Item 6 (Berries), quantity 1 |
| Spoil branch succeeds | One group-dependent draught/drink |
| Ordinary group 0 | Item ID `100 + score modulo 5` |
| Ordinary group 1 | Item ID `96 + score modulo 4` |
| Ordinary group 2 | Item ID `88 + score modulo 8` |

Spoil is capped at 3 and cleared when score reaches 16. Otherwise its branch requires a random value 0-3 below that spoil value. The listed drink IDs are 111 for group 0, 109 for group 1, and 105 or 107 for group 2.

For seeds, quantity is the number of reached thresholds in `{8,16,24,32,40,48,57,64}`, giving 1-8. Preserve **57**, rather than rounding the seventh threshold to 56. This quantity rule is distinct from score and group selection. [Recipe and threshold table][crop].

## [41804] An apparent plus-drink branch has an earlier gate

The notes describe a branch that would increase a drink ID at score 96 or more for nonzero groups. They also state that score 16 already clears spoil, preventing the drink branch from being reached that way. The note consequently identifies Wassail+ and Draught+ as unavailable through this crop path.

This is an attributed control-flow conclusion, not proof that those items are unobtainable through every game system. The incomplete group quirk also prevents treating this chapter as a fully specified recipe calculator. [Branch-order discussion][crop].

[Alltra's archived crop tests](profiles-and-reports.md#41823) report drink outcomes with high-value fish that the stated spoil cutoff does not explain. That source disagreement remains open; the summary above is not a reconciled native specification.

## [41805] The inn exposes player statistics

Mario Petillo's 2008 guide says additional inn workers expose statistics. In a separate 2024 report, えくるあ describes two-/three-worker counters and reports that entering a fishing location increases its counter even without catching a fish, while empty or already-looted cabinet checks do not add to the cabinet-acquisition count. The report distinguishes resting from merely saving and from entering camp. [Original guide, Inn][guide], [original counter experiments][report].

These are player reports. えくるあ identifies play on PS Vita but not the underlying package/revision, and explicitly leaves several boss, Fou-Lu and scripted-event cases unchecked. Those observations are not silently equated with the USA battle counter used by crop production.

## [41806] Other village systems remain open

The [Master tracker](../masters/index.md#41603) scans twenty `0x28`-byte faerie records for present workers; that scan bound alone does not prove a population cap. The crop worker records above share its documented base, but full record meanings still need their consumers. [New faerie profiles](profiles-and-reports.md#41821) add a separate base-stat table with an unfinished birth-delay description.

Needed next: exact ripening arithmetic, worker attributes, complete group-selection branches, collection/reset order, job progression and native inn-counter callers. The two player guides provide context while retaining their own version and verification limits.

[Resource directory](../resources/index.md) | [Research](../research/index.md) | [Source credits](../credits/index.md) | [Master index](../master-index.md)

[crop]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md#the-faerie-village-crop
[guide]: https://www.gamesource.it/trucchi/breath-of-fire-iv-guida-al-villaggio-delle-fate/
[report]: https://note.com/eklua/n/necc323bc235d
