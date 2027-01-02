# [41600] Master State and Counters

Red Herring's master notes and plaught-armor's US `SLUS_013.24` tracker source at `8906ac0` describe stored apprenticeship, visit progress and different requirement counters. The tracker exposes existing state while adding its own display and alerts. Its hardcoded reward metadata is not a substitute for every native giver callback.

The master note does not separately identify a revision; that scope remains distinct from the named US tracker.

[Will actions](wills.md) add Cheering's separate profiles, Wild's pending-damage increment and Red Herring's withdrawn Haste explanation.

## [41601] Apprenticeship and master IDs

Character records begin at `0x8011A94C`, stride `0x98`; current master is u8 record `+0x84`, with zero meaning none. The source's master IDs run from 1 through 12. The tracker finds current pupils through six record indices at `0x8011AD88`, keeping the first pupil it finds for each master. That list is separate from the [battle-order list](../combat/combos.md#41285).

<!-- illustration:bof4-rpgfan-una-apprentice -->
![The Japanese screen asks which party member should study under ウナ (Una). Each current master is listed below the member name.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0198.gif)

*The Japanese screen asks which party member should study under ウナ (Una). Each current master is listed below the member name.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-una-apprentice -->

<!-- illustration:bof4-english-una-apprentice -->
![The English screen asks who will study under Rwolf.](https://lparchive.org/Breath-of-Fire-IV/Update%2009/48-Breath_of_Fire_IV_00478.jpg)

*The English screen asks who will study under Rwolf.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2009/).
<!-- /illustration:bof4-english-una-apprentice -->

Red Herring's Lyta prerequisite fragment at RAM `0x801F0D28`, `AREAS011.EMI +0xC6D28`, loads a record's master byte and compares it with Gyosil ID 6. The fragment and note identify that check; they do not provide a complete enrollment or party-scanning control flow. [Original prerequisite note][notes]; [record/pupil readers][tracker]; [shared record constants][game].

## [41602] Meeting bits and next-reward bytes

The tracker defines the meeting-bit base as character base `+0xD54`, or `0x8011B6A0`. For master ID n it reads byte `base + n/8`, bit `n%8`. Its progress base is character base `+0xD55`, indexed by the one-based master ID. Thus the first master's progress byte is `0x8011B6A2`, rather than the progress-base byte itself.

