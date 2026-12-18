# PhysicsQuest RPG: Development Narrative

*A living faculty-facing case study in designing an educational adventure game*

**Historical baseline:** v0.2.29 · Mechanics Castle and Desert Observatory  
**Audience:** Faculty, educational game designers, and student developers  
**Status:** Retrospective for Areas 1–2; prospective outline for Areas 3–6

## 1. Motivation: science as something the player does

PhysicsQuest RPG is an original top-down science adventure intended for outreach audiences ages eight and older. Its central challenge is to make scientific reasoning necessary to meaningful action without turning the adventure into a worksheet with decorative graphics. A broken lift, an unbalanced lever, or an unresponsive observatory gives the player a reason to investigate. The scientific model is the means of making progress rather than a question imposed after unrelated gameplay.

The design seeks to accommodate visitors who have little formal physics preparation while leaving room for quantitative reasoning. A successful interaction should connect a prediction, a visible result, and an explanation. This is an educational design intention, not a measured claim of learning effectiveness. The development history documents software and usability changes; it does not establish a controlled comparison with classroom instruction.

Three companion documents govern the project: `design_principles.md` determines what belongs in the game, `style_guide.md` specifies implementation conventions, and `story_bible.md` establishes narrative continuity. This narrative explains the reasoning behind those rules and preserves lessons for educators adapting the approach to another discipline. The root `CHANGELOG.md` remains the chronological release record.

## 2. Inspiration, adaptation and homage

The project draws on the strengths of several classic games without reproducing their worlds. The important distinction is between a reusable design principle and a recognizable proprietary asset.

| Reference | Adaptation in PhysicsQuest | Status at v0.2.29 |
|---|---|---|
| The Legend of Zelda: A Link to the Past (SNES) | Connected rooms, contextual interaction, environmental mechanisms, compact controls, progression gates and spatial discovery | Implemented in original JavaScript/Canvas systems; documented technical reference |
| Final Fantasy III (North American SNES title for Final Fantasy VI) | Regional musical identity, expressive portraits, staged dialogue, a richly decorated 16-bit world and a multi-phase climactic encounter | Presentation and encounter design implemented; broader recurring-cast structure planned |
| Donkey Kong Country | Readable hazard rhythms, optional routes and short vehicle sequences | Future design reference; not evidence that mine carts or platforming were added to this RPG |
| Scientific investigation and laboratory practice | Prediction, observation, model-based feedback, recorded readings, explanation and independent checks | Implemented in different forms in both areas |

The Zelda3 C reimplementation was used as a technical reference, not a runtime dependency. `GAMEPLAY_REFERENCE_NOTES.md` identifies revision `45a149d8b4bb8098f53d1009f76e76e7d8b79bbf`, including movement routines in `src/player.c`, collision sampling in `src/tile_detect.c`, dialogue in `src/messaging.c`, and block/switch concepts in `src/dungeon.c`. PhysicsQuest independently implements movement normalization, foot-based collisions, contextual targeting and input-state separation. The block/switch reference also informs future reusable apparatus design; it is not proof that every planned generic block system exists.

The homage to Final Fantasy is primarily in atmosphere and storytelling: distinct regional themes, original expressive characters, framed dialogue, and the escalation of a scientific encounter into a memorable finale. The future recurring cast will provide familiarity across regions without copying names, characters or storylines from the reference games. Donkey Kong Country is a prospective reference for the Materials District, where a research transport sequence could have a natural purpose. Its relevance to a top-down game must be tested rather than assumed from its success as a platformer.

**Transferable lesson:** Choose references by the problem they solve. A game can borrow the clarity of a contextual interaction or the pacing of a reveal without importing the original game's genre, code, art, music or entire feature set.

## 3. Area 1 — Mechanics Castle: from working experiments to a scientific adventure

### 3.1 Establish a playable foundation (0.1.00–0.1.07)

