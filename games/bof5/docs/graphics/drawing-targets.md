# [51040] Drawing Targets and Shadows

The Bozos' USA `SLUS-20499 v1.00` renderer at `d96abd4` records how drawing targets are reused for shadows, movement ranges and battle entry. Its comments describe the original drawing path; the renderer's image IDs and replacement operations belong to the port. No original frame or game data was loaded here.

## [51041] Frame and texture pointers use different units

The source identifies three displayed frame buffers with `FRAME.FBP` values `0x00`, `0x38` and `0x70`. Their corresponding texture-block values are `0x0000`, `0x0700` and `0x0E00`. The shadow target uses FBP `0xC8`, corresponding to texture block `0x1900`: the reader multiplies FBP by 32 before comparing the two kinds of pointer. These are GS memory coordinates, not EE addresses or archive offsets. [Target selection and texture reads][targets].

The ordinary frame is 512 by 224. The notes describe a 512-by-256 CT16S shadow image, but the implementation also tracks 512-by-224 draws into that target. A texture's dimensions and the dimensions last drawn into it are separate quantities. [Drawing notes][notes], [target dimensions and sampling][sampling].

## [51042] A block address does not identify its current contents

The host sets `shadowDrawn` when drawing into the shadow target. An image upload to the same destination block clears that flag, letting a subsequent texture read use uploaded pixels instead. Its comments identify save-screen pictures as one reuse of that storage. The block number alone therefore does not prove that a reader is looking at a shadow. [Upload handling][upload], [draw selection][targets].

The renderer calls this target image 1 and keeps the previous displayed picture in image 3. Those numbers identify host rendering resources, not original game objects or file entries.

## [51043] Shadow parity and scene depth are separate tests

The source attributes the shadow and movement-range passes to closed volumes using context 2 and the scene's depth. With `COLCLAMP` clear, adding `0x80` twice wraps the stored byte to zero. The comments connect the resulting odd/even surface count to the visible shadow or range mask. Saturating the result would lose that distinction. [Blend interpretation][blend].

The port replaces one exact blend tuple under its stated binary-value assumptions. This is not a replacement formula for arbitrary GS blending. Its `frameDepth` selection is another condition: depth testing must be enabled, the target and scene Z-buffer pointers must match, and the target must be 512 by 224. That host path lets foreground floor geometry hide the far side of a range ring. [Blend guard][blend], [depth guard][depth].

## [51044] Battle entry reuses rendered images

The reader recognizes a texture sampling a different one of the three displayed frame buffers and takes a copy of the previous picture. Its comments associate that path with the field zooming and fading while battle loads. This is a rendered-frame read, rather than a newly uploaded ordinary texture. [Previous-frame selection][previous].

A separate local-copy branch recognizes zero-offset, 512-by-224 CT32 transfers from one of those frame blocks into `0x1900`. The host copies either the current frame or the previous frame into its auxiliary image, according to the source block. The comments identify this reuse with battle-entry blur. These guards describe the inspected reader; they do not enumerate every native transition or framebuffer-copy pattern. [Local-copy guard][copy].

## [51045] Remaining work

Still needed: complete native packet sequences, material and mesh records, other rendering targets, original-frame comparisons and regional equivalents. The [outline reference](index.md#51002), [GS transfer fields](../file-formats/gs-textures.md) and [save-picture consumer](../save-data/pictures.md) cover related uses without treating a displayed image as an archive specification.

[Graphics](index.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[notes]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md#vu1-toolsbofdq_vu1_genpy-runtimebofdq_vu1cpp
[targets]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.cpp#L715-L738
[sampling]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.cpp#L835-L885
[upload]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.cpp#L647-L660
[blend]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.cpp#L781-L800
[depth]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.cpp#L879-L887
[previous]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.cpp#L715-L732
[copy]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/runtime/bofdq_gs.cpp#L1349-L1373
