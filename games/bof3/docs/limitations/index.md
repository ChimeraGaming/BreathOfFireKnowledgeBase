# [2600] Known Limitations

A limitation needs an owner: hardware, original executable, format, current tool, documentation, or native runtime. Missing evidence is not proof of impossibility.

## [2601] Evidence classes

| Class | Meaning | Evidence required |
| --- | --- | --- |
| Original hardware | A machine resource or behavior constrains the original game | Authoritative hardware reference plus game-specific relevance |
| Original executable | Code imposes a count, allocation, or behavior | Exact release and source/disassembly locator |
| File format | The representation constrains values or layout | Encoding, field width, pointers and tested boundaries |
| Existing tool | One implementation lacks or restricts an operation | Version/commit and reproducible operation |
| Documentation | The available description omits information | Explicit gap and research plan |
| Native runtime | A host implementation imposes a limit | Project/version-specific code and test |
| Unverified assumption | A plausible claim lacks sufficient evidence | Kept separate from established limits |
| Already overcome | An old restriction no longer applies in a demonstrated context | New source and reproduction, with scope |

## [2602] Current knowledge-base limitations

The audits inspected sources and documentation. They did not run original game files, independently rebuild matching output, test port gameplay, validate game save edits, or compare map rendering with an original scene. Upstream capabilities and progress are attributed source observations.

Release/revision coverage is incomplete. Some sites block automated access. A successful HTTP response proves availability only. The [research queue](../research/index.md#2503) records the missing work, and resource records preserve limitations per project.

## [2603] Expansion questions

Adding table rows, items, enemies, characters, maps, events, animations, and mechanics may involve multiple code/data constraints. Do not infer universal counts or impossibility from a fixed array or an editor UI. Record proposed solutions separately from tested ones, with input version, relevant structures, boundary checks, output validation, and observed runtime behavior.

The accessible custom-dungeon Reddit discussion is a useful research lead. Its demonstration does not prove unlimited map or event expansion. See the [community audit](../research/community-audit.md) and [maps](../maps/index.md).
