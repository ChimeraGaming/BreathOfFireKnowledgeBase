# Research log

Research is in progress for all five games. III remains the priority.

Consecutive full passes without a useful addition: **0 of 5**.

A pass counts as finding nothing new only after checking all five guides, trying fresh search angles and following reasonable alternatives to inaccessible sources. An access block is an unresolved lead. Any useful sourced addition or correction resets the count. Five consecutive full passes with no useful addition are required before ending the continuation.

## Pass 1 - 2026-12-30 UTC

Useful additions found for every game. Started from commit `1fed48d`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- |
| I | [SNES maps, engine tasks and combat; USA GBA map readers](games/bof1/docs/research/pass-2026-12-30.md). Nine additional finding records. | Complete collision/event meanings, GBA callback identities and every-area behavior |
| II | [Portraits, message commands, combat and European GBA layouts](games/bof2/docs/research/pass-2026-12-30.md). Ten additional finding records. | Regional mappings, complete event semantics and original-game comparisons |
| III | [Map movement/camera](games/bof3/docs/maps/runtime.md), [script operands](games/bof3/docs/scripting/opcodes.md), [village jobs/names](games/bof3/docs/fairy-village/jobs-and-names.md), [release evidence](games/bof3/docs/releases/evidence.md). Twenty-three additional finding records. | Callback meanings, moving-prop collision, regional behavior, original name encodings and remaining dates |
| IV | [Maps/editor](games/bof4/docs/maps/index.md), [save origins](games/bof4/docs/save-data/origins.md), [field scripts](games/bof4/docs/scripting/index.md) and [enemy decisions](games/bof4/docs/combat/decisions.md). Ten additional finding records. | Older save-origin discrepancy, complete formulas and retail revision comparisons |
| V: Dragon Quarter | [D-Ratio/SOL](games/bof5/docs/combat/ranking-and-sol.md), colony flags, conditional exits, navigation and model drawing. Nine additional finding records. | Exact scoring, colony formulas, SOL serialization and full model-file layouts |

Search angles included collision/camera, script cursors and operands, map editing, save origins, battle fields, GBA portraits and layouts, D-Ratio/SOL, colony entrances, nickname writers and regional release history. Sources included original project documentation, pinned implementations, technical wikis, original guide authors, contemporary Japanese/Chinese reporting and catalogue provenance. Researchers and hosts remain credited in each guide.

Targeted source reads replaced an unsuccessful full-tree request. Inaccessible guide, catalogue and discussion pages remain recorded as leads. A source-reading result is not a retail runtime test. The candidate records preserve exact URLs and access results; this pass did not exhaust every archive or forum.

The map editor index now names III's BOF3 Tools / Studio and IV's native-port field editor. No editing-capable tool was confirmed for I, II or V among the sources checked. Their viewers and extractors remain listed in the appropriate guides.

[I](games/bof1/docs/research/index.md) | [II](games/bof2/docs/research/index.md) | [III](games/bof3/docs/research/index.md) | [IV](games/bof4/docs/research/index.md) | [V](games/bof5/docs/research/index.md)

## Pass 2 - 2026-12-30, 08:43 UTC

Useful additions found for every game. Started from commit `ea62eef`; the consecutive no-new count remains zero.

| Game | Added coverage | Further work |
| --- | --- | --- |
| I | [EXP table widths, damage overflow, drops and encounters](games/bof1/docs/combat/growth-and-drops.md), plus credited older mechanics references | Complete event operands, regional comparisons and original-game tests |
| II | [Encounter index origins](games/bof2/docs/maps/encounters.md) and [shaman coefficients/consumers](games/bof2/docs/combat/shaman-union.md) | Exact encounter weights, negative union cases, control-byte data and GBA comparisons |
| III | [Message-bank preservation](games/bof3/docs/file-formats/text.md), [compression streams](games/bof3/docs/file-formats/compression.md), [rewards/growth](games/bof3/docs/combat/rewards.md) and [master callers](games/bof3/docs/masters/index.md#1606) | Localized encodings, complete choice layouts, compression callers and retail comparisons |
| IV | [Text banks](games/bof4/docs/file-formats/text.md), [inactive inventories](games/bof4/docs/save-data/inventory.md) and [poison/regeneration](games/bof4/docs/combat/status.md) | Inventory-switch consumers, regional encodings and every status path |
| V: Dragon Quarter | [Message operands](games/bof5/docs/file-formats/text.md), [card/ECC origins](games/bof5/docs/save-data/containers.md) and [enemy record relationships](games/bof5/docs/scripting/actors.md) | Exact compression variant, game-specific save integrity and full record fields |

The II encounter bases describe different index origins: zone 1 at `0x55660 + 8*z` reaches the catalogue's first row at `0x55668`. III's Mygas payment callback and shared enrollment path have no nonzero-wallet test once the offer is reached. Growth callers also establish Agility then Intelligence for the disputed final master bytes. These resolve source questions without claiming a new regional layout or a gameplay test.

Searches covered growth/EXP consumers, spell and damage research, encounter bases, shaman symbols, text pointer origins, codec labels, compression, inventory/status, PS2 card containers and actor records. Original source families included rages4calm, Omquark, Raúl Correia, Red Herring, Brisma, plaught-armor, The Bozos and their credited predecessors, plus original guide and tool authors. The new references retain their exact pins and individual credits.

Data Crystal remained inaccessible. Some GameFAQs pages were readable initially but failed on retries. Narrow source reads recovered assembly labels that a repository search missed; a guessed tool-module path was corrected rather than treated as a missing project. These attempts remain in the game-specific candidate ledgers. No additional map editor was confirmed among this pass's sources.