The first playable release already included avatar selection, physics rooms and the Flywheel Guardian. The immediate work was to connect rooms and progression gates (0.1.01), improve the lift and Mira's dialogue (0.1.02), establish original outdoor artwork and routes (0.1.03–04), and add research annexes, plans and discoveries (0.1.06). Research diagrams and the Guardian sequence were expanded in 0.1.07.

This ordering is useful for a faculty developer: establish a complete, if modest, playable path before investing in a large library of lessons or finished illustrations. A room, an apparatus, a result and an exit provide a vertical slice that can expose interaction and teaching problems early.

### 3.2 Put physics into the apparatus (0.1.08–0.1.25)

The Castle uses familiar mechanics to make invisible relationships observable. The lift connects weights and motion; friction and force experiments expose the consequences of different settings; the lever makes distance from a pivot meaningful; hydraulics and momentum provide additional ways to manipulate a system. The Guardian turns momentum into a climactic application. The player has a reason to repair each mechanism, and the result changes the world or opens a route.

Motion cues for ramps, carts and levers improved in 0.1.08. Apparatus visuals and contextual interaction were revised in 0.1.14–16, and equipment readings and observations entered the notebook in 0.1.20. Depth sorting and numerical feedback improved in 0.1.23. The two-pass Guardian and optional valley work expanded in 0.1.25.

The technical foundation mattered just as much as the equations. Gamepad support (0.1.09), checkpoint starts (0.1.10), soundtrack and pause controls (0.1.11), movement and collision (0.1.12), and separation of held directions from dialogue choices (0.1.18) made the experiments usable. Student NPCs had to be moved to preserve access to walking routes and launch plates (0.1.21, 0.1.24). These are examples of environmental art and educational interaction competing for the same space.

### 3.3 Revise the instructional loop after the Observatory milestone (0.2.08–0.2.19)

The earlier research-first structure risked making every room feel like the same prescribed sequence. Releases 0.2.08–09 introduced trial-first experiments: after speaking to the operator, the player can make one attempt. Failure requires research before further trials; success can proceed directly to the operator. Release 0.2.18 refined the conditional research gate, and 0.2.19 required explanations of the eight Castle repairs.

This is a compromise between unguided exploration and mandatory instruction. Players who already understand the concept are not required to repeat introductory material, while an unsuccessful trial creates a reason to seek help. A correct action alone does not demonstrate understanding, so the explanation remains required. Visual predictions, instrument overlays and interaction cues (0.2.10) support reasoning through observations rather than relying solely on text.

The trial-first design has a limitation: a failed attempt can make the remaining answer obvious. The lift initially offered too few alternatives. A player could choose the other weight by elimination. The 0.2.28 revision added a 520 N balance case, revised the research scenario and debrief, corrected the force diagram, and kept the actual trial reading visible independently of the next action. In the ideal rope model the two tension forces have equal magnitude, but tension is not automatically equal to the counterweight's weight during acceleration. The revised diagram needs to communicate this distinction, not merely the correct setting.

**Transferable lesson:** Design the wrong answers and feedback as carefully as the right answer. A research task should teach a relationship that transfers to a new case. Preserve measured evidence long enough for the learner to use it. Do not infer understanding from a successful guess.

### 3.4 Make the climax an application, not a quiz (0.1.25, 0.2.21)

The Flywheel Guardian applies signed momentum through carts and launchers. Its later two-phase design adds launch timing, a checkpoint after the first brake, a different cart and launcher for the second pass, and an explanation of why the configuration changes. Relaxed timing provides an alternative for players who struggle with the action window. This is an RPG-style boss encounter in which scientific reasoning, rather than damage dealing, determines the solution.

The next improvement should be based on fresh player observation: determine whether missed launches reflect an unclear cue, an inaccessible timing window, or a misunderstanding of momentum. The partial external review did not play the Guardian, so its suggested cue changes remain hypotheses. A timing mechanic should never prevent a player who understands the physics from progressing solely because of motor demands.

