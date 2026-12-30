# [40960] Leader Steps and Random Encounters

These are plaught-armor's USA PlayStation findings and source-defined replacements at `8906ac0`. They identify FLD_MAIN overlay `0x0F`; they do not establish other localizations or the distribution used to roll a fresh budget.

## [40961] Budget and pending battle are separate

| USA location | Use in the inspected path |
| --- | --- |
| `0x801D728C` | Per-leader-step encounter check |
| `0x801172A7`, u8 | Remaining budget; `0xFF` requests a new roll |
| `0x801D7024` | Budget-roll call |
| `0x801172AC`, u16 | Bit `0x200` marks a pending random battle |
| Object `+0x4D`, bit 0 | Set: walking costs 1; clear: running costs 2 |

For a nonzero budget other than `0xFF`, the check consumes the walking/running amount. Reaching zero sets the pending bit and returns 1. An already-zero budget takes that pending-battle path without another subtraction. At `0xFF`, the inspected replacement calls the roll routine and returns without starting a battle in that check. [Random-encounter notes][battle], [`encounter_step`][encounter].

## [40962] Gates run before subtraction

The replacement returns without a battle when field flags `0x801172AA & 0x2000` disable encounters, the u8 game request at `0x80114870` is nonzero, the object's ID byte `+1` differs from the leader byte at `0x801172AF`, or the area has no encounters.

`area_has_encounters` calls `AREA_KIND` (`0x801D91F0`) with the current field map. A low-byte result of 1 uses map-table rows at `0x800FA8A8`: stride 12, row index from u8 `0x8011B724`, u16 `+4` nonzero. Other areas use `0x801D6EF0(obj)` and require a non-null table whose byte `+4` is not `0xFF`. [`encounter_step`, `area_has_encounters`][encounter], [`AREA_KIND`][game].

## [40963] Rate options interact

The port's `config.encounter_rate` scales consumed steps using a floating fractional carry. A separate loadable mod wraps the previous check and recounts steps in units of 1/256: rate 256 means the game's rate, 0 means no consumption, and 512 doubles consumption. The declared mod setting defaults to 128.

The mod's comment describes the rates as multiplying and recommends leaving the port setting at 1.0 when using it. Its implementation does not generally multiply the actual decrement: after calling the previous check, it computes a new subtraction from `before` using its own `per_step*rate`. If the previous check changed neither budget nor battle result, the wrapper returns early instead. [Port replacement][encounter], [loadable mod][mod].

For a source-derived example, assume walking is eligible, both carries start at zero, budget is 10, port rate is 2.0 and mod rate is 128. The first call lets the port write 8, then the wrapper restores 10 because its fractional subtraction is zero. On the second call the port again writes 8, then the wrapper writes 9. Those two calls consume 1, not the 2 predicted by multiplying both rates. This is an arithmetic trace of the inspected code, not a runtime test or a formula for every state.

Neither fractional accumulator is a demonstrated retail field. A modded step count cannot establish the original budget distribution.

## [40964] What this does not resolve

The source locates the roll routine but does not expose its full formula here. The initial budget range, RNG mapping, reset rules across every transition and effects of all items/skills remain unverified. Formation selection is a later stage, distinct from reaching the step budget. No expected battles-per-minute value follows from these records alone.

[Field movement](movement.md) | [Battle rewards](../combat/rewards.md) | [Maps](index.md) | [Master index](../master-index.md)

[battle]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/docs/battle.md
[encounter]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/encounter.odin
[game]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/port/src/qol/game.odin
[mod]: https://github.com/plaught-armor/bof4-recomp/blob/8906ac0181269f2f9845b8f4d2cd9e44de643fc4/mods/encounter_rate/encounter.odin