Progress `0xFF` means done in this reader. Its `master_next` also skips rewards that are skills already present in the shared [learned-skill bitset](../combat/learning.md#41263); item rewards are not skipped through that skill test.

The source comments identify a visit dispatcher at `0x800F8A30` and a first-talk completion path at `0x800F8BC0` for meeting bits. Those locators retain the master-visit context; the complete overlay identity and gift-return flow are not established here. The panel's `master_met` additionally accepts an existing pupil as display evidence, which is a host rule rather than proof the native meeting bit is set. [Constants, `master_next`, `master_met` and visit commentary][tracker].

## [41603] Requirement counters have different shapes

The [Fairy Village reference](../fairy-village/index.md) follows crop workers at the same documented faerie-record base while keeping those production rules separate from this population-count reader.

<!-- illustration:bof4-rpgfan-master-combo-goal -->
![Rwolf, a master, tells Ryu and Nina to aim for a combo of five hits or more next.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0199.gif)

*Rwolf, a master, tells Ryu and Nina to aim for a combo of five hits or more next.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. Identified by comparison with part 9 of the Breath of Fire IV playthrough at the Let's Play Archive. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-master-combo-goal -->

<!-- illustration:bof4-english-master-combo-goal -->
![Rwolf, a master, talks to Ryu and Nina at Kurok.](https://lparchive.org/Breath-of-Fire-IV/Update%2009/46-Breath_of_Fire_IV_00477.jpg)

*Rwolf, a master, talks to Ryu and Nina at Kurok.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2009/).
<!-- /illustration:bof4-english-master-combo-goal -->

These are the tracker mappings and read widths, not a declaration that every field has the same native update path:

| Master IDs / names in the notes | Counter used by the tracker | USA reader origin |
| --- | --- | --- |
| 1 Rwolf, 3 Kryrik | Best combo hits | u8 `0x8011B694` |
| 2 Momo | Hours played | u32 `0x8011AD90` |
| 4 Abbess | Enemy-species flags | Population count across eight u32 words at `0x8011B61C` |
| 5 Njomo | Present faeries | Nonzero first byte across twenty `0x28`-byte records at character base `+0x10B0` |
| 6 Gyosil | Fishing points | Sum of thirty u16 values at `0x8011B95C` |
| 7 Stoll | Filled inventory slots | Four active lists at `0x8011AD98`, category stride `0x200` |
| 8 Una | Best combo damage | u32 `0x8011B734` |
| 9 Bunyan | Best individual-hit damage | u32 `0x8011B760` |
| 10 Lyta | Ryu level | Read as u16 at `0x8011A956` by this tracker |
| 11 Kahn | Encounters | u32 `0x8011B67C` |
| 12 Marlok | Ball rank | u8 `0x8011B6E4` |

The Stoll reader counts a slot only when both ID and quantity are nonzero. It neither sums quantities nor deduplicates repeated IDs, and its category stride omits the [inactive inventory halves](../save-data/inventory.md). The species reader counts bits, not total kills. The faerie scan bound does not independently prove a population cap.

The Ryu-level read is wider than the u8 field used by the [selected save readers](../save-data/index.md#41902). It documents this host access, not permission to treat the adjacent byte as part of a native writable level field. [`counter_read`, `inventory_filled` and constants][tracker].

## [41604] Milestones, reward references and provenance

Red Herring locates master milestone/reward data in the corresponding AREA files. Its reward-table description is 24 bytes per master: up to four two-byte reward references followed by sixteen bytes described as addresses, whose roles remain unexplained. The note's tentative shared RAM location must not be generalized into a revision-independent callback table.

<!-- illustration:bof4-rpgfan-una-lesson -->
![The Japanese dialogue offers to teach Ryu 全力.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0201.gif)

*The Japanese dialogue offers to teach Ryu 全力.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-una-lesson -->

<!-- illustration:bof4-english-una-lesson -->
![Una blames Nina, Ryu and Scias because Kahn has gone. This is the same house as in the Japanese picture.](https://lparchive.org/Breath-of-Fire-IV/Update%2018/32-Breath_of_Fire_IV_00983.jpg)

*Una blames Nina, Ryu and Scias because Kahn has gone. This is the same house as in the Japanese picture.*

English screenshot from a playthrough; region and revision not stated. Capcom (game imagery); Daeren (Breath of Fire IV playthrough); the Let's Play Archive (host). [Source](https://lparchive.org/Breath-of-Fire-IV/Update%2018/).
<!-- /illustration:bof4-english-una-lesson -->

For example, it locates Momo's milestones at `AREAS002.EMI +0x89160` and explicitly credits **Tony H** for that location. That exact upstream credit is retained without expanding the name into an unverified identity. The same note places Momo's reward table at `+0x8A6A8`. Milestone element widths and all trailing address roles are not established by those offsets alone. [Master note and footnote][notes].

The tracker instead declares its own requirement/reward arrays and compares the current value with the next threshold. Its 15-vblank poll and real-time toast duration control host notifications, not native reward timing. [Metadata and polling code][tracker].

## [41605] Comparing incomplete lists

Red Herring lists three Lyta milestones and calls Kahn's 400-encounter entry apparently empty. The tracker includes Lyta's level-35 Benediction and Kahn's Focus at 300/Shout at 400. Beto-b4's separate player list includes those latter entries too. This narrows an omission/disagreement between sources without independently proving the complete native gift path. The player list's regional revision and entry authors are unstated. [Original note][notes]; [tracker metadata][tracker]; [player list][player].

The tracker spells master ID 11 "Khan", while the note/player list use "Kahn". The ID is retained as the comparison key.

## [41606] Native consumers still needed

The US battle notes list a MASTER caller at `0x801ACDFC` reaching `SKILL_ADD` at `0x80194DA8`. That locator does not settle the giver's result handling, full-slot behavior, item insertion or all prerequisite checks. Level-up bonuses have a separate [growth consumer](../combat/rewards.md#41296).

Complete enrollment, giver callbacks, milestone widths, exceptional reward skips and regional equivalents remain open. No master, reward, counter or save was changed or loaded here. [Skill-source call sites][battle].

[Skill learning](../combat/learning.md) | [Growth and rewards](../combat/rewards.md) | [Fishing](../fishing/index.md) | [Inventory](../save-data/inventory.md) | [Master index](../master-index.md)

[notes]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Masters.md
[tracker]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/masters.odin
[game]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/game.odin
[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
[player]: https://beto-b4.webnode.com.br/dicas-breath-of-fire-iv/localiza%C3%A7%C3%A3o%20dos%20mestres%20e%20suas%20skills/
