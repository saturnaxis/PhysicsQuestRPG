# PhysicsQuest RPG — Design Principles

**Governance baseline:** v0.2.29 | **Scope:** Mechanics Castle campaign, not Research Run or The Lost Laboratory.

## 1. Authority and change control
This document governs whether work belongs in the game. `style_guide.md` governs implementation; `story_bible.md` governs continuity. The released game is the evidence for existing behavior, not permission to perpetuate defects. Explicit owner decisions supersede these documents; record the decision in the affected documents before treating it as precedent. Future-area details marked proposed are working direction, not released canon.

Every proposed update must identify a roadmap milestone, a player problem or learning objective, the smallest useful change, affected systems, and a measurable acceptance test. Reject changes that violate scientific accuracy, accessibility, continuity or the core loop. Defer attractive but unrelated features to a backlog. External reviews and retro-game references are suggestions, not authority. Do not silently expand a release into unrelated refactors or art passes.

Priority order: (1) progression blockers, incorrect science, save/input/accessibility failures; (2) current milestone's playable content; (3) evidence-based usability improvements; (4) scoped presentation polish; (5) optional experiments. Finish a vertical slice before multiplying content. Reopen completed areas only for a demonstrated issue, required continuity hook or approved cross-area improvement.

## 2. Non-negotiable player experience
- Scientific adventure first: explore, discover, predict, act, observe, explain, progress. The player repairs or investigates something with a reason in the world, not a worksheet in disguise.
- Audience ages 8+ and outreach visitors; plain language, optional depth, no assumed algebra beyond the support provided. Scientific terminology is welcome when explained.
- Physics determines the outcome. Distinguish measured data, idealized models, fictional technology and open research questions. Never imply that a neutron star can be repaired or safely visited on its surface.
- Preserve the Castle's operator → first trial → conditional research → retry → explanation loop. A correct first trial skips compulsory research, not the explanation. Other areas may use prediction/observation or environmental puzzles when the learning goal warrants it; do not force the Castle loop onto every encounter.
- Failure is informative and recoverable. Show the actual reading and next action separately. Research must teach transferable reasoning, not merely disclose a different button. Avoid elimination-only puzzles and implausible distractors. Use tolerances appropriate to the model; never require pixel-perfect positioning.
- Optional exploration rewards curiosity, not mandatory backtracking. No optional badge, gear or secret may gate the main campaign. No avatar-specific solution locks.
- Maintain the fixed playfield, accessible controls, reduced motion, readable feedback, and keyboard/gamepad/touch parity. Timing challenges need an accessible alternative; no punitive game-over for learning.
- Preserve original art, music, characters and independently implemented code. Study classic games for principles, not copied maps, assets or proprietary code.

## 3. Development map and gates
| Area / milestone | Scope | Exit criterion |
|---|---|---|
| 1 / 0.1.xx | Mechanics Castle: lift, friction, force, momentum, torque, hydraulics, Guardian | Six repairs confirmed and Guardian stopped; valley route open. Existing. |
| 2 / 0.2.xx | Valley and Desert Observatory: optional field investigations, four E&M floors, Signal Chamber | Beacon answered and expedition report filed with Vela on Nacre. Existing at 0.2.29; Nacre Landing is a bridge, not a completed Area 3. |
| 3 / 0.3.xx | Nacre Expedition: gravity, orbits, transit evidence, spectra, habitability | Proposed: archive anomaly investigated and orbital station restored; next route established. |
| 4 / 0.4.xx | Materials Research District: structure, conductivity, thermal properties, transport | Proposed: restore local energy distribution and characterize an extreme-matter model. |
| 5 / 0.5.xx | Quantum Research Facility: photons, energy levels, tunneling, quantum matter | Proposed: restore experimental facility and establish limits of interior models. |
| 6 / 0.6.xx | Pulsar Frontier: remote neutron-star research and glitch investigation | Proposed: validate timing evidence, restore station, defend a model with uncertainty and conclude campaign. |
| 1.0.00 | Public campaign | End-to-end fresh and returning player tests; accessibility, offline, performance, science and continuity acceptance. |

