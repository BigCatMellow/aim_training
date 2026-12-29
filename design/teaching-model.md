# Teaching model (skill arcs)

- Role: DESIGN
- Implements: Rung loop `ORIENT → ATTEMPT → DIAGNOSE → MINIMUM HELP → REATTEMPT → VERIFY → TRANSFER`

## Arc states

```text
NOT STARTED → NEEDS_BASELINE → PRACTICING ⇄ (help level moves) → TRANSFER_TEST → INDEPENDENT
                                     ↑                                   │ fail
                                     └───────────────────────────────────┘
```

| State | What happens | Exit |
| --- | --- | --- |
| NEEDS_BASELINE | One fixed-difficulty probe, no tips | Baseline score saved |
| PRACTICING | 4 interleaved runs from the arc's drills, target size/distance varied, adaptive difficulty | Ready when practice avg ≥ baseline + 8, or after 3 sessions |
| TRANSFER_TEST | Unseen variant at fixed difficulty; unlocks on a later calendar day than last practice | Pass: score ≥ max(baseline + 8, 60) |
| INDEPENDENT | Arc done; skill stays in profile | Re-open manually |

## Six arcs

| Arc | Observable target | Baseline | Practice | Transfer variant |
| --- | --- | --- | --- | --- |
| Flicking | Hit 15–65° targets with one movement + ≤1 correction | Flick ×15 | Flick, Spidershot | Flick, targets 0.8× size, 1.15× distance |
| Precision | Land small targets on the first click | Microshot ×12 | Microshot, Pinpoint | Microshot, 0.75× size, 1.4× distance |
| Tracking | Stay on a smoothly moving target | Smooth track 20 s | Smooth track, Switch track | Smooth track, 1.25× speed |
| Reactivity | React fast to new targets and turns | Reaction ×10 | Reaction, Reactive track | Reactive track, 1.2× speed |
| Switching | Move target to target with little dead time | Switch track 20 s | Switch track, Gridshot | Switch track, 1.3× speed |
| Control | Flick without overshoot or vertical drift | Flick ×15 | Spidershot, Headline | Headline, 0.85× size, 1.2× distance |

Score per arc = that skill's 0–100 value computed from the run (see [`metrics.md`](metrics.md)).

## Assistance ladder (aim version)

Levels are cumulative: level 3 includes 1–2.

| Level | Help |
| --- | --- |
| 0 | None. Play, see score. |
| 1 | Self-check: predict your main error before seeing numbers |
| 2 | One focus cue shown before each run |
| 3 | Support: targets 15% bigger, tracking 10% slower |
| 4 | Concept card at session start |
| 5 | Path replay of your slowest target |

- Start at 2 after baseline.
- After a session: improved (session best > previous avg + 3) → level −1. Flat for 2 sessions → level +1. Failed transfer → +1.
- Rung rule: escalate when struggle stops being informative; hand back as soon as possible.

## Diagnosis classes

| Class | Aim meaning | Typical signal |
| --- | --- | --- |
| Setup | Missing prerequisite in the setup | cm/360 outside 20–80, raw input off |
| Timing | Click timing | pass-throughs, long dwell, near-misses |
| Planning | Movement plan wrong at the start | initial direction error, slow onset |
| Judgment | Speed vs accuracy balance off | high click speed + low accuracy, or slow + perfect |
| Consistency | Same move, different result | high spread in flick distance or time |
| Monitoring | Player can't see own error | self-check prediction wrong repeatedly |
| Transfer | Good at drill, fails variant | transfer test fail after good practice |
| Repeated | Same issue keeps returning | same insight in 3 of last 4 runs |

## Feedback rules (guidance hypothesis)

- One primary correction per run (largest outside its tolerance band). Rest behind "All details".
- Optional: hide live accuracy in HUD.
- Trends only when change exceeds run-to-run spread.