## 4. Area 2 — Desert Observatory: extending the model beyond mechanics

### 4.1 Build a second region, not a second copy of the Castle (0.1.26–0.2.00)

The valley connects the Castle to the Observatory and offers optional investigations. Release 0.1.26 added the four-floor Observatory, Signal Chamber, Nacre Landing and installable PWA assets. Subsequent releases refined induction trials and restart behavior (0.1.27), gave the lobby, floors, studies and signal chamber distinct musical identities (0.1.28), improved installed launch and update handling (0.1.29), and expanded readings and repeatable practice (0.1.30). Portraits, dialogue and repair/travel cues followed in 0.1.31.

The scientific focus shifts to electricity and magnetism. The player operates instruments and repairs systems whose effects may not be visible without a probe or measurement. Field observations, circuit behavior and induction comparisons therefore require a different emphasis from carrying weights and launching carts. The region retains familiar interaction controls while changing what counts as useful evidence.

Release 0.1.32 required repair explanations before stairs and beacon progression. A working apparatus and a confirmed explanation became distinct progression states. The 0.2.00 milestone closes the expedition when Vela files the report on Nacre; the Field Notebook preserves it. Nacre Landing is a bridge to the next area, not a completed astronomy campaign.

### 4.2 Develop evidence-centered studies (0.2.02–0.2.07)

Early refinements made the next control clearer and differentiated the study furniture (0.2.02–03). Release 0.2.04 moved study demonstrations onto interactive apparatus with probe controls. Releases 0.2.05–06 linked predictions and debriefs to persistent events and actual comparison readings. Release 0.2.07 separated the prediction from the follow-up answer, supported either induction run order, pinned readings and introduced the Nacre spectrum match.

The distinction between a prediction and an explanation is important. A prediction should be recorded before the observation; the explanation should refer to the result rather than reward the player for repeating an earlier selection. Allowing either comparison order avoids teaching that the sequence of menu operations is itself the scientific principle. A live probe makes an otherwise abstract field more accessible without implying that the display is a literal photograph of the field.

**Transferable lesson:** When adapting the game to a new subject, retain the input vocabulary and feedback conventions, but redesign the evidence. In chemistry this might be a spectrum or concentration reading; in biology it might be a population comparison. Reuse the interaction architecture, not the same question format.

### 4.3 Reward curiosity and connect regions (0.2.12)

The Garden Calibration Shed, Mira's interlock task, Calibration Badges, Sprint Boots, Vector Goggles and Stargate II clue broadened the reasons to explore. The interlock introduces cooperation; optional equipment gives exploration practical meaning; the stargate clue connects a local discovery to a larger world. The governing principle is that optional rewards should enrich the experience without blocking the main campaign or requiring a particular avatar.

The existing report and archive clue provide the starting point for future narrative continuity. The proposed timing-anomaly storyline in the story bible extends these clues; it is not a claim that the full mystery was implemented in Area 2.

## 5. Cross-area lessons: presentation, usability and delivery

### 5.1 A coherent visual language is a functional requirement

Release 0.2.08 introduced beveled windows and automatic touch framing; 0.2.11 improved sprites and in-world apparatus controls. Releases 0.2.14–15 addressed clipped instructions and unstable playfield sizing. Releases 0.2.16–17 widened routes, moved trees away from paths and placed repair indicators beside controls. These changes show why visual consistency must include navigability and information hierarchy, not just palette choice.

The five later art passes followed a pilot-and-expand strategy: three pilot rooms (0.2.22), rollout across 36 rooms (0.2.23), character/cart/Guardian sprites (0.2.24), apparatus and furniture props (0.2.25), and lighting, contact shadows, effects, offline font and portrait framing (0.2.27). Between passes, 0.2.26 corrected a trail/gate mismatch. Earlier 0.2.21 work introduced repaired-room effects and directional room transitions with reduced-motion alternatives.