Next: design Nacre route and one playable research station; then expand remaining stations, add narrative/visual/audio assets, and perform area acceptance. Guardian cue changes remain deferred pending playtest; no blanket redesign of Areas 1–2. Version convention 0.Y.XX: Y changes when development of a new major area begins; XX tracks revisions. Do not tag an area complete simply because a prototype exists.

## 4. Release workflow
Use the latest verified source baseline. Read the three governing documents and consult `development_narrative.md`, identify scope, implement a small coherent patch, update VERSION and CHANGELOG for gameplay releases, and verify save compatibility. Keep README general and user-facing; do not maintain a recent-changes list there. Update it only when enduring player or contributor instructions change.

**Changed-files-only packaging (mandatory):** Deliver future ChatGPT release ZIPs as repository-relative overlays containing only new or modified tracked source, assets, tests, configuration and documentation. Compare against the exact preceding release (including accepted infrastructure patches), not an older full archive. Exclude unchanged files, generated `docs/`, caches, temporary files and nested archives. Include VERSION and CHANGELOG when changed. Report the required baseline, changed paths, and any deletions or renames separately; extracting an overlay cannot delete obsolete files. Never silently omit a required dependency. Full source archives are produced only on explicit request or when needed for approved recovery. Keep GitHub as the durable source of truth; do not create redundant full workspace archives. Verify the overlay against the baseline and run applicable tests on the merged tree before delivery.

Use local/GitHub Actions for deterministic builds and tests; reserve intensive agentic work for complex implementation, art and interactive QA. Private preview before public deployment when available. The deployment workflow builds Pages, tests, deploys and publishes a GitHub Release for a new VERSION after successful deployment. GitHub's automatic source archives remain available independently of ChatGPT patch packaging. Never publish or push without authorization.

Run `python tools/build-pages.py`, `node tests/gameplay-foundation.cjs`, `node audio/test-music-manager.cjs`, `node tests/pwa-launch.cjs`. Test new mechanics directly and verify small-screen layouts, input modes, save/reload, reset and offline behavior as applicable. Report actual tests, omissions and known limitations. A documentation-only change need not bump the game version or rebuild Pages.

## 5. Development narrative
Maintain `design/development_narrative.md` as a faculty-facing retrospective, distinct from the normative documents and release changelog. At each major area milestone, append a chapter grounded in release history, design decisions, reference notes and available testing. Record motivation, alternatives, adaptations of game references, difficulties, scientific and accessibility considerations, transferable lessons and unresolved evaluation questions. Distinguish observed outcomes from intended learning benefits. Do not retroactively present proposals as implemented or claim learning gains without evidence. Routine releases belong in the changelog; add significant cross-area lessons to the narrative when warranted. The narrative informs decisions but does not override the governing documents.

## 6. Decision record template
Date / proposal / milestone / player benefit / principles checked / accept, defer or reject / scope and acceptance / owner approval if needed. Maintain decisions in the relevant release notes or issue; update these governing files only when a durable rule or canon changes.

## Approved Nacre direction (0.3.00)

Three-person active party (leader plus two companions), physically traversable overworld, four astronomy topics, no conventional combat, random battles or combat grinding. Scientific encounters must reward reasoning. Area completion is a separate acceptance milestone.

## Checkpoints and development builds

Maintain a single source tree with public and development build outputs. Public play must follow earned progression; development-only scenario controls are excluded from the public site, not hidden by a URL or password. Keep public and development progress separate and reject development-labelled checkpoint imports in public. Checkpoint files are local user data, not authenticated records. Preserve legacy saves where practical. Ship changed source files only; never package generated docs or dev-docs in incremental releases. Prioritize reproducible playtesting before further area expansion.
