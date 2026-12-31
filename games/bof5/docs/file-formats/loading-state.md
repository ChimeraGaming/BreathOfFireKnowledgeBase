# [50720] Resource Loads and Shared Buffers

The Bozos' USA `SLUS-20499 v1.00` source at `d8a149b` connects archive loading, temporary storage and a battle resource cache. The original-path descriptions and the port's added invalidation are separate evidence.

## [50721] A cached file number does not preserve its bytes

The source comments identify EE `0x01DAD000` as shared storage for effect data and compressed player-model staging. `Battle_magic_load` retains the last spell-archive number at battle work `+0xDC`, EE `0x00550FBC`, and can skip another read. The notes associate ordinary cache resets with battle/turn initialization. [Original-path commentary][hook], [cache reset notes][cache].

The described second-Dive failure requires AP remaining after a Dive, with the author naming the earlier infinite-AP option or a checkpoint created under it. That report does not establish a routine retail failure or a complete lifetime rule for every resource. [Conditions and loading sequence][hook].

## [50722] The port invalidates a two-byte cache field

At native site `0x00163298`, labeled `Pl_file_load_req +0x18`, the replacement preserves the indicated `a0`-to-`s0` register move. It then writes `0xFF` to both `0x00550FBC` and `0x00550FBD`, producing the little-endian sentinel `0xFFFF` for no cached spell archive. This is an added invalidation at a model-load boundary, not an original retail store. [Exact branch][hook].

`Cd_read_emi +0x04`, site `0x0011FC74`, is a different hook. It preserves `a3 = 1`; optional tracing records the low sixteen bits of the requested file number and the return address. A trace identifier is not an EMI directory-entry offset. [Read-request trace][trace].

## [50723] Transfer chunks and loader work have different roles

The notes describe 64 KB reads into `Cd_buff` at `0x0073C500` and once-per-frame polling of `sceCdSync(1)`. Their loader watches use `Cd_work +0` at `0x0075C580` for state and `+0x10` at `0x0075C590` for sector. These are attributed runtime coordinates, distinct from archive payload offsets and the shared staging buffer. [Loader notes][loader].

## [50724] Remaining format work

The [EMI directory](index.md#50701) and [compressed-entry staging](text.md#50744) have separate descriptions. Complete loader states, cache callers, expanded-size fields, compression tokens and regional mappings remain open. No original archive, model, effect stream or game runtime was loaded. The Bozos and contributors receive credit for the locators, source and reported comparisons.

[Archives and text](index.md) | [Module images](modules.md) | [AP and turns](../combat/ap-and-turns.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[hook]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_port.cpp#L293-L303
[trace]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_port.cpp#L286-L292
[cache]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L1354-L1370
[loader]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#L1372-L1385
