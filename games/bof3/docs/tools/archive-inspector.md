# [32216] Archive Inspection References

This page connects the documented [EMI layout](../file-formats/emi.md) to existing projects that inspect or manipulate Breath of Fire III files. The knowledge base consolidates their research; it supplies no game-file parser or archive application.

## [32217] Existing archive work

| Resource | Inspected contribution | Boundary |
| --- | --- | --- |
| [BOF3 Tools](../resources/index.md#resource-bof3-tools) | EMI directory reader, typed payload codecs, CLI and integrated Studio | Pinned USA scope; source inspection does not establish a local retail test; custom license conflict remains recorded |
| [BOF3 Studio](../resources/index.md#resource-bof3-studio) | GUI project workflow over extracted files, changed entries and separate rebuilt output | Standalone Studio and the copy inside Tools have different revision/dependency identities |
| [PixelNavigator](../resources/index.md#resource-pixelnavigator) | Version-specific map extraction, upload/palette reconstruction and geometry export | App exports such as `B3G1` are derived representations, not original EMI formats |
| [SadNES cITy / Brisma and Locke](../resources/index.md#resource-sadnes-bof3-italian) | Translation notes describe text/graphic extraction and reinsertion | Tool source distribution and general-purpose availability were not established; no patch was downloaded or applied |

The [tool comparison](comparison.md) records actual map/editor capabilities. The [community audit](../research/community-audit.md#32535) preserves the translation's specific PSX input/readme scope rather than treating its PSP references as tested compatibility.

## [32218] Reading archive evidence

An EMI directory row provides stored size, a type-dependent load argument, cached first word, type and padding. Payload positions follow aligned preceding lengths. A CPU load address is not a file offset, and some load arguments are selectors or graphics descriptors rather than pointers. For the documented USA AREA layout, type 0 at `0x80104000` identifies a map-bundle candidate only in its archive context. [Directory and payload description](../file-formats/emi.md), [map blocks](../maps/representation.md).

The generic upstream reader checks header, signature, table and payload bounds. The wiki's USA corpus observations also describe version, row/fill bytes and end-of-file behavior. Those are separate evidence: a parser accepting an input does not prove retail identity, and a profile deviation alone does not prove corruption. [Pinned reader](https://github.com/raulcorreia7/bof3-tools/blob/70d10097540ef9e2f5a0c73d39c157a740abf496/crates/emi/src/emi.rs), [USA format research](https://github.com/raulcorreia7/bof3-wiki/blob/62ab18d2ca73e26d8ae1eb180e9e98f59124800c/src/content/docs/formats/emi.md).

## [32219] Preservation, licenses and test status

Studio's documented workflow retains original extracted inputs, stores edits in a project, rebuilds to a separate output folder and reads the rebuilt archive back for comparison. That is an inspected upstream workflow, not an export run performed here. Its specific formats and restrictions remain in the [comparison](comparison.md#32206).

The Tools tree has custom `LicenseRef-MITNC-1.0` license files despite some MIT/CC0 markers. Source availability does not supply ordinary MIT reuse permission. Translation patch conditions and PixelNavigator's GPL terms have separate scopes. No upstream implementation code, game archive, proprietary asset or audio is included with this documentation. [License comparison](comparison.md#32209), [credits](../credits/index.md).

No original archive, extractor, editor export or patch was tested during this reference audit. Version support and functionality are limited to the inspected source/documentation claims in the [resource records](../resources/index.md).
