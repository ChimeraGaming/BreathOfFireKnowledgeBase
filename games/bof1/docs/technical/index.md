# [10600] Technical Specifications

A file position, a SNES CPU address and a GBA memory address describe different locations. Every address below retains its source's platform and target.

[SNES addresses](#10601) | [GBA memory](#10602) | [Gameplay hooks](#10603)

## [10601] SNES image and address model

The inspected USA identity is a 1.5 MiB LoROM image without a copier header. vinheim3's randomizer converts its low-bank table coordinates with `bank * 0x8000 + (address % 0x8000)`. In that specific model, `0A:A000` becomes file offset `0x52000`. This is the function used by that tool, not a general conversion for every SNES bus address. [Identity](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/rom_identity.txt), [conversion and little-endian word helpers](https://github.com/vinheim3/randomizers/blob/4871072c754783ed3a14d824408b9d626bf12005/src/js/bof/utils.js).

The SNES recompilation uses CPU addresses such as `$80:DBD4` for hooks. Keep those banked addresses distinct from the randomizer's file offsets. Adding `0x200` only makes sense when the actual input has a copier header and the referenced offset was defined for a bare image.

## [10602] GBA memory windows

| Window | Size | Evidence |
| --- | --- | --- |
| External work RAM, `0x02000000` | 256 KiB | [European project's linker script](https://github.com/StanHash/bof_old/blob/600557b156ab34ecdd998de96742546a632a70e8/bof.lds) |
| Internal work RAM, `0x03000000` | 32 KiB | Same linker script |
| Cartridge ROM, `0x08000000` | 32 MiB address window in the linker configuration | This is not a claim that the game image is 32 MiB |

The [gbadoc memory reference](https://gbadev.net/gbadoc/memory.html) independently explains the platform windows. The USA image identified by the decompilation is 4 MiB.

In StanHash's European [`AgbMain`](https://github.com/StanHash/bof_old/blob/600557b156ab34ecdd998de96742546a632a70e8/src/main.c), startup clears EWRAM and all but `0x200` bytes of IWRAM through DMA3 before initialization and the main loop. Its [SRAM routines](https://github.com/StanHash/bof_old/blob/600557b156ab34ecdd998de96742546a632a70e8/src/agbsram.c) operate bytewise and configure SRAM wait states. They do not by themselves identify save-slot fields.

## [10603] Version-specific gameplay hooks

rages4calm's [`src/bof_gamedata.c`](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_gamedata.c) documents the USA SNES inventory check at `$80:DBD4`: 48 usable slots before the relevant Ox story flag and 64 afterward. The port changes this behavior optionally; its comment distinguishes the saved capacity from the original availability check.

This is an existing researcher's source observation, not an independent trace of the retail executable. A full event-flag map, collision model, map-loader call chain and cross-revision hook validation have not yet been established here.

The [USA GBA state consumers](../engine/gba-state.md) keep IWRAM state bytes, EWRAM word stores, object-relative fields and ROM table addresses distinct. A live RAM setter is not a save serializer.

[File formats](../file-formats/index.md) | [Save data](../save-data/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
