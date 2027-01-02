# [40620] Camp Menu Records and Transitions

plaught-armor's USA `SLUS_013.24` source at `8906ac0` documents the original SGAMEN records and supplies a hand-ported menu tick. The addresses below are that source's mapped game-memory view. Its replacement behavior is not an independently traced retail instruction listing. [Menu notes][notes], [replacement and constants][camp].

<!-- illustration:bof4-yorae-camp-menu-bitmap -->
![The camp menu lists commands on the left, three front-party records and reserve portraits on the right.](https://raw.githubusercontent.com/richenberg/yorae-breath-of-fire-iv-recomp/29f69709d26aded086490e8cd7bb897784107df8/site/shots/menu-off.webp)

*The camp menu puts commands beside front-party records and reserve portraits. This Yorae comparison image uses bitmap lettering; it does not prove a formation change was saved.*

Yorae native project at 29f6970, based on USA SLUS-01324; project display. Capcom (game imagery); richenberg (Yorae project and screenshot publication); plaught-armor (upstream port); GitHub (host). Capturer not separately named. [Source](https://github.com/richenberg/yorae-breath-of-fire-iv-recomp/blob/29f69709d26aded086490e8cd7bb897784107df8/site/index.html#L541-L547).
<!-- /illustration:bof4-yorae-camp-menu-bitmap -->

<!-- illustration:bof4-nk-status-rows -->
![The status menu of the Japanese PlayStation version asks whose data to show. リュウ (Ryu), ニーナ (Nina) and クレイ (Cray) are in front under Forward, サイアス (Scias), アースラ (Ursula) and マスター (Ershin) behind under Backward.](https://assets.st-note.com/img/1744748762-76hkBtcOo249SqZPpiXa8Lsr.jpg)

*The status menu of the Japanese PlayStation version asks whose data to show. リュウ (Ryu), ニーナ (Nina) and クレイ (Cray) are in front under Forward, サイアス (Scias), アースラ (Ursula) and マスター (Ershin) behind under Backward.*

Japanese version; photo of the screen. Capcom (game imagery); N.K. (カプコンはアクションだけじゃない！ 失われた竜の息吹は蘇るのか。ブレスオブファイアⅣの魅力を語る。). [Source](https://note.com/joyous_camel929/n/ncfdcbe9040db).
<!-- /illustration:bof4-nk-status-rows -->

## [40621] Commands and records have different fields

SGAMEN is overlay `0x11`, loaded at `0x801AA000`; the replaced tick is `0x801AA28C`. Its seven original commands retain numbers 0-6: Item, Special, Equip, Status, Change, Setting and Save. Added Masters/Journal commands open host panels instead. [Command enum and overview][camp].

| Record | Selected fields in the source |
| --- | --- |
| Command window, `0x8011DCEC` | u8 `+4` open, u8 `+6` width, signed-byte `+0x0C` cursor |
| Party window, `0x8011DCD4` | `+0x0C` front/back view, `+0x0D` swap allowed, `+0x0E/+0x0F` state |
| Menu record supplied in `a0` | u8 `+0` page, `+6` screen-opening state, u16 `+8` selected command |

These are separate structures. A cursor byte and the selected-command halfword must not be treated as the same address or width. [Record definitions][camp], [original-window notes][notes].

## [40622] The replacement gates input before command handling

`camp_tick` clears menu `+8`, then reads buttons only when u8 lock `0x8011DB9C` is zero. Select is handled first. Otherwise command and party-view handling require Command-window width `0x4C`.

Newly pressed buttons come from u16 `0x80116D3A`; repeating navigation uses `0x80116D3E`. Confirm/cancel use masks read at `0x80116D84/0x80116D86`. These are readers in the hand port, not a recovered repeat-delay formula. [Tick and `command_tick`][camp].

## [40623] Opening a game screen clears selected state bytes

For an accepted original command, `command_confirm` clears byte `0x801E8898` and six bytes at `0x801E88A8 + 5*i`, for `i` from 0 through 5. It does not clear six complete five-byte records.

The helper advances the menu page and writes the chosen command to u16 `menu +8`; non-Save commands set `menu +6` to 1. Status sets Command-window `+0x0E` to `0xFF`; Change sets Party-window `+0x0F` to 1. Added host-panel commands return before these game-screen writes. Save eligibility has its own [caller boundary](../save-data/operations.md#41961). [Confirmation branches][camp].

## [40624] A view toggle does not prove party reordering

`party_swap` first checks the fourth party-slot byte, with `0xFF` meaning absent. On Left/Right it clears two Party-window state bytes and XORs its `+0x0C` view byte with 1. This fragment does not itself rewrite the saved party-index list. Follow the later consumers before interpreting the display state as a permanent formation change. [Party-view helper][camp].

The port also remaps Start to the camp-menu button only while its field overlay is resident. That is a host control change; original command-record identities do not make it a retail control rule. Complete original menu instructions, formation commits and regional/PC equivalents remain open. [Header and input-remap description][camp].

[Technical specifications](index.md) | [Save command](../save-data/operations.md) | [Master state](../masters/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[notes]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/text-and-ui.md
[camp]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/camp_menu.odin
