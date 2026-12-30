# [60610] Client Delivery and Compatibility Reports

Surviving reports describe delivery choices and advertised requirements. They do not identify client hashes, exact builds or asset formats.

## [60611] The producer confirms a Windows executable

In the 19 February 2016 Social Game Info interview, 杉浦一徳 explains VI's EXE choice by contrasting it with experience on another, heavier browser game. This corroborates the [contemporary launcher report](index.md#60601). It does not identify an engine, executable filename or launcher protocol, or establish a playable browser edition of VI. [Interview by 原孝則 and 御簾納直彦][interview].

## [60612] A reported image-selection problem

杉浦 also says high-resolution Android devices in the earlier test fetched PC image data, slowing processing, and that this had been corrected by the interview. This is developer testimony about resource selection, without a measured benchmark or recovered archive layout. [Android test discussion][interview].

## [60613] Published mobile requirements disagree

| Source and date | Advertised requirement |
| --- | --- |
| Famitsu event report, 4 February 2016 | Android 4.2 or later; iOS 8.0 or later and iPhone 5 or later |
| 4Gamer Android product description, labeled 24 February 2016 | Android 4.1 or later; at least 2 GB memory; some devices excluded |

[坂本ビス太's event report][event] and the [dated Android catalogue][android] describe different thresholds. No client identifiers connect them to binaries, so the lower Android figure is not presented as a verified compatibility change. The February iOS requirement was a prerelease statement, not its July launch date or a current compatibility guarantee.

## [60614] Test feedback is not a patch manifest

Capcom's 29 September 2015 response to the 8-15 September Android test promised image-resolution/rendering changes, lower early stamina costs, easier Fellow growth and better repeated multiplayer sessions. These were intended changes. No patch identifier or complete implementation trace accompanies the reproduced response. [Capcom response, preserved by 4Gamer][feedback].

The later interview's claim about corrected image selection is more specific than that earlier plan. It still does not establish texture dimensions, memory use or a complete revision history.

## [60615] Credits and remaining gaps

原孝則 handled the interview and structure; 御簾納直彦 wrote it. 杉浦一徳 and 清川一郎 supplied developer testimony. Social Game Info, now gamebiz, published it. 坂本ビス太 reported the Famitsu event. Capcom supplied the feedback statement and product description; 4Gamer preserves those separately from its own reporting.

The [distribution reference](distribution-and-accounts.md) now preserves store listing IDs; client build identifiers remain unknown. Still needed: original requirement notices, exact Windows requirements, final iOS exclusions, asset-selection rules and subsequent changes. No client or game resource was downloaded or run.

[Technical specifications](index.md) | [Service history](../versions/index.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[interview]: https://gamebiz.jp/news/157095
[event]: https://www.famitsu.com/news/201602/04098795.html
[android]: https://www.4gamer.net/games/256/G025658/
[feedback]: https://www.4gamer.net/games/256/G025658/20150929031/
