# [10940] SNES Movement and Followers

USA SNES movement contracts described in rages4calm's source at `492eeecab2f93acaf41d04cde1f533c31d5c522a`. Original step behavior, guarded instructions and optional native-port changes are separate evidence. No walking or collision case was run.

Contents: [tile steps](#10941), [debug-speed checks](#10942), [followers](#10943), [optional running](#10944), [follower adjustment](#10945), [limits](#10946).

## [10941] A step has a target and a velocity

rages4calm identifies CPU `$87:9F4B` as the step-start routine. Its description places the next-tile displacement table at `$81:FB2B` and velocity table at `$81:FB3B`: an ordinary step targets the next 16-pixel tile and moves at one pixel per frame. The mover at `$87:A04B` clamps at the target. These are the author's original-code observations, not newly measured distances or timings. [Movement explanation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_run.c#L1).

The D-pad caller at `$87:9E1B` is separately guarded as `JSR $9F4B` by bytes `20 4B 9F`. Sharing a step routine does not mean that D-pad movement and scripted movement have identical callers or timing. The selected source identifies D-pad directions through `$0CAB & $0F`. [Original call guard](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank07.cfg#L454), [caller annotation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_run.c#L3).

## [10942] The original debug-speed checks have different widths

The source identifies an existing double-speed path at `$87:9FF4`. Its original debug condition is `WRAM $7E:FFFA & $82 == $82`, described as applying to the hero. The configuration provides these narrower instruction guards:

| Site | Guarded operations |
| --- | --- |
| `$87:9FE4` | Long load from `$7E:FFFA`; sixteen-bit `AND #$0082`, `CMP #$0082` |
| `$87:B009` | Long load from the same address; eight-bit `AND #$82`, `CMP #$82` |

The different immediate widths are explicit in the guarded bytes. They do not themselves establish the surrounding object-selection conditions or every branch through the mover. [Both guards and declared targets](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/recomp/bank07.cfg#L454), [original-path explanation](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_run.c#L1).

## [10943] Followers use the leader's previous step start

The same source identifies follower step start `$87:AFD0`. It reports that followers copy the leader's speed, with leader byte `$1081` bit 7 or the debug condition selecting the doubled path at `$87:B018`. A follower aims at where the leader began its last step, held at `$107C/$107E`, rather than continuously chasing the leader's current display position. [Follower contract](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_run.c#L9).

That distinction matters when comparing movement changes. The author reports that doubling only the hero lets followers lag and take direct paths toward stale positions, including paths through walls. The report describes a modification failure; it does not establish that ordinary retail followers ignore collision everywhere.

## [10944] Hold-B running is an optional host rule

`BofRunPadStep` records a D-pad step. `BofRunSpeed` consumes and clears that marker, then requires the hold-B option, the marked caller, object byte `D+$83 == 0` and held B in `$0CAB` bit $80 before redirecting to `$9FF4`. The source also contains a host test override for held B. These conditions belong to the native feature, not to the original SNES controller rules. [Selected functions](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_run.c#L65).

The one-use caller marker explains how the option avoids deliberately accelerating event-started steps. It does not prove that every script, special movement form or collision case was tested. The description's comparison with GBA running is not evidence that either release shares the other's addresses or code.

## [10945] The follower adjustment tests velocity components

`BofRunFollower` reads two little-endian u16 words at `$1024` and `$1029`, described as the leader's 8.8 fixed-point velocities. The low eight bits are fractional; the stored patterns `$0200` and `$FE00` represent +2 and -2. With the option enabled, either component matching either pattern redirects the original `$B009` site to `$B018`. [Follower hook](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_run.c#L87).

This is an exact component test, not a vector-length calculation or proof of diagonal movement support. The source says `$B009` is reached when the leader's ordinary speed bits are clear, so the hook relies on that original entry context. The author's associated talk/open delay correction remains a reported benefit of keeping the chain together, not a newly reproduced timing result. [Entry context and report](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/src/bof_run.c#L9).

## [10946] Remaining movement questions

Complete collision responses, blocked-step handling, special forms, follower queue storage, event movement operands and regional/GBA counterparts remain open. The [map attribute readers](index.md#10902) and [sprite ownership](../assets/index.md#11001) cover different stages; displayed motion alone cannot identify a collision flag or a serialized map edit.

The existing native option and its PolyForm-licensed source are documented here without copying its implementation. No original image, movement asset or runtime was retrieved or executed.

[Map index](index.md) | [Engine](../engine/index.md) | [USA GBA consumers](../engine/gba-state.md) | [Native ports](../ports/index.md) | [Research evidence](../research/index.md) | [Master index](../master-index.md)
