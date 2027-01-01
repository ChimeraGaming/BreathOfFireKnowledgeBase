# [12200] Development Tools

These are existing projects. Their source or descriptions were reviewed; their executables and game outputs were not tested here.

[ROM editor](#12201) | [Randomizers](#12202) | [Save editor](#12203)

## [12201] Tony Hedstrom's ROM editor

[The Code Hut](https://codehut.gshi.org/NES-SNESdownload.html) offers SNES editor 2.6 and the older SNES/GBA 1.1a separately. Version 2.6 adds the three soldiers' statistics; 2.5 added enemy weaknesses and behavior. The [author's changelog](https://codehut.gshi.org/index.html) dates 2.6 to 27 September 2026. Do not assign the newer SNES version to GBA. Source availability and redistribution permission remain unchecked.

## [12202] Randomizer comparison

| Project | Inspected input/output behavior | Technical use and limits |
| --- | --- | --- |
| [Pelador's Breath-of-Fire-Rando](https://github.com/pelador/Breath-of-Fire-Rando/blob/4379ba8dc623461ed0b6114c822d313988a1aba9/README.md) | American bare SNES image; reads original and writes a separate `BoFR_<seed>_<flags>.smc` | C# Windows Forms; project targets .NET Framework 4.8. Contains item/chest readers and a table-offset list. No local build or completion test |
| [vinheim3's browser randomizer](https://github.com/vinheim3/randomizers/blob/4871072c754783ed3a14d824408b9d626bf12005/bof.html) | Bare SNES USA CRC32 check; copies the input byte array and downloads a new image | JavaScript, Vue 2.6.12 and seedrandom; v0.0.0 chest shuffle. Its room-record reader is useful [format evidence](../file-formats/index.md) |
| [SNES recompilation's integrated randomizer](https://github.com/rages4calm/BreathOfFireSNESRecomp/blob/492eeecab2f93acaf41d04cde1f533c31d5c522a/docs/RANDOMIZER.md) | Runtime modification path using the user's original image | Documents chest/hidden-item shuffling, protected progression items, optional dragon fishing and separate saves by seed. Claimed completion safety was not reproduced |

The first two are separate implementations. No license was found in their inspected repository roots. The integrated randomizer follows the port's PolyForm Noncommercial license. Source availability is not permission to copy code.

## [12203] Save editors

[Lucasifium's Universal Save Editor](https://github.com/Lucasifium/universal-save-editor/blob/adba73b20203911d325c744ca78f91a74d6ffca8/Cargo.toml) declares GPL-3.0-or-later and contains separate SNES/GBA table definitions and screens. Its inspected package version is 1.1.1. See [save data](../save-data/index.md) for exact field and checksum interpretations; supported regions and retail-save compatibility remain untested.

[Fuindin's state editor](https://github.com/Fuindin/BreathOfFireSaveEditor/blob/e879df2e260346c30a17a7ec3c1cf4c733217f84/README.md) targets Windows/.NET 10 and advertises Snes9x 1.63 input. It edits supported statistics and quantities while reporting level, equipment and magic. Its [state and party-record reference](../save-data/states.md) explains reader limits, persistent copies and an HP/AP labeling disagreement. No build or edit was tested.

The_Fake_God's older Windows 9x [state-editor listing](https://www.zophar.net/utilities/snescheat/breath-of-fire-i.html) offers distinct Snes9x and ZSNES packages. Those historical formats and source availability remain unchecked; it is a separate project, not an earlier release of Fuindin's tool.

## [12204] Map viewing and editing scope

[Pixel Navigator](https://github.com/ChimeraGaming/PixelNavigator/blob/183ef1b58cb14e33775f539ab59e9f3109f71ae1/Scripts/Extract-Bof1-Gba.py) by ChimeraGaming has USA ABFE revision 0 map extraction and live scene readers. Its map catalog and [DrWarp destination picker](../maps/warp-and-unused-places.md#10913) document viewing and experimental warp controls. They do not establish terrain painting, collision editing or validated map export.

The inspected SNES port also has a Field Guide/automap. Tony Hedstrom's listed tools edit supported game values, but the checked listings did not establish a visual map editor. No Porymap-style I map editor was confirmed among these sources. That is a review boundary, not a claim that none exists.

[Map formats and readers](../maps/index.md) | [Resource directory](../resources/index.md) | [Modding](../modding/index.md) | [Master index](../master-index.md)
