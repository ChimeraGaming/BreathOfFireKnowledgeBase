# [50640] Options Task, Input and Drawing

The Bozos' USA `SLUS-20499 v1.00` source at `d8a149b` identifies the original Options task and the functions reused by its added menu pages. Original-path annotations and concrete host reads are distinguished below. These are loaded EE coordinates, not file offsets or a complete task structure.

## [50641] Title and camp share a config task

The source identifies `Sub_config` as the task entry used by the title's Config command and the camp menu's `cmmd_config`. Its task is annotated at EE `0x0075D3F0`, with the selected row at `+8` and Information-line message ID at `+0x14`.

The replacement receives the task pointer through register `a0`. Its help update reads the row as a signed byte and writes the message ID as a halfword. It does not establish the type or purpose of the intervening task bytes. [Original task account][screen], [concrete pointer and field reads][input].

## [50642] Repeating and newly pressed input differ

| USA EE coordinate | Role described by the source |
| --- | --- |
| `0x007FDA20` | Repeating pad word used for up/down |
| `0x007FD9D0` | Newly pressed pad word |
| `0x007FD880 / 0x007FD882` | Decide and cancel masks |
| `0x007FD80E` | Fade-in-progress gate |
| `0x002B5AF0` | u16 help-message table indexed by row |

The header associates these with native `config_prm_select` at `0x0026B8F0`. The host replacement reads the two pad words as u16 and the fade state as a byte. It delegates the ordinary Options page back to that original function; its L1/R1 page switching is added behavior. In particular, the host's row clamp from 0 to 7 is not evidence that every original menu or task has exactly eight entries. [Native input commentary][screen], [constants][constants], [replacement branch][input].

## [50643] One window has two drawing passes

The source names title drawing function `win02_config_trans0` at `0x001B5900` and camp function `win04_config_trans0` at `0x001C7350`. Its annotations describe two calls per frame: window halfword `+0x0E` selects panels/text when zero and cursors when nonzero. Panel drawing uses `Window_disp`, `Window_title_sheet` and `Winprint_str`; the cursor pass uses `Light_csr_disp` and `Waku_csr_disp`. The Information line resolves the task's `+0x14` through `Mess_adrs_get`. [Original drawing account][screen].

The concrete `configTrans` wrapper reads `+0x0E` as u16 and interprets window `+0x14`, `+0x16` and `+0x18` as signed halfword x, y and width. The cited native geometry is `0x5A, 7, 0x14C`. These window-relative fields are different from task-relative `+0x14`, despite sharing an offset. [Wrapper and title/camp adapters][drawing].

## [50644] Added pages do not establish retail features

Video, Cheats, Warp, Items and Quit are the port's added pages. On its original Options page, the wrapper delegates native drawing and adds page signs; elsewhere it draws its own panels or cursors through the reused functions. Its help messages start at ID `0xEF00`, with text storage from `0x000F0000` and help slots from `0x000F8000`. These are host allocations and identifiers, not recovered original message banks. [Page/help constants][constants], [help interception][help], [drawing delegation][drawing].

The added Quit branch requests host exit. It must not be used to describe the original game's regional temporary-save or SOL commands. [Quit request][quit], [existing save/version distinction](../combat/index.md#51203).

## [50645] Remaining checks

The native instruction bodies, complete task/window layouts, option serialization, repeat timing and regional equivalents remain open. The source's function names and original-path account are credited to The Bozos, including boubou666, Arzaroth and contributors. No original Options screen or port runtime was executed for this reference.

[Technical reference](index.md) | [Message banks](../file-formats/text.md) | [Save data](../save-data/index.md) | [Master index](../master-index.md)

[screen]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_menu.cpp#L1-L20
[constants]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_menu.cpp#L44-L114
[input]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_menu.cpp#L639-L668
[help]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_menu.cpp#L674-L689
[drawing]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_menu.cpp#L1010-L1040
[quit]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_menu.cpp#L623-L632
