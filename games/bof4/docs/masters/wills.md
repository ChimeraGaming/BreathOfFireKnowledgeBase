# [41620] Will Actions and Their Limits

Red Herring's pinned notes distinguish innate Wills from master-dependent Wills. Selected spell profiles and arithmetic are documented, but a complete trigger dispatcher is not. These are USA-oriented source notes, without a separately identified retail revision. [Wills][wills], [Cheering][cheering].

## [41621] Cheering has its own healing profiles

The Cheering note identifies Nina's innate action as skill `0xE1`/225, targeting the front player party, with AP cost zero. It describes activation from the back row. These are attributed spell/behavior descriptions, not a recovered trigger probability. plaught-armor's separate US battle catalogue also lists 225 Cheering and 226 CoveringFire as actions without menu descriptions. [Spell note][cheering], [US skill-source catalogue][battle].

<!-- illustration:bof4-rpgfan-nina-cheer -->
![Nina calls ファイトです！ while light surrounds her allies on a beach. スイミンクラブ is the enemy listed.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-IV-ss-0218.gif)

*Nina calls ファイトです！ while light surrounds her allies on a beach. スイミンクラブ is the enemy listed.*

Japanese-language screenshot from an RPGFan gallery; version not labeled. Capcom (game imagery); RPGFan (gallery publication and host). Individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-iv-screenshots/).
<!-- /illustration:bof4-rpgfan-nina-cheer -->

The ordinary skill table's power zero is marked unused in the note. Its healing profiles instead use power 10:

| Profile | `MAGIC047.EMI` offset | Loaded RAM | Multiplier |
| --- | --- | --- | --- |
| Standalone | `0x17834` | `0x801EA034` | 100 |
| First sequela | `0x17838` | `0x801EA038` | 110 |
| Second sequela | `0x1783C` | `0x801EA03C` | 130 |
| Third sequela | `0x17840` | `0x801EA040` | 25 |

Thus zero in that general power field is not evidence that Cheering heals zero. These profiles use the separately documented [battle healing layout](../combat/healing.md#41232). The note reports sequela behavior, but does not show every condition under which an automatic Will enters that path. [Original profile locators][cheering].

## [41622] Wild's visible increment rounds before adding

The Una/Wild fragment at RAM `0x801D91D4`, `BTLMOVE.EMI +0x111D4`, loads pending damage at `+0x0C`, performs an arithmetic right shift by two and adds the shifted value back. For nonnegative, representable damage:

```text
new_pending_damage = damage + floor(damage / 4)
```

For example, pending damage 7 becomes 8. The fragment writes pending damage, not final HP, and omits its surrounding activation guards. Red Herring also reports a ten-point accuracy reduction, but provides no accuracy instructions in this listing. That claim remains separate from the displayed increment. [Wild note and instructions][wills].

## [41623] Keep withdrawn claims and missing callers visible

The same source explicitly withdraws its earlier explanation that Rwolf's Haste adds front-row average agility. Its current note says the effect remains unknown. That earlier explanation is not a supported formula here. [Author's correction][wills].

Abbess/Reck has a different [learning-roll consumer](../combat/learning.md#41261), rather than an immediate stored learning-stat increase. Complete innate/master trigger timing, AP dispatch, Haste behavior and regional/PC comparisons remain open.

[Master state and counters](index.md) | [Healing](../combat/healing.md) | [Accuracy and critical hits](../combat/hits-and-criticals.md) | [Combat](../combat/index.md) | [Master index](../master-index.md)

[wills]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Mechanics/Battle/Wills.md
[cheering]: https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Spells/Healing%20Spells/Cheering.md
[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
