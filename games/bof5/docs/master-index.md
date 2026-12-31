# Master Index

Dragon Quarter uses section numbers 50000-59999. Numbers stay stable as the documentation grows. Coverage gaps are listed in [research](research/index.md#52503).

<!-- chapters -->

[50620 Random state and battle entry](technical/random-state.md) separates generator state, turn-order annotations and comparison controls.

[50640 Options task and drawing](technical/options.md) separates task/window fields, input gates, drawing passes and added port pages.

[50720 Resource loads and shared buffers](file-formats/loading-state.md) connects staging storage, cache fields and an added invalidation hook.

[50940 Enemy route search and timer budget](maps/route-timing.md) separates original timing consumers from the port's calibrated replacement.

[51260 HP consumers and damage reports](combat/hp-and-damage.md) separates native-field annotations, host safeguards and historical player models.

[51280 Counter events and dragon actions](combat/d-counter-events.md) compares source annotations with separately scoped player reports.

[51040 Drawing targets and shadows](graphics/drawing-targets.md) covers image reuse, shadow masks, depth tests and battle-entry copies.

Further references: [50740 Message controls](file-formats/text.md), [50760 Module images](file-formats/modules.md), [50780 GS transfers](file-formats/gs-textures.md), [50920 Android field and battle reader](maps/tracking.md), [51020 Motion and pose blending](graphics/motion.md), [51240 AP and turn state](combat/ap-and-turns.md), [51940 Memory cards and ECC](save-data/containers.md), [51960 Inventory records and names](save-data/inventory.md), [51980 Native-port checkpoints](save-data/checkpoints.md), [51990 Save pictures](save-data/pictures.md), [52040 Enemy records and units](scripting/actors.md).