This is the practical homage to the SNES aesthetic: warm architectural depth, readable sprites, expressive portraits, regional atmosphere and physical controls. It should not sacrifice numerical labels, contrast or the correspondence between visible paths and collision boundaries. The final 0.2.28 HUD and signage changes demonstrate that art completion does not guarantee usable scientific feedback.

### 5.2 Audio and accessibility belong in the architecture

The soundtrack and pause controls arrived in 0.1.11; the Observatory added regional themes in 0.1.28. Short repair and travel cues in 0.1.31 and interaction cues in 0.2.10 support state changes. Reduced-motion transitions and relaxed timing in 0.2.21, followed by reduced-motion-aware effects in 0.2.27, show how presentation can be varied without changing the scientific task. Keyboard, controller and touch support must be maintained together. A fixed playfield prevents changing instructions from moving the environment under the player's feet.

### 5.3 Treat deployment and testing as part of the teaching resource

PWA support and offline improvements (0.1.26, 0.1.29, 0.2.01, 0.2.06) matter for outreach venues with unreliable connectivity. Archived GitHub package notes record the Pages build script, deployment workflow and source consolidation. Release 0.2.20 established area-based versioning and separated the full changelog from the README's recent entries; 0.2.29 packaged the private build for Pages.

The reference notes describe automated checks for movement, collisions, input edges, room entry, progression and checkpoint starts. They explicitly distinguish simulated controller events from hardware-controller testing. The partial external review of 0.2.21 observed the lift loop but did not play the Guardian or test touch/gamepad. Later release reports describe regression and viewport checks; none constitutes a representative classroom study. Faculty adopting this method should budget time for fresh-player observation, hardware checks and assessment of scientific understanding separately from software verification.

## 6. A reusable development method for faculty

1. Select a scientific relationship and a meaningful action that depends on it. Write the learning objective before designing the reward.
2. Build one playable room with a visible prediction, result and recovery path. Use original placeholder assets until the interaction works.
3. Separate the scientific model from controls and presentation. Check units, assumptions, signs, tolerances and plausible misconceptions with a subject expert.
4. Test both a knowledgeable first-try player and a novice who fails. Ensure feedback supports a new case rather than elimination. Make reset and recovery reliable.
5. Observe a fresh player without coaching. Record route confusion, unreadable readings, unnecessary actions and timing barriers; fix the demonstrated problem rather than adding unrelated features.
6. Establish a reusable visual and interaction template, then expand to additional rooms. Add story and rewards that explain why the investigation matters.
7. Verify deployment, input modes, save compatibility and accessibility. Record actual test coverage and limitations.
8. Evaluate learning independently: for example, ask learners to predict an unfamiliar configuration and explain its outcome before and after play. Collect only appropriate data with institutional approval where required. Do not treat completion rates or enjoyment alone as learning gains.

## 7. Development map and future narrative chapters

| Area | Completion target | Distinctive design question | Narrative role |
|---|---|---|---|
| Mechanics Castle | 0.1.00 | Can an apparatus teach mechanics through action and explanation? | Rescue and repair |
| Desert Observatory | 0.2.00 | Can instrument readings support reasoning about invisible phenomena? | Signal and expedition |
| Nacre Expedition | 0.3.00 | Can exploration and independent astronomical evidence drive inquiry? | Anomaly |
| Materials Research District | 0.4.00 | Can material properties determine routes and engineering choices? | Investigation |
| Quantum Research Facility | 0.5.00 | Can interactive models convey counterintuitive physics without misleading analogies? | Revelation |
| Pulsar Frontier | 0.6.00 | Can players integrate multiple disciplines and reason under uncertainty? | Discovery |
| Public campaign | 1.0.00 | Does the complete adventure remain coherent, accessible and scientifically sound? | Resolution |

