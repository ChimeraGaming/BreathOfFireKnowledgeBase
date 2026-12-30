# [30600] Technical Specifications

Technical documentation starts with a version and a source. Existing community repositories already expose source reconstructions, format descriptions, inspection tools, and native runtimes. This index points to those materials while the knowledge base establishes reproducible findings.

Read the [PlayStation platform and executable reference](platforms.md) for address conventions, the USA executable mapping, ABI differences and inspected build requirements. The [engine chapter](../engine/index.md) follows resident code, overlays, archive loading and area entry through pinned source.

The [PlayStation/PSP comparison](psp.md) collects existing regional archive, presentation and battle-code research, with separate limits for each reported measurement.

## [30601] Research index

| Area | Start with | Evidence still required here |
| --- | --- | --- |
| Code reconstruction | [Decompilation](../decompilation/index.md) | Independent matching build and exact input manifest |
| Host runtimes | [Native ports and recompilations](../native-ports/index.md) | Build/runtime comparison using declared input versions |
| File and archive inspection | [Development tools](../tools/index.md) | Minimal local samples and round-trip/bounds tests |
| Map data and rendering | [Maps](../maps/index.md) | Original representation, collision, layers, and event relationships |
| Village logic and save state | [Fairy Village](../fairy-village/index.md) | Function-level formulas and runtime observations |
| Extensibility limits | [Limitations](../limitations/index.md) | Versioned experiments and demonstrated outcomes |

## [30602] Architecture vocabulary

**Disassembly** represents machine instructions as assembly. **Decompilation** reconstructs a higher-level representation. **Binary matching** compares built output with a declared original target. **Static recompilation** translates code ahead of execution; **dynamic recompilation** translates at runtime. A **native port** runs adapted or translated game code on a host platform. An **engine reimplementation** recreates behavior through a new implementation. **Emulation** reproduces a target machine's behavior. These approaches may overlap inside a project; inspect its actual pipeline.

The US PlayStation decompilation targets original MIPS code; supported host architectures vary by port. Platform specifications provide hardware context but do not establish game-specific structures. See the source and architecture links in the [technical audit](../research/technical-audit.md).

## [30603] Format documentation rules

Record file offsets, memory addresses, disc sectors, and nested-buffer offsets as different quantities. Every structure needs version scope, field types, endianness, alignment, pointer interpretation, and evidence where known. Undocumented fields stay undocumented. A parser's field label is an upstream interpretation until independently checked.

Do not assume map architecture from RPG Maker or Pokemon tools. Do not transfer addresses between PlayStation and PSP. Do not turn a fixed array in one source file into a universal hardware limit. Related research belongs in [maps](../maps/index.md), [village state](../fairy-village/index.md), and [limitations](../limitations/index.md).
