# [51990] Save Pictures and Their Consumers

The Bozos' `d96abd4` source connects the USA `SLUS-20499 v1.00` save picture to named original functions and a host rendering bridge. Native-path details below are attributed source observations. No screenshot, original save, executable or runtime output was fetched or generated. [`bofdq_scshot.cpp`][picture].

## [51991] The picture is taken before the final black tile

The source identifies `Mc_scshot_buff_copy` at EE `0x002667B0`. Its comments describe the field START/menu path and `scex02_main`: after the fade-out finishes, another field draw queues a sprite that copies the frame into the picture buffer. The final black fade tile comes after that sprite in the drawing list.

`Mc_scshot_send_to_memory` at `0x002616C0` then requests `sceGsSetDefStoreImage`, `sceGsExecStoreImage` and `sceGsSyncPath`. Reading only the final presented frame would miss the earlier point in this sequence. This explanation comes from the upstream comments and named call sites, not an independent trace. [Native sequence comments][picture], [drawing notes][notes].

## [51992] Native image coordinates and storage

| Field | USA source description |
| --- | --- |
| Source frame | `512*224` logical pixels |
| Copied rectangle | u `0..512`, v `32..192`, a `512*160` region |
| Picture dimensions | `128*80` pixels |
| GS format | PSMCT16S, numeric value `0x0A` |
| EE destination | `0x01E30000`, length `0x5000` bytes |
| Pixel channels | A1B5G5R5, sixteen bits per pixel |

The objects' texture-page record at `0x007CD5A8` supplies the GS block at signed halfword `+4` and width in 64-pixel units at `+6`. The example block `0x24C0` belongs to the cited X014 observation, not every area. This EE picture destination is neither a raw-save offset nor a physical card address. [Constants and original-sequence comments][picture], [GS field units](../file-formats/gs-textures.md#50782).

## [51993] Named save consumers narrow the checksum question

The comments identify `savefile_save` and `newfile_create` as later consumers: they include the picture in `make_check_sum` processing and write it with `mc_write` frames afterward. This locates an original integrity consumer that the [raw table](index.md#51902) does not describe.

The checksum routine's body, algorithm, complete span and picture offset inside the extracted file are still unknown here. The `0x5000` capture length does not determine its location in a `0x7F20` raw payload. Card-page [ECC](containers.md#51942) is a separate layer. [Save-consumer comments][picture].

## [51994] Port hooks preserve the capture point

The port dispatches native instruction site `0x002667B4`, four bytes into `Mc_scshot_buff_copy`, sets register 3 to `0xFF` as that instruction would and calls `scshot::arm`. It registers an override for `0x002616C0` to handle the later memory transfer. [Instruction-site handler][port], [`install`][picture].

`arm` records the objects' texture block and width. The GS stream's draw path calls `scshot::drawn`; it accepts an armed picture only when format equals PSMCT16S and framebuffer base times 32 equals that recorded block. The host then queues a frame copy into auxiliary renderer image 2. This is the port's bridge for an original GS operation, not a newly recovered retail framebuffer implementation. [`arm`, `drawn`][picture], [GS draw consumer][gs], [image constant][header].

## [51995] Resampling and empty output are host behavior

The host reads that auxiliary image, scales the source rectangle to the actual renderer dimensions and averages integer source-pixel ranges into each of the `128*80` output pixels. Each color channel's top five bits is packed into RGB bits 0-14, with bit `0x8000` set. The result is written as little-endian bytes. [`picture`][picture].

If the renderer image cannot be read or has invalid dimensions, this routine returns its initially zero-filled picture. The comments associate this fallback with headless/no-presentation cases. It is a host fallback, not evidence that retail saves normally have empty pictures.

## [51996] Completion and verification boundary

`sendToMemory` first synchronizes drawing. If a copy is armed or already seen, it defers the store. `frameEnd` synchronizes again, uploads the completed or empty picture to the host texture store and performs a pending EE transfer. An unseen armed draw with a pending transfer takes the empty-picture branch. [`sendToMemory`, `frameEnd`][picture].

The port declares [BozoEngine 0.7.93](checkpoints.md#51980); the comment's older `0.7.3` API reference is historical, not the current dependency declaration. Pixel equality, file round trips, all timing cases, original integrity arithmetic and regional compatibility were not tested here.

[Save Data](index.md) | [Graphics](../graphics/index.md) | [Source credits](../credits/index.md) | [Master index](../master-index.md)

[picture]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_scshot.cpp
[notes]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md
[port]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_port.cpp
[gs]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.cpp
[header]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.h
