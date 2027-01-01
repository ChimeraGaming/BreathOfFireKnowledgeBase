# [51000] Graphics and Model Drawing

The Bozos' USA port notes provide an implementation-level account of PS2 drawing beyond the [developer interview](../technical/index.md#50603). These are reviewed upstream observations and host-renderer decisions, not a locally reproduced frame comparison.

<!-- illustration:bof5-rpgfan-nina-mesh -->
![Nina appears behind a wire-mesh barrier, with her red wing visible.](https://www.rpgfan.com/wp-content/uploads/2020/05/Breath-of-Fire-Dragon-Quarter-ss-018.jpg)

*Nina appears behind a wire-mesh barrier, with her red wing visible.*

Dragon Quarter gallery image; capture region and revision unidentified. Capcom (game imagery); RPGFan (gallery publication and host). Mike Salbato is named on the media index; individual screenshot capture credit is not established. [Source](https://www.rpgfan.com/gallery/breath-of-fire-dragon-quarter-screenshots/).
<!-- /illustration:bof5-rpgfan-nina-mesh -->

## [51001] VU1 and model packets

The notes describe VIF1 uploads and commands feeding VU1 programs, which emit GIF packets through XGKICK. They report 29 MPG uploads corresponding to 27 programs, with some uploads belonging to one program. Those are different measured units, not a count of model types.

The host translates these programs to C++ and follows VIF state such as UNPACK, TOPS/ITOP buffering and MSCAL/MSCNT. A native implementation of that path is distinct from a documented model-file container, bone layout or animation format. [RECOMP_NOTES, VU1](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md).

## [51002] Outlines and destination alpha

The source describes character outlines as an inflated dark mesh, gated by the GS destination-alpha test. In that account, ordinary character drawing and outline drawing use different destination-alpha conditions. This supplies a concrete rendering-path observation alongside Yoshikawa's design testimony; it does not identify every outline vertex or material in the original assets. [VU1 and drawing notes](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md).

Host fixes for destination alpha, framebuffer alpha and renderer materials are port implementation work. They must not be described as original PS2 source recovered by this knowledge base.

## [51003] Texture memory and palettes

The drawing notes describe a four-megabyte GS-local-memory representation and block layouts dependent on texture format. Their transfer examples include T4 blocks of 32 by 16 texels and T8 blocks of 16 by 16. A displayed texture is not necessarily stored as one contiguous ordinary image.

Palette loads also have state. The notes distinguish CSM1 palette order, CSM2 linear order and the CLD/CSA controls that decide which palette entries a draw uses. A texture dump without the relevant palette state can therefore be insufficient to explain a visible color. [RECOMP_NOTES, Drawing](https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/docs/RECOMP_NOTES.md).

The author credits Amplitude_Recomp for the GS layout tables used by the host. Source availability does not license Capcom's textures, model data or another project's implementation.

The [GS transfer and texture-state reference](../file-formats/gs-textures.md) gives concrete field units, transfer/sampling distinctions, palette reload controls and alpha handling, with separate general-hardware sources.

## [51004] Remaining format work

[Drawing targets and shadows](drawing-targets.md) distinguish framebuffer and texture-pointer units, reused image storage, shadow parity, scene-depth guards and battle-entry copies.

[Motion changes and pose blending](motion.md) identify original live-pose consumers, scratch spans and the port's interrupted-transition cache. Those fields do not define a complete disk skeleton/animation format.

The [save-picture reference](../save-data/pictures.md) follows a concrete framebuffer consumer, its crop/storage units and the port's deferred readback. It keeps native capture comments separate from host resampling and empty-picture fallback.

Still missing here: a versioned model/container specification, mesh and skeleton records, animation compression, complete material/lighting data, original-file examples and independently checked rendering traces. The reported display frame and host presentation settings must also be kept separate from model-space coordinates.

No model, texture, palette, font, screenshot or protected audio was downloaded or reconstructed for this chapter.

[Official artwork](artwork.md) | [Archive formats](../file-formats/index.md) | [Events and runtime state](../scripting/index.md) | [Master index](../master-index.md)
