# [60600] Technical Specifications

These notes describe the published Japanese service interface. They do not infer engine code or data formats from screenshots or store descriptions.

[Client delivery and compatibility reports](client-and-requirements.md) compares developer testimony, dated mobile requirements and test feedback.

[Distribution IDs and account boundaries](distribution-and-accounts.md) separate preserved store links, test-account instructions and a character-facing code from client revisions and login identities.

[Development evidence](development-credits.md) distinguishes Capcom's dated organization statement and early mode-design targets from final client behavior.

## [60601] Platforms and client delivery

The service supported Windows PCs, Android devices and later iOS. Contemporary Kultur reporting says the Windows member-site Start button launched a **client**, rather than running the game inside the browser. 杉浦一徳 separately confirms the EXE choice in a developer interview. Android used a store-distributed application. Earlier browser-game descriptions should therefore retain their date and source. No client binary or launcher protocol was inspected. [Kultur, 19 February 2016](https://kultur2.blog.fc2.com/blog-entry-3413.html), [developer testimony](https://gamebiz.jp/news/157095), [platform launch dates](../versions/index.md#60301).

## [60602] Accounts and shared progress

In the February interview, 清川一郎 explains that mobile-only play did not require the separate service ID, Windows required a DMM.com ID, and sharing progress between Windows and mobile required linking that ID. This does not mean mobile play had no server-side identity. [箭本進一's developer interview](https://www.4gamer.net/games/227/G022777/20160215042/).

The August COG announcement distinguishes its campaign's eligible accounts from DMM accounts. It does not document migration between providers. Keep that later route separate from the February account instructions. [Capcom's COG announcement](https://www.4gamer.net/games/227/G022777/20160809064/).

## [60603] Service-dependent state

The shutdown Q&A ties continued play and saved progress to the service. It is evidence of the published lifecycle, not a schema for local caches, authentication, packets or server storage. A recovered installer alone would not establish those missing details. [Preserved official Q&A](https://www.inside-games.jp/article/2017/07/27/108809.html), [service history](../versions/index.md#60303).

## [60604] Formats and implementation gaps

| Subject | Current evidence boundary |
| --- | --- |
| Executable and engine | Names, exact revisions, instruction targets and engine version not established |
| Archives and compression | No verified VI-specific header, directory, codec or extraction specification |
| Maps and collision | No verified map record, geometry, camera, collision or event format |
| Graphics and animation | Published images do not establish texture, palette, sprite or animation layouts |
| Save state | Closure policy known; local/server serialization and cache relationships unresolved |
| Networking | Cross-platform play documented; packet formats and server implementation unresolved |

These are documentation gaps, not claims that the original formats lack those features. Do not apply the PlayStation structures or tools for III/IV to VI. [Tool review](../tools/index.md), [research gaps](../research/index.md#62503).

## [60605] Official-site preservation

The Internet Archive's [capture catalogue for the official root](https://web.archive.org/cdx/search/cdx?url=bof6.jp%2F&output=json&filter=statuscode%3A200&filter=mimetype%3Atext%2Fhtml&collapse=timestamp%3A4) lists HTML captures including `20130801135401`, `20140209051820`, `20150106232631`, `20160102204045` and `20170317114703`. This confirms catalogue records, not complete preserved pages or downloadable client content. The selected 2017 replay returned a temporary service error during review.

Contemporary articles retain links to the historical promotion domain `bof6.jp` and the separate `dmm-members.bof6.jp` and `cog-members.bof6.jp` member sites. Their current availability is not certified by the old links. Original notices, related scripts and page dependencies still need individual checks. [Windows report](https://kultur2.blog.fc2.com/blog-entry-3413.html), [COG release](https://www.4gamer.net/games/227/G022777/20160809064/), [closure report](https://www.4gamer.net/games/227/G022777/20170727130/).

[Combat and missions](../combat/index.md) | [Resources](../resources/index.md) | [Master index](../master-index.md)
