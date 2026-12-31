# [50600] Technical Reference

The current code references concern USA PlayStation 2 `SLUS-20499`. They come from The Bozos' port research and inspected source at `d96abd4ff8143547cbe506618095974a11a27bb6`. No original executable was loaded here.

## [50601] Resident code and overlays

`bofdq_prepare.py` defines resident EE code from `0x00100000` up to `0x0026E700`. Its notes identify retained CodeWarrior symbols, while overlay bodies live in EMI archives rather than their empty executable sections. Original symbols, source-level reconstruction and newly written host functions must be distinguished. [Preparation script][prepare].

| Module family | Documented load slot |
| --- | --- |
| `game00.bin`, `rtest00.bin` | `0x01000000` |
| `commu00.bin`, `magic_*.bin` | `0x010C0000` |
| Area `xNNN`, `tNNN`, `eNNN` modules | `0x01140000` |

Many modules share a slot. The preparation code keeps a 64-byte identity header and rejects distinct code with an identical identity header. Module identity and current load state matter alongside an address. A reported count of 302 distinct modules is not the count of unique load addresses. [Preparation and identity handling][prepare]; [upstream overview][readme].

## [50602] Execution and file coordinates

An EE memory address, an ELF file offset, an EMI entry offset and a raw save offset are different coordinates. The preparation script reads ELF section tables and symbols before making its local recompiler inputs. Its generated ELF layout is a tool representation, not an original disc format. [Preparation script][prepare]; [MWo3 wrapper][wrap].

The [archive chapter](../file-formats/index.md) describes stored records. The [save chapter](../save-data/index.md) keeps raw save bytes separate from runtime `Save_work` addresses.

## [50603] Visual design evidence

In the translated 2002 PS Style interview, Tatsuya Yoshikawa explains that the team rejected its initial conventional toon-shader approach. He describes ordinary shading with special processing around character outlines to retain an illustrated appearance. Makoto Ikehara describes the move from pixel art to real-time 3D. This is developer testimony about the design, not a complete rendering specification. Credit belongs to those speakers, Sony's original interview and the shmuplations translation. [Developer interview][interview].

Descriptions that simply call the game cel-shaded should therefore be read as visual shorthand. Shader stages, outline passes, lighting and model formats need their own implementation evidence.

## [50604] Timing and comparisons

Rexdawn's route notes describe seed-dependent shop, enemy and item patterns. Jeff 'Cosmos' Vughs separately describes what is established at New Game versus loading a save. These are attributed run observations, not a complete RNG or timing specification. A comparison needs the same release, initial state, inputs and timing. [Rexdawn's run notes][rex]; [Vughs' route comments][sda].

[Random state and battle entry](random-state.md) separates the two generator states, frame-counter reseeding, turn-order annotations and controlled comparison seeds.

[Options task and drawing](options.md) distinguishes the config task, pressed/repeating input, window pass selector and the port's added pages.

The [map reference](../maps/index.md) follows direct warp tables, their native call contract and host routing choices. [Android field readers](../maps/tracking.md) supply a separate consumer with explicit snapshot and scene-selection guards.

Missing work includes a full task/event reference, complete model and collision layouts, original-game traces and independently checked cross-region mappings. [Research register](../research/index.md).

[prepare]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/bofdq_prepare.py
[wrap]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/tools/wrap_elf.py
[readme]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d96abd4ff8143547cbe506618095974a11a27bb6/README.md
[interview]: https://shmuplations.com/dragonquarter/
[rex]: https://www.speedrun.com/breath_of_fire_dragon_quarter/runs/yo94qj0y
[sda]: https://speeddemosarchive.com/BreathOfFire5.html
