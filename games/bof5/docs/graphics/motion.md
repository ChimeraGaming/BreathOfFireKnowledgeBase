# [51020] Motion Changes and Pose Blending

The Bozos' USA `SLUS-20499 v1.00` source at `d96abd4` identifies original pose consumers and a port change for interrupted transitions. It describes live animation state, not a complete model/animation file format. No model, pose buffer, video or original runtime was fetched or executed. [`bofdq_motion.cpp`][motion].

## [51021] Original sequence fields and consumers

| Named USA function | EE address | Attributed role |
| --- | --- | --- |
| `Obj_seq_set` | `0x00187770` | Select a motion and start its transition |
| `obj_motion_matrix` | `0x00189460` | Prepare current/old bone poses |
| `Obj_blend_matrix` | `0x00188EF0` | Blend the poses before matrix construction |

The source describes current/old sequence fields at object `+0xA8/+0xAA`, current/old frame fields at `+0xAC/+0xAE`, transition count at `+0xA6` and flag mask `0x10` at `+0xA3`. `Obj_frame_now_to_old` copies keyed state between the object's frame-buffer regions at `+0x1000/+0x10C0`; that buffer is described as `0x00551560 + 0x4980*slot`. [Original-path comments][motion].

## [51022] Scratch poses are not disk records

The note places the current pose at scratchpad `0x70000180` and old pose at `0x70000A80`, describing `0x24` bytes per bone for rotation, translation and scale, up to 64 bones in this path. `Obj_matrix` then builds matrices from the current pose.

The host copies `0x900` bytes for each retained pose, matching `64*0x24`. That span does not establish a universal model-file bone limit, channel encoding or compressed keyframe stride. The original transition begins with count 15; the cited weight table at `0x0029D080` ranges from approximately 0.983 at count 15 to 0.017 at 1. The full curve and on-disc source are not reproduced here. [Comments and constants][motion].

## [51023] A keyed old pose can differ from the displayed pose

In [issue 13][issue], spekkio-kun reported abrupt animation changes after rapid analog-stick taps and reported the same behavior in PCSX2. boubou666 explained that a new transition starts from the previous motion's own keyed pose, even when its earlier transition was barely visible. The fix retains the displayed blend when a new motion interrupts it. The reporter later confirmed the change in version 0.2.7. These are upstream reports; linked recordings were not reviewed.

The port implementation intercepts the three functions above, while still calling each generated original function. Its registration is wired through the port registry. [Wrappers and `install`][motion], [registration caller][port].

## [51024] Retained pose selection has explicit guards

Before `Obj_seq_set`, the wrapper records whether transition flag `0x10` and the u16 count are both nonzero. After the original call, it accepts a cached pose only if that transition was active, the cached model equals the object's u32 model field at `+0xB0` and the cached pose is no more than eight vblanks old.

`objBlendMatrix` substitutes the held pose into the old-pose scratch area only when the model still matches. It calls the original blend, then copies the resulting current-pose bytes into its cache. This changes the blend input; it is not an independently implemented animation decoder or movement simulation. [`objSeqSet`, `objBlendMatrix`][motion].

## [51025] Cache lifetime and raw mode are host policy

The cache keys objects by their masked EE address. `objMotionMatrix` clears it when the observed vblank counter moves backward or its size exceeds 4,096 entries. Eight-vblank freshness and the entry guard are host rules, not original animation duration or game population limits.

`BOFDQ_RAW_MOTION=1` disables the wrappers' extra work and calls the original functions. The environment choice is cached on the first `enabled` call, so this source does not provide a live toggle by changing that variable later. [`enabled`, `objMotionMatrix`][motion].

## [51026] Remaining format work

The source comments say movement positions, speeds and timing remain unchanged while the drawn pose is improved. That is the stated scope of this port modification, not a fresh equivalence test. Original channel decoding, skeleton hierarchy, model-to-motion references, all transition callers and regional layouts remain unresolved.

[Graphics](index.md) | [Actor record identities](../scripting/actors.md) | [Source credits](../credits/index.md) | [Master index](../master-index.md)

[motion]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_motion.cpp
[port]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_port.cpp
[issue]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/issues/13
