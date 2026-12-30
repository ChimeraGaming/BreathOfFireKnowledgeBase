# [40600] Technical Specifications

US PlayStation source research is the main technical basis for this first survey. Original PC, GOG and Steam executables have not been compared. The details below belong to the named source and version.

Contents: [address conventions](#40601), [disc lookup](#40602), [overlays](#40603), [graphics](#40604), [remaining work](#40605).

## [40601] Versions and coordinate systems

| Value | Meaning and scope |
| --- | --- |
| SLUS-01324 | North American PS1 serial used by the inspected recompilations |
| SLUS_013.24 | Executable filename used by their US-version research |
| File +0x7AC10 | Byte offset in that executable, not a disc LBA |
| RAM 0x80172C10 | Runtime address of the corresponding file table |
| LBA | Logical block address: a disc-sector index, not a RAM pointer |
| Overlay slot | A RAM region occupied by different code at different times |

The two file-table locations are listed by both [Red Herring](https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Meta/File%20System.md) and [plaught-armor](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md). No game image or RAM trace was examined here. A serial alone does not resolve every executable revision.

Red Herring's [collection conventions](https://github.com/glitch-in-the-herring/bof4-notes/blob/f66873128e54f778d429f16bf950e93d4c0e6964/Breath%20of%20Fire%20IV.md) describe how hexadecimal values are written in those notes. That display convention must not be confused with byte order in a file. The EMI and save readers discussed here use little-endian multibyte fields.

## [40602] File loading and containers

The documented US executable stores one u32 starting LBA per file. Code asks for a file index rather than a path string. plaught-armor's generated mapping covers 1009 indices and groups files under BATTLE, BMAGIC, BWORLD, PLAYER, SCENARIO, SYSTEM and WORLD. That count describes the upstream mapping, not an independently measured completeness percentage. [Source: disc files](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md).

EMI files can carry code, textures and other data together. A filename is therefore insufficient to classify an entire file as a map, texture or script. See [container layout](../file-formats/index.md#40702), [map naming](../file-formats/index.md#40704) and finding BOFIV-001.

## [40603] Overlays and function identity

An overlay is code loaded into a reused RAM region when a particular mode or map needs it. A bare address can identify different routines at different times. The Odin port uses a global ID in the overlay's first word, together with a short function signature, to distinguish residents. [Source: overlay research](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/overlays.md).

| US PS1 RAM slot | Documented occupants |
| --- | --- |
| 0x8018D800 | Game-mode dispatcher; alternative developer test mode |
| 0x801AA000 | Camp, shop, save, master and other menus |
| 0x801CC800 | Field engine and battle control overlays |
| 0x801E6800 | Spell/skill effects and other temporary screens |
| 0x801EE800 | Enemy/boss and party code |
| 0x801F0800 | Map-specific scripts and event code |
| 0x801F8800 | Scenario code |

These are selected slot roles from plaught-armor's notes, not a complete memory map. A useful function citation includes the game version, container, overlay identity and RAM address. Counts of discovered functions or unique overlays measure a research inventory; they do not show that every behavior has a correct name or matching C/Odin equivalent.

## [40604] Rendering research

The inspected [graphics notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/graphics.md) describe PlayStation packet drawing through a double-buffered ordering table with 1024 buckets, rather than a hardware depth buffer. Field rendering combines 3D map geometry with sprite data. Packet allocation and ordering affect visibility and draw order.

Keep original behavior separate from the ports' rendering changes. High resolution, interpolation, widescreen, altered packet budgets and a free camera can be optional port features. A port's larger working buffer does not establish that the original file format had that size.

For texture storage, the [disc-file notes](https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/disc-files.md) identify tiled halfword data and contextual palette selection. See [texture fields](../file-formats/index.md#40703) and [field geometry/drawing](../graphics/index.md). No protected image or palette collection is bundled.

## [40605] Open technical questions

[Camp menu records](camp-menu.md) distinguish window cursors, selected commands, state-byte resets and front/back display changes in the existing hand-ported tick.

Executable hashes and exact revision identity remain unknown. Other gaps include a verified original-PC archive inventory, regional pointer differences, full RAM/save correspondence, remaining collision/object-contact fields, event dispatch and game-side checksum call sites.

The [field-step reference](../maps/movement.md) documents USA passability and layered diagonal checks. [Encounter consumers](../maps/encounters.md) and [Android map readers](../maps/tracking.md) retain their distinct source and platform boundaries.

The [existing tool directory](../tools/index.md) is the next place to look for established implementations. The [research ledger](../research/index.md) distinguishes these documentary checks from tests performed by original researchers.

[Return to the master index](../master-index.md)
