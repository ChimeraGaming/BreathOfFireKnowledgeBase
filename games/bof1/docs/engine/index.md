# [10800] Game Engine

Selected source-defined scheduling and dispatch relationships. The original game, a community port's host code and an incomplete decompilation are different evidence.

## [10801] SNES cooperative tasks

rages4calm's [native findings](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/NATIVE_FINDINGS.md) describe the USA main-loop scan at CPU $80:80AF-$80:80D3. It checks four task slots spaced 16 bytes apart from $0040,Y, with counter $0081. An NMI flag at $0098 ends a wait; task state 4 resumes a task stack, while state 5 or above starts through an indirect target.

The notes distinguish waiting from useful work. They also describe shared return-address tails and task stack switches that require special handling by the recompiler. A simple function-call tree therefore misses some task entries and resumption paths.

Those are original-game control-flow observations made during port work. Host fast-forwarding and native-code coverage changes are port behavior. No timing comparison was rerun here.

## [10802] SNES per-map event dispatch

The same notes identify an indexed call at CPU $8A:C409 using table $8A:C410 and map ID at $0C8E. The author's correction recovers 496 entries, including IDs above $FF. A 256-entry analysis cap had missed higher IDs; that cap was a tool limitation, not the game's map limit.

A map handler may wait for a frame rather than return normally. The report describes a port hang when an out-of-range interpreted call lost its wait status. That explains a particular execution bug; it does not prove every map handler's story meaning. [Pinned report](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/NATIVE_FINDINGS.md).

## [10803] Separate state flag families

The SNES [Field Guide](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_fieldguide.c) reads chest-open flags at WRAM $7E:5400, visited-town/event flags under $7E:5480 and ability-object flags under $7E:54E0. These are separate consumers, not interchangeable boolean banks.

Its town lookup follows a count and map-word list at CPU $81:90B7. The comments relate original map-entry routine $80:D450 to flags $F0+i, while the port's optional extra destination is an added change. This guide does not transfer that extra entry into the base-game table.

The original event-flag store has a documented hook boundary at CPU $80:CE25. The optional BofDeFlagSet field changes act after that store: exact byte $5484=$92 sets object-bank $54EB bit 1; $5483 bit 5 together with exact byte $549B=$80 replaces $549B with $C1. Those extra relationships belong to the port option. They do not describe automatic retail flag propagation, and equality tests must not be changed into weaker subset tests. [Source and conditions](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_definitive.c), [original-store boundary guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank00.cfg).

## [10804] GBA USA dispatch candidates

Adeelshah001's [function-level decompilation](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_080319D0.c) represents sub_080319D0 as a dispatch through D_080FA530 indexed by object byte +0x50 shifted right once. Its [0x080483xx group](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/src/sub_0804833C.c) represents another selector at object +0x3C and an update callback at +0x64.

The latter file also bundles a 13-record scan using a local 0xE0-byte structure, but that loop's own named file is under [best](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/best/sub_080482EC.c). Its presence beside a named src function does not establish a matching retail pool limit. Pixel Navigator's separately scoped [live reader](../maps/index.md#10906) has distinct strides for different pools.

Names remain unknown in these fragments. No dialogue-opcode meaning, NPC identity or collision role is inferred from a callback alone. The fragment files can contain neighboring or duplicated functions; being under src does not independently establish a complete matching build. [Shared context](https://github.com/Adeelshah001/bof1-Decomp/blob/34333fb2dc858e72d24485332b3a09f304692bfa/include/common.h).

## [10805] Remaining engine work

The [GBA state and object consumers](gba-state.md) add a gated IWRAM byte increment, adjusted position query, callback initialization, two-stage countdown and three-word RAM setter. A duplicate helper's differing index expression remains explicit rather than combined into a verified program. The [SNES step/follower reference](../maps/movement.md) separately follows original movement contracts and optional host speed changes.

Needed evidence includes original callers for each GBA dispatch, complete task-stack formats, event operands, object lifetimes and version-specific collision handlers. The [event chapter](../scripting/index.md) identifies one bank-$90 flag operand and several native entry contracts, with full-command meanings still open.

The [text-scheduling reference](text-scheduling.md) adds guarded local delay state, selected text controls and the source-described victory-pointer handshake. Accelerated printing and its host guard remain separate from original timing.

[Maps](../maps/index.md) | [Technical addresses](../technical/index.md) | [Master index](../master-index.md)
