# Aim Coach — project brain

Browser aim trainer + sensitivity finder + coach. Goal: make players independently better at aiming, not just post higher scores.

- Owner: bt 7274
- Live app: Claude artifact "Aim Coach" (source mirrored in [`app/`](app/))
- Status: v5 — coach-led sessions (one habit at a time, Five-A stages, retention checks, sens lock)
- Last evidence check: 2026-12-29

## What we're making, for whom

FPS players (Valorant / CS2 / Apex / OW2 class) who want measurable aim improvement and a sens that fits them. Runs in the browser with pointer lock + raw input; rotation per mouse count matches the chosen game's yaw.

## DONE (product level)

A player can:

1. get a baseline profile of six aim skills from fixed-difficulty drills;
2. work one skill at a time through a Rung-style arc (baseline → guided practice → transfer test on a different day);
3. see honest feedback: one primary correction per run, noise-aware progress, measured data kept separate from coach inference;
4. find a sens via blind A/B testing, with the result explained by overshoot / corrections, not taste;
5. get a coach plan that cites their own numbers and can be run in one click.

Proof: each item demonstrable in the live app with a fresh profile; arc state survives reload/sync.

## Deliberately excluded (for now)

- Calibrated percentile ranks vs other players (needs a real population dataset).
- In-game integration (reading game memory, overlays). Browser only.
- Movement/strafing aim (WASD + aim). Mouse-only drills.
- Eye tracking (quiet-eye work stays as a coaching cue, not a measurement).

## Known facts vs assumptions

See [`research/what-makes-good-aim.md`](research/what-makes-good-aim.md). Every claim there is tagged `VERIFIED` (checked here), `REPORTED` (stated by a source), `ASSUMED` (working hypothesis) or `UNKNOWN`.

## Map

| File | Owns |
| --- | --- |
| [`research/what-makes-good-aim.md`](research/what-makes-good-aim.md) | Evidence on aim skill, practice and sensitivity |
| [`research/borrowed-methods.md`](research/borrowed-methods.md) | What was taken from Rung Teaching, AI Design Bible, MAPSL and how it maps to features |
| [`research/habits-consistency-retention.md`](research/habits-consistency-retention.md) | Changing old habits vs building new ones, consistency, retention and decay |
| [`design/teaching-model.md`](design/teaching-model.md) | Skill arcs, assistance ladder, diagnosis classes, mastery rules |
| [`design/metrics.md`](design/metrics.md) | Every metric: definition, formula, why it exists |
| [`CHALLENGE.md`](CHALLENGE.md) | Weakest assumptions and risks (tenth-seat review) |
| [`DECISIONS.md`](DECISIONS.md) | Decision log |
| [`app/`](app/) | App source (index.html, paper.js, engine.js, app.js) |

## Next useful work

1. Collect real sessions; check metric reliability (test-retest) before trusting deltas.
2. Calibrate the 0–100 skill scale against a real population or drop the absolute scale.
3. Validate that transfer tests predict in-game improvement (UNKNOWN today).