Areas 3–6 are prospective. Nacre should extend the existing landing and archive thread through orbital motion, transit evidence, spectra and habitability. The Materials District can investigate structure and transport while testing a short, optional vehicle or conveyor mechanic inspired by Donkey Kong Country. The Quantum Facility should distinguish model behavior from literal classical motion. The Pulsar Frontier should use remote observations and simulations to investigate a glitch, linking angular momentum, electromagnetic signals, extreme matter and quantum physics. A glitch interpretation should acknowledge competing models and uncertainty. No physical visit to a neutron-star surface is implied.

Recurring characters should return for a reason grounded in their established expertise and relationships. The story bible governs identities and proposed appearances. This narrative will document whether those appearances improve continuity or merely add dialogue once the areas are built.

## 8. Maintenance protocol and chapter template

At each completed major area, append a retrospective chapter and update the development map. Use the changelog and reference notes as the factual spine; consult actual design records, playtest observations and implementation where available. Record cross-area revisions in the relevant historical chapter with their actual release number. Do not rewrite history to make an early prototype appear to have anticipated later improvements.

Each new chapter should include: area and release range; scientific and narrative motivation; initial design and alternatives; game inspirations and independently implemented adaptations; key changes with release references; scientific and accessibility checks; observed failures and corrections; lessons for another educator; evidence limitations and open questions. Keep planned content visibly separate from released content. At campaign completion, synthesize the lessons into a final faculty-facing retrospective and identify questions for future educational evaluation.

## Source trail and limitations

- PhysicsQuest-Mechanics-Castle-0.2.29.zip: root `CHANGELOG.md` (0.1.00–0.2.29 and archived GitHub package notes), `VERSION`, and `GAMEPLAY_REFERENCE_NOTES.md`. Release numbers throughout this narrative refer to that changelog, not the separate historical GitHub package numbering.
- Project gameplay architecture and portrait/reference design briefs: original outreach objectives and Zelda/Final Fantasy design direction.
- External partial review of v0.2.21: lift observations and explicitly untested Guardian and route hypotheses; later release history records selected fixes.
- [Zelda3 reference repository](https://github.com/snesrev/zelda3) and [annotated RAM documentation](https://github.com/walkingeyerobot/alttp-disassembly/blob/master/Zelda_3_RAM.log), as identified in the project's reference notes.
- The companion governance documents establish current rules and proposed future canon. Donkey Kong Country and the remaining areas are prospective design directions, not verified implemented mechanics.

The rationale in this retrospective is a synthesis of documented decisions and pedagogical interpretation, not a verbatim record of every original motivation. No new gameplay test or educational effectiveness study was conducted for this documentation update.

## Nacre foundation — 0.3.00

The 0.3.00 foundation begins the FFVI-inspired transition through a traversable regional map and a three-person follower formation, without conventional combat. This separates travel and discovery from laboratory tasks. The educational hypothesis is that geographic and character continuity can motivate inquiry; no learning outcomes have been measured. The four astronomy investigations remain future work.


## Pearlhaven — 0.3.01

The 0.3.01 settlement prototype separates reduced-scale travel from local exploration, adapting the FFVI overworld-to-town rhythm without combat. Archive dialogue frames independent evidence as the motivation for later investigations. Building interiors and flexible party recruitment remain deferred; no learning outcomes have been measured.

## Checkpoint infrastructure — 0.3.02–0.3.03

As the adventure grows, replaying the Castle to reach a new Nacre scene becomes costly and makes bug reproduction inconsistent. Manual checkpoints and portable JSON snapshots separate repeatable testing from ordinary progression. A development-only scenario selector adapts the familiar RPG save-and-resume pattern into a faculty development tool: construct a known prerequisite state, test a particular location, and preserve the case for later regression. The public build excludes the scenario implementation so students encounter the intended learning sequence. Automated tests cover legacy saves, checkpoint round trips, mode separation and representative destination presets. This is software verification, not evidence of learning gains. The transferable lesson is to design test fixtures and save migration before a campaign becomes too large to replay routinely.
