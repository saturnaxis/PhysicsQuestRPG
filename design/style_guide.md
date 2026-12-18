# PhysicsQuest RPG — Style Guide

Baseline v0.2.29. Companion to [Design Principles](design_principles.md) and [Story Bible](story_bible.md). Existing rules below are the baseline; future-area mechanics are proposed specifications requiring a playable prototype.

## Shared gameplay grammar
Move with WASD/arrows, stick/D-pad or touch. E/A/Interact operates or confirms; C or menu Esc/B/Back cancels; N or X/X/Read or Notes reads tools and notebook; P/Y/Menu pauses. Preserve current bindings and context labels. Use newly pressed actions for dialogue, held input for movement. Modal cards suspend movement; reveal text before advancing. Target nearby facing objects with one clear prompt. Doors, props and collision must agree; test both directions and reset states. Keep required routes clear.

Apparatus: tangible labeled masses, sockets, calibrated scales, levers, dials, meters and moving components. Show physical response and measured quantities with units. One relevant discovery station per research room (desk, book or computer), not three redundant copies. Castle research requires a conceptual challenge before the repair plan unlocks after failure; use a new scenario and progressive hints. Debrief after success with visual predictions or three comparable plausible choices when suitable. Observatory studies use predict/test/compare/explain and preserve the recorded readings. Avoid imposing a new mandatory interaction on first-try Castle success. Optional tools and badges never replace required reasoning.

HUD: fixed playfield; separate pinned reading and next action; More holds supplementary prose only. Preserve readings through save/reload. Touch rails beside landscape and below portrait; never obscure doors or resize the scene when instructions change. Use current responsive auto-hide behavior on desktop. Test 390×844, 844×390, 1280×800 plus tablet and gamepad where available. Notebook tracks objectives, discoveries, tools and optional progress; use existing save schema with migrations if needed.

## Visual and audio language
Original SNES-inspired top-down pixel art: 3/4 wall depth, coherent perspective, readable silhouettes, restrained three-tone sprite shading, directional walk and carry poses, feet-based collision and depth sorting. Warm sandstone/brass for Castle, green valley, indigo/brass/teal for Observatory. Use contact shadows, localized light pools, subtle machinery motion, and clear doorway plaques. Avoid generic flat web buttons in world art. Use brass inset portrait frames, consistent illustrated character faces and expressions, Silkscreen for compact display headings and legible body text. Preserve existing assets; don't pixelate portraits globally without approved comparison. Color cues must have shape/text equivalents; reduced motion disables decorative animation without hiding state. Use restrained effects for failure, repair and discovery; no flashing hazard dependent solely on color.

Music: existing FLAC loops normalized to −18 LUFS, default 10%, 1.5 s regional crossfade; no restart for same-theme room transitions. Castle exterior/interior/challenge/overworld themes; Observatory lobby `The Brass Observatory`, floors `Current Under Glass`, studies `Notes by Lamplight`, Signal Chamber `Signal from Nacre`; Nacre Landing currently overworld. New regions get a coherent theme after their layout is stable. SFX: short mechanical, interaction and confirmation cues; no harsh incorrect-answer buzzer; visual equivalents for audio cues.

## Area mechanics and development map
### 1 — Mechanics Castle (existing)
| Encounter | Core interaction / evidence |
|---|---|
| Approach lift | Select 400/520/680 N counterweight; compare platform weight ~520 N and actual motion; equal weights balance in ideal model. Tension is not automatically counterweight weight. |
| Friction lanes | Equal launch speed; compare stopping distances and select gold-zone lane. |
| Force workshop | Select test mass for acceleration; balance horizontal pulls. |
| Transfer track | Adjust incoming cart; observe coupled motion, signed momentum. |
| Balancing bridge | Move counterweight to socket; compare torques. |
| Hydraulic gate | Choose piston and pressure; compare force and displacement. |
| Flywheel Guardian | Two signed momentum setups (+10 then −6 kg·m/s), launch timing, Phase 2 checkpoint and relaxed timing. |
| East Garden / Calibration Shed | Torque crank and cooperative weighted plate with Mira; optional. |

Great Hall west track/east force workshop; both confirmed repairs open north stairs. Lower landing west transfer/east bridge; pump passage then Guardian. Research rooms retain existing positions; don't assume every door alternates. Valley: Castle Ridge → Stonebridge → Sandstone Pass → Observatory; optional Alder Orchard centripetal acceleration, Service Gulch angular speed, shortcut from Sandstone Pass. Preserve Calibration Badges, Sprint Boots, Vector Goggles and optional Stargate II clue.

