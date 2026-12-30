# [20500] Disassembly and Source Research

Contents: [projects](#20501), [coverage units](#20502), [provenance](#20503), [unproved behavior](#20504).

## [20501] What exists?

| Work | What was inspected | Classification |
| --- | --- | --- |
| rages4calm's BreathOfFire2-Disassembly | GaiaLabs-based source partition, provenance, table map, structure legend and validation report | USA SNES 65816 disassembly and byte-identical rebuild reported by author |
| Omquark's RandomStuff | README, personal notes, RNG/encounter Lua and shaman Lua | Exploratory disassembly notes and emulator scripts |
| abyssonym's Painsong | Python randomizer and fixed-table definitions | Modding code with useful format research |
| BreathOfFire2SNESRecomp | Host/build source and native coverage report | [Static recompilation with an interpreter path](../native-ports/index.md) |

None of these labels establishes a recovered original Capcom C codebase. A source partition, an emulator script and a native execution project solve different problems. Sources: [disassembly README](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/README.md), [Omquark README](https://github.com/Omquark/RandomStuff/blob/7e56cae5d5d83224a6fedf64895cb0e6cbbd4d8b/README.md), [Painsong](https://github.com/abyssonym/painsong/blob/8f36bb80076406b6e145bbd652e6d0ebfb93c21a/README), [native report](https://github.com/rages4calm/BreathOfFire2SNESRecomp/blob/f4035f30dba55866272335673f8f31c3c562329c/docs/NATIVE_CODE.md).

## [20502] Reading the disassembly's counters

The inspected disassembly reports byte accounting over all 3,145,728 input bytes and a rebuild with zero differing bytes. Its validation report gives these units:

| Counter | Meaning |
| --- | --- |
| 99 blocks, 3,002 parts | Partition of the input, rather than a count of game features |
| 1,343 Code parts, 257,833 bytes | Bytes emitted as classified code parts |
| 1,659 Binary parts, 2,886,015 bytes | Bytes retained as binary parts |
| 1,800 asset bytes and 80 header bytes | Additional byte-accounting categories |
| 112,481 instruction lines with location tags | Location tracking inside the source partition |
| 20 structure definitions; 17 applied table types | Selected structured data, rather than every game format |

The parts, assets and header sum to the image size. Keeping opaque bytes permits an exact rebuild without knowing every field. Location tags do not establish semantic names, exhaustive runtime coverage or a high-level decompilation. [Upstream validation report](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/VALIDATION.md), [structure legend](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/STRUCTS.md).

These are reviewed upstream results. No source extraction or ROM rebuild was performed for this knowledge base.

## [20503] Credit and licensing

The disassembly's provenance credits **Azarem's GaiaLabs core**, **StarryKnights' GameFAQs data-diving thread**, **Ben Siron's handbook**, **abyssonym's Painsong**, **asilverthorn's patcher** and other editor authors. The catalogue combines earlier work with rages4calm's reported byte/code checks. This guide credits those relationships rather than presenting the tables as new discoveries.

The original GameFAQs thread and handbook were inaccessible in this review. Their contributions are known through the disassembly's own provenance, not independent review of those pages. The repository's GPL terms and Gaia notice do not license Capcom's game data. [Provenance](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/PROVENANCE.md), [NOTICE](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/NOTICE.md).

## [20504] What its validation does not prove

The inspected validation document reports a Mesen2 2.1.1 smoke path through title, New Game, opening dialogue and a rendered house/NPC scene, reaching frame 12000. It expressly limits this evidence: broad gameplay and complete semantic recovery are not proved. Other upstream reports may cover additional scenarios; this paragraph describes that specific document. [Validation, Deliberately not proved](https://github.com/rages4calm/BreathOfFire2-Disassembly/blob/4fec3a951f750c27b3535f8244c1b8fc6c2f9dfe/bof2-baserom/docs/VALIDATION.md).

Regional ROMs, GBA, every script opcode, all actor meanings and a full game playthrough remain separate work. See [maps](../maps/index.md), [format caveats](../file-formats/index.md#20703) and [research gaps](../research/index.md#22503).

[Return to master index](../master-index.md)
