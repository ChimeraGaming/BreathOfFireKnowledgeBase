# [51260] HP Consumers and Damage Reports

The Bozos' USA `SLUS-20499 v1.00` source at `d8a149bb453eb7bd3b7c8e0590f91b465344c813` identifies live HP consumers and selected action observations. Historical damage reports retain their unspecified-revision scope. No executable, save or upstream runtime was used.

## [51261] HP and AP use different read widths

The helper reads current HP as `u32` at `Save_work + member * 0x118 + 0x18`, and maximum HP as `u32` at `+0x64`. Its comments associate those widths with original `Pl_hp_calc`. AP at `+0x1C` and its maximum at `+0x6A` are read as `u16`. These are live EE coordinates, not [raw-save offsets](../save-data/index.md#51903). [Comments and `apply`][cheats].

The HP option scans four records, including Bosch. It leaves a zero-maximum record alone, and copies maximum to current HP only when current is smaller. It does not reduce an over-maximum value. This is host refill policy, not the complete native HP calculation or a retail invulnerability flag.

## [51262] An HP write is not the complete death path

The enemy pool starts at EE `0x007CF9C0`, with twenty `0x118`-byte status records. The one-hit option lowers HP above one to one only when maximum HP is nonzero, leaving original hit/death processing to finish. Its comments explain why merely writing zero outside a hit is insufficient in the described cases. Twenty readable records do not prove twenty active enemies. [Enemy comments and `apply`][cheats], [separate battle-unit pools](../scripting/actors.md#52041).

A further host safeguard counts frames for an enemy that stays at one. Counting requires game mode 3, battle phase 7 and the acting record pointer inside the party-record range. It writes zero when the count exceeds 1800. These are **party-action frames**, not a native death timer or universal 30-second boss rule. Leaving one HP resets the count; another phase pauses it. The fallback does not recover a retail damage, resistance or self-destruct formula.

## [51263] The D-Counter hook changes an increment

At EE instruction site `0x0015E88C`, identified as `Dragon_counter_addition +0x3C`, the port replaces the shown addition into register `v0`. `dCounterDelta` returns the delta normally; with freeze enabled it takes the smaller of delta and zero. Negative changes still pass. [Instruction dispatch][port], [`dCounterDelta`][cheats].

That hook differs from the explicit set-counter request, which writes a word to `0x007657AC` in `apply`. Neither supplies all original callers, D-Dash rates, D-Ratio scoring or SOL transfer rules. Keep [hundredths-percent units](index.md#51201), editor presentation and [raw-save origins](../save-data/index.md) separate.

## [51264] Damage reports contain a later correction

Meeplelard's RPGDL compilation credits Elfboy's revised model: multiply Attack by skill power, subtract Defence, then apply resistance. Its critical discussion changes from an early guess to roughly one-third extra attack before defence. The earlier blanket 1.5-times-damage claim remains visible. These are conflicting player analyses, not an instruction-verified formula. [Credited damage sections][reports].

Its level-40/90-AP duelling assumptions are not retail caps. Shatter's reported close-range multiplier is an exception. [Scope and later notes][reports].

## [51265] Action observations have narrow conditions

The Bozos' December 5 notes identify Heal Kit as inventory kind 0, ID 11 and report +50 HP to its default self target, including Nina and Lin in the selected replay. This does not prove arbitrary item, target or full-HP behavior. [Spells and items][notes], [inventory reader](../save-data/inventory.md).

They describe G-Flare as a floor-placed Magic Circle that cannot occupy a combatant's location. The bot's delayed presses, placement offsets and once-per-turn casting/healing policy are comparison controls, not native cooldowns or range formulas. Its report matches selected HP changes against PCSX2 while retaining later action-loop and position differences. Replay totals do not supply an original damage function or rounding rule.

## [51266] Remaining work and credits

The Bozos supply the native-field observations, replay account and host safeguards. RPGDL hosts the compilation; Meeplelard, Elfboy, OK and Monkey retain their stated roles. Native damage, criticals, HP clamps, death scheduling, drops, colony arithmetic and regional differences remain open. The linked TsukaC formula route could not be recovered; snippets do not substitute for its body.

[Combat](index.md) | [AP and turn state](ap-and-turns.md) | [Enemy identity](../scripting/actors.md) | [Ranking and SOL](ranking-and-sol.md) | [Research](../research/index.md) | [Master index](../master-index.md)

[cheats]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_cheats.cpp
[port]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/runtime/bofdq_port.cpp
[notes]: https://github.com/TheBozos/Breath_Of_Fire_Dragon_Quarter_Recomp/blob/d8a149bb453eb7bd3b7c8e0590f91b465344c813/docs/RECOMP_NOTES.md#spells-and-items-2026-12-05
[reports]: https://www.rpgdl.com/forums/index.php?topic=228.0
