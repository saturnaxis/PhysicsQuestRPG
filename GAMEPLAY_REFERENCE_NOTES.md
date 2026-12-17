# PhysicsQuest gameplay reference notes

## Tier 1 · Movement and interaction

The uploaded [Zelda3 C reimplementation](https://github.com/snesrev/zelda3) archive identifies revision `45a149d8b4bb8098f53d1009f76e76e7d8b79bbf` in its ZIP comment. It provided direct access to the routines below. The [annotated RAM documentation](https://github.com/walkingeyerobot/alttp-disassembly/blob/master/Zelda_3_RAM.log) at `master` remains a secondary reference for input and game modes.

| System | Reference locus | Principle used | PhysicsQuest implementation |
|---|---|---|---|
| Movement and collisions | `src/player.c`, `Link_MovePosition`, `StartMovementCollisionChecks_X`, `StartMovementCollisionChecks_Y`; `src/tile_detect.c`, `TileDetect_Movement_X`, `TileDetect_Movement_Y` | Track movement precision separately from rendered pixels and sample collisions at more than one point per axis. | `src/gameplay.js` normalizes diagonal input, steps a compact footprint along each axis, and searches for a clear entry position. `src/index.html` supplies the current room's obstacle and NPC positions. |
| Input and interaction | `src/player.c`, `Link_APress_PerformBasic`; RAM log `$F0–$FB` | Dispatch a general action according to the current target and keep held direction input separate from actions triggered by a new press. | `src/index.html` dispatches one controller action per poll and rejects keyboard action repeats. The facing and proximity selector in `src/gameplay.js` supplies both the on-screen target and the dispatched interaction. |
| Input modes | `src/messaging.c`, `RenderText_Draw_MessageCharacters`, `RenderText_Draw_Finish`; RAM log `$10–$11`, `$B0` | Separate text progression from exploration input. | `src/gameplay.js` derives active input mode from the game's existing flags. Discovery cards, other overlays, and running experiments suspend movement while scheduled effects can finish. |
| Movable blocks and switches · Tier 2 reference | `src/dungeon.c`, `Dungeon_PushBlock_Handler`, `PushBlock_HandleCollision`, `RoomTag_CheckForPressedSwitch`, `RoomTag_SwitchTrigger_HoldDoor` | Evaluate block movement, switch occupancy, and door state independently. | Use the separation to plan reusable movable experiment objects and pressure plates. PhysicsQuest plates will evaluate scientific values, such as mass, as well as occupancy. |
| Character rendering | Existing PhysicsQuest art | Preserve familiar silhouettes while showing direction and sorting actors by their feet. | `src/art/*-directions.png` contains four directional rows based on PhysicsQuest's prior pixel sprites. |

PhysicsQuest continues to use its deployed static JavaScript and Canvas stack. The movement and targeting code is original. Foreground scenery remains part of the room art in this tier. The new depth order applies to actors.

## Verification

After running `python tools/build-pages.py`, run `node tests/gameplay-foundation.cjs` and `node audio/test-music-manager.cjs` from the repository root. The gameplay check covers facing, diagonal normalization, foot collision, corner sliding, action edges, safe entry positions for all room doors, the castle repair sequence through the guardian, and checkpoint starts. The test drives gameplay handlers with simulated keyboard and standard controller events. A hardware controller and kiosk performance were outside the checks.

## Remaining tiers

1. Interactive discovery cards and scientific challenges. Build reusable movable objects, pressure plates, and adjustable apparatus, then use them for mass, force balance, torque, friction, and momentum. Add retries, scientific feedback, and progressive hints.
2. Exploration and progression. Improve room transitions, NPC quest progression, and versioned persistence for room completion and discoveries.
3. Research tools and journal. Add functional equipment and richer objectives, reference cards, and progression tracking.
## Tier 5 · Observatory presentation

Nine Observatory and Nacre characters now have original portraits. Vega has an explaining expression, Vela smiles when the player reaches Nacre, and Mira changes expression as the dust shield repair progresses. Press E or controller A to finish revealing the current line, then press again to select. Reduced motion displays the full line and skips room slides, repair glints, and the animated reveal.

Successful lab repairs have a glint at the bench status light and a short cue. The telescope and stargate have distinct visual reveals. All cues use the existing volume and mute controls. Existing checkpoints, research notes, and experiment readings require no conversion for this update.

To add another portrait, put a square WebP in `src/art/portraits`, register the character's final name in `src/portraits.js`, and refresh the asset list and build version in `src/sw.js`. An NPC can supply a `mood` when its portrait has alternate expressions.

## Observatory repair explanations

A working apparatus records its measured result and sends the player back to the floor lead. Mira, Tamsin, Suri, and Sana ask about the evidence from their experiment. The north stairs on the first three floors and beacon acquisition after the fourth require a correct explanation. The Field Notebook and floor map show which repairs await confirmation.

The save keeps a successful repair and its confirmation separately. Repairs saved before this update count as confirmed so previous runs can continue, including runs that reached Nacre.

## Campaign follow-up

The Observatory lobby, staircase marker, and floor map use the next unconfirmed repair to guide players. The floor map also shows the side studies, current room, and beacon route. The secondary action reads an instrument when one is in range and opens the Field Notebook otherwise. The interaction prompt occupies its own HUD line, and phone portrait has a touch-control dock. The Touch setting toggles automatic visibility for kiosk use.

Castle lab saves store stable settings, fitted parts, last settled observations, and the first Guardian brake. Transient animations and open dial menus resume at a stable game state. At Nacre, filing the expedition with Vela records completion and makes the field report available in the notebook. The report uses readings stored in the current run.

The first five optional curiosities are in Alder Orchard, the Track booth, Magnetics Study, the locked-on telescope controls, and Nacre Landing. Their discoveries are recorded independently of repairs. The illustrated Observatory opening and stargate panel use three WebP frames stored alongside room artwork.