### 2 — Desert Observatory (existing)
Lobby → four floors → telescope → Signal Chamber → Nacre Landing. Floor 1 Charge Laboratory / Field Study: Mira holds plate, charge cells and probe vectors. Floor 2 Circuit Workshop / Circuit Records: resistor, breaker, 2 A target. Floor 3 Induction Lab / Coil Archive: compare gears on same coil, timing gates, 6 V target. Floor 4 Magnetic Dome / Magnetics Study: compare current directions at reference dock, align relay west. Study doors west/east/west/east. Report each repair to lab lead; tune beacon and file report with Vela. Nacre return gate remains accessible.

### 3 — Nacre Expedition (proposed)
Archive hub, orbital survey deck, transit station, spectral laboratory, planetary field site, orbital relay finale. Signature: instrument-assisted exploration and optional hidden records. Use orbit predictions, transit depth comparisons with controlled stellar radius, spectral line matching, and habitability evidence (not a binary life detector). Palette pearl stone, violet skies, teal instruments. Prototype one station before expansion. No platformer controls.

### 4 — Materials Research District (proposed)
Industrial hub, crystal workshop, transport lab, thermal station, energy distribution finale. Signature: pushable samples, routing and terrain-dependent movement; optional short top-down research cart route only if useful. Compare ordered/disordered models, conductivity and thermal response under controlled conditions. Avoid claiming ordinary crystals reproduce neutron-star crust. Palette copper, slate, amber, crystal accents.

### 5 — Quantum Research Facility (proposed)
Photon bench, atomic spectra, tunneling model, quantum matter laboratory, accelerator control finale. Signature: switch experimental conditions and compare distributions; quantum probabilities are not deterministic single-particle paths. Distinguish degeneracy pressure and superfluidity. Palette deep blue, violet and restrained luminous instrument accents.

### 6 — Pulsar Frontier (proposed)
Orbital approach, timing station, magnetic observatory, crust and core simulation labs, glitch detection and central research station. Signature: compare synchronized time series, identify instrumental artifacts, operate remote models, multi-stage evidence synthesis. Pulsar beams are observed remotely; no walking on neutron-star surface. Final encounter restores equipment, not star. Timing accessibility as Guardian. Palette dark navy, cold blue, brass/amber human-scale equipment. End with evidence, uncertainty and archive report.

## Reusable implementation and QA
Use existing HTML/CSS/JS Canvas stack. `src/index.html` shell and saves; `gameplay.js`, `scenery.js`, `portraits.js` shared interaction/art; `science-labs.js`, `valley-investigations.js`, `observatory.js`, `study-labs.js`, `field-events.js` experiments; `exploration.js` optional progression; `pwa-layout.css` responsive UI; `src/audio/music-manager.js` audio. Prefer configurable experiment definitions over duplicate implementations. Test calculations, state transitions, collision overlays, first-try and failed-trial paths, repeat visits, save migration, touch and reduced motion. Build docs from src, not the reverse. See design principles for commands and release gates.

## Development documentation
This file lives in `design/` alongside `design_principles.md`, `style_guide.md`, `story_bible.md`, and `development_narrative.md`. At each area milestone, record the rationale and lessons learned in the development narrative; keep this document focused on its governing role.

## Nacre foundation — 0.3.00

Use a reduced-scale traversable map and detailed local scenes. Three-person party: protagonist plus two companions; followers are nonblocking and follow the leader’s route. Initial Mira/Vega formation is implemented on the map only. Recruitment, switching, local followers and scientific encounters remain planned.


## Pearlhaven — 0.3.01

Pearlhaven uses a local-scale settlement with marked archive, workshop and guest lodge fronts, contextual interactions and a south return path. The fixed party follows in local exploration; companions are not duplicated as stationary NPCs. Buildings are not yet enterable.

## Checkpoint and playtest conventions

Use the existing dialogue and pause menu styling for three manual slots, autosave recovery and JSON transfer. Display character, location and timestamp; confirm overwrite and loading. Save during exploration, not active trials; restore position only when walkable, otherwise use the normal room entry. Development title and pause menus expose a clearly labelled scenario selector with room destinations and prerequisite, completion and preserve-flags presets. These are test fixtures, not canonical events. Future areas must extend the preset logic and tests as their prerequisites grow.
