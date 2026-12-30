# [31860] Job Actors, Names and Copy Requests

These notes follow Raul Correia and contributors' US PlayStation source reconstruction at `b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b`. They fill in the connections between saved jobs, visible workers and the menus that change them. No retail game or save was run.

## [31861] A saved job is not an actor slot

`Fairy_StartJobs` scans all 60 saved job rows in order and skips inactive rows. Idle, room, clearing and building assignments consume successive actor slots. Hunting assignments have no spawning branch in this routine. Afterward, it clears unused actor slots up to slot 19. A hunter's absence from this actor list does not make its saved job inactive. [Source: job dispatch][jobs].

Room assignments are values 1 through 8. Their zero-based room index is `assignment - 1`; it is not the Scholar, Merchant or other room-type value. The room's worker counter selects one of three spawn records, then advances for the next worker. These are separate indexes: saved job row, room slot, worker within a room and actor slot.

The [fortune reader](fortune-and-records.md#31873) also uses that room order as a column in a shared message table. Its elapsed-battle row comes from each worker's saved anchor.

`Fairy_SetupJobActor` and `Fairy_SpawnWorker` retain the original job row in actor `vars[2]`. They choose one of six village resource IDs using that row modulo 6, set fixed-point X/Y coordinates, and sample the area's height for Z. This connects visible workers to their saved records without treating the actor array as the population list. [Source: actor setup and room spawning][jobs].

## [31862] Selecting a fairy by position

`Fairy_FindActiveJob` counts active rows from index 0 through 59 and returns the underlying row for the requested active-list position. It returns `0xFF` if no row matches. The nickname screen uses this helper to translate its selection into a saved-name row. An on-screen position is therefore not a permanent fairy ID. [Source: active-row lookup][casino].

## [31863] Suggested names and stored names

`Fairy_GenerateName` clears six scratch bytes, then takes a six-bit draw for each of two text-bank tables. Their starting message indexes are 496 and 560. It appends the two zero-terminated fragments. The confirmation paths use this helper for both fairy and party-member nicknames. The generated fragments are text-bank data, not newly generated fairy statistics. [Source: generator and confirmation callers][casino]; [table indexes][header].

The two apply routines store five bytes, but their padding differs:

| Destination | Stored representation |
| --- | --- |
| Fairy saved-name row | Each zero scratch byte becomes `0xFF`; other bytes are copied |
| Joined party member's name | Five scratch bytes are copied directly |

When showing the previous fairy name, `Fairy_ApplyFairyName` converts trailing `0xFF` bytes to zero in a temporary message buffer. It does not apply that conversion to every interior byte. These are game-encoded bytes; five bytes must not be assumed to mean five Unicode characters. [Source: both name writers][names]. See the [saved-name offsets](state.md#31842).

## [31864] Native guards and PlayStation behavior

The generator contains `BreakIfOob(count, FAIRY_NAME_LENGTH)`, and name writers contain `ReturnIfOob` checks. In `platform/bounds.h`, those macros become no-ops under `MATCHING=1`; the checked versions belong to the non-matching build. The five-byte guard in the native source is therefore not evidence that the original PlayStation routine safely truncates arbitrary text-bank fragments. Valid source tables and malformed input are separate questions. [Source: matching and non-matching bounds helpers][bounds].

The same distinction applies to other `PORT_EXPR` and portability helpers. Read the selected branch before treating a native-port safeguard as an original-game rule. No malformed text or save was tested here.

## [31865] Starting a copy request

The request menu and later outcome calculation are separate stages:

1. `Fairy_PickCopyItem` moves among four item categories. A zero item ID is rejected. A selection stores its item index in `record_state` and its category in `copy_slot_state`.
2. `Fairy_ConfirmCopyItem` reads the appropriate item, weapon, armor or accessory flags. An `ITEM_UNSELLABLE` flag takes the refusal path before the copy job starts.
3. `Fairy_StartCopyJob` waits until the message request is no longer active. It calls `Item_Remove` for one item, adds high nibble `0x10` to the saved category, and stamps the worker's battle anchor.

[Source: copy selection, refusal and start functions][copy]. The start routine does not check `Item_Remove`'s return value locally. The [inventory routine][remove] returns false if it cannot find the item or its quantity is too small; a successful removal clears the item ID when its quantity reaches zero. The scheduling code shown here does not roll back its pending state on that false return. No failed-removal case was tested in the game.

The [later resolution routine](mechanics.md#31828) also has an unsellable-item branch. That does not override the earlier menu refusal for an ordinary new request. A pre-existing or externally changed pending record reaches a different code path from selecting an item in the UI.

## [31866] Questions still open

Localized text encodings, all name-fragment contents, original random-draw sequences, retail behavior after failed item removal and cross-release nickname layouts remain unverified. Worker rendering also needs its scene/resource definitions to explain every animation and placement. These findings document inspected source relationships, not a complete village reproduction.

## [31867] The third casino worker selects the nickname event

`Fairy_SetLabelRoomType12` adds the worker's zero-based room ordinal to `0xC005`. The third worker therefore receives selector `0xC007`. In the checked village setup lists, entry 7 sets message `0x00ED` and callback **9**. That callback is `func_801F1538`, named `Fairy_StartNicknameScene` by the pinned symbol table. It retains the actor and selects scene mode **23**, event selection **3**. `Fairy_UpdateCommu02Events` uses that selection to run `Fairy_UpdateNickname`. [Worker labels][nicknameEntry], [area chain][nicknameChain], [callback table][nicknameCallbacks], [symbol mapping][nicknameSymbols], [entry helper][nicknameStart], [event dispatch][nicknameEvents], [event table][nicknameTable].

These particular label, setup-chain and scene-entry functions contain no explicit completed-game flag test. That observation does not establish when the service is usable: message `0xED`'s bank wiring and the complete progression context remain unverified. The answer functions below identify its selected continuations. The [name writers](#31863) remain separate from service entry.

## [31868] Answer callbacks select the target and retain choices

The area 175 step table registers five nickname answer functions at indexes 21 through 25. `UI_MessageDispatchAnswerStep` calls the area's step table for a choice step below `0x80`; other step IDs use the global answer dispatcher. The actual message-bank records choosing those IDs were not loaded. [Area table][answerTable], [answer dispatcher][answerDispatch].

| Callback | Choice index 0 | Other choice values |
| --- | --- | --- |
| `FairyNickname_AnswerHelpNicknames` | Clear message request | Request farewell and clear the actor callback, cancelling the pending service entry |
| `FairyNickname_AnswerWhoGivesNicknames` | Set event step 1, the fairy branch | Set event step 2, the joined-party branch |
| `FairyNickname_AnswerThinkNewNickname` | Copy the raw index to `g_CommuChoicePrimary` | Same copy |
| `FairyNickname_AnswerLikeNickname` | Copy the raw index to `g_CommuChoiceSecondary` | Same copy |
| `FairyNickname_AnswerKeepMakingNicknames` | Clear request and return to event step 0 | Request farewell and set event step 4 |

[Shared callbacks][answers], [copy helper][answerCopy], [event-step table][nameTables]. Both `MENU_SELECTION_IDLE()` and `MENU_SELECTION_ARMED()` refer to the raw choice index: zero and nonzero respectively. Here those macro names do not mean that the dialogue is waiting or finished. These are transient choice bytes, separate from the saved five-byte names. [Definitions][choiceMacros], [saved names](state.md#31845).

## [31869] Generated and entered names use different confirmation paths

For both fairies and party members, the primary choice byte selects substep 6 when zero and substep 7 otherwise. Substep 6 runs generation and confirmation; substep 7 runs the editable name grid. The tables, rather than a choice label inferred from English, establish these routes. [Fairy selection][fairyChoice], [party selection][memberChoice], [continuation tables][nameTables].

The generated-name confirmation resets its inner step to zero on a zero secondary byte, causing another generation. A nonzero byte advances toward applying the generated name. The entered-name confirmation instead advances toward applying the entered name on zero, and returns to the entry screen on nonzero. The same stored byte therefore needs its current continuation context. [Generated confirmation][generated], [entered confirmation][entered], [party counterparts][memberNames].

For a fairy, a nonzero entry-completion flag followed by scratch byte 0 equal to zero copies the original roster's five name bytes into scratch before the final question. That fallback reads `g_Fairies[row]`, rather than the current saved-name row. A zero completion flag takes the farewell path. The final writer still applies the [five-byte padding rules](#31863). No localized character grid or malformed entry was tested. [Entry completion and fallback][entered], [name writer][names].

[Village overview](index.md) | [Mechanics](mechanics.md) | [Save layout](state.md) | [Finding register](../research/index.md#32502)

[jobs]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_jobs.c
[casino]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c
[header]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/commu02_08.h
[names]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/menu_windows.c#L478-L540
[bounds]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/platform/bounds.h
[copy]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu04/06/fairy_scene.c
[remove]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/party/item/item_remove.c
[nicknameEntry]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L137-L146
[nicknameChain]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area175/13/area175_13.c#L650-L666
[nicknameCallbacks]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/game/00/data.c#L739-L768
[nicknameSymbols]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/config/symbols/emi+etc+commu00+00.toml#L53-L57
[nicknameStart]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L229-L235
[nicknameEvents]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L505-L508
[nicknameTable]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu00/00/fairy_events.c#L771-L773
[answerTable]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/area175/13/area175_13.c#L668-L695
[answerDispatch]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/engine/ui/message/ui_message.c#L662-L681
[answers]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/shared/Fairy_Answers.inc.c#L175-L215
[answerCopy]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/area/worlds/world04.h#L44-L50
[choiceMacros]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/include/menu/gameui.h#L183-L188
[nameTables]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/overlay_data_2.c#L184-L217
[fairyChoice]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L1936-L1949
[memberChoice]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L2265-L2278
[generated]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L1953-L1988
[entered]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L2025-L2087
[memberNames]: https://github.com/raulcorreia7/bof3-decomp/blob/b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b/src/overlays/commu/commu02/08/fairy_casino.c#L2286-L2423
