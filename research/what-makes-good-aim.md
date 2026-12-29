# What makes good aim — evidence notes

- Role: EVIDENCE
- Last check: 2026-12-29
- Tags: `VERIFIED` checked/demonstrated here · `REPORTED` stated by source · `ASSUMED` working hypothesis · `UNKNOWN`

## 1. Aim is several skills, not one

- `REPORTED` Community training systems (Voltaic, Aim Lab) split mouse control into **clicking** (static / dynamic), **tracking** (precise / reactive) and **switching** (speed / evasive). Benchmarks score each separately. [Voltaic benchmarks doc][voltaic-bench], [Aim Lab basics][aimlab-basics]
- `REPORTED` A single score cannot characterise aim: skill and strategy are confounded. Players adapt speed vs precision to target size (faster + sloppier on big targets, slower + more precise on small). Assessment needs several tasks with different speed/accuracy incentives. [Donovan et al. 2022][donovan]
- **Design consequence:** six-skill profile; assessment mixes big/small/moving targets; never collapse to one number without showing the parts.

## 2. What actually separates fast from slow aimers (stationary targets)

From Warburton et al. 2023 (aim-trainer kinematics) [warburton]:

- `REPORTED` The most common failure (48%) was **not clicking in time while the crosshair was inside the target**. Click timing, not reach, is the biggest single loss.
- `REPORTED` Spatial predictors of acquire time (per 1 SD): longer primary movement extent −34 ms, more extent variability +25 ms, higher peak speed −37 ms, **more direction (angle) variability +60 ms** — direction consistency was the strongest.
- `REPORTED` Over 20 practice rounds acquire time fell 317 ms, mostly from reaction time (−70 ms), corrections (−134 ms) and click dwell (−72 ms). The primary movement itself barely changed (−14 ms).
- `REPORTED` Endpoint spread is ~2–2.5× larger along the movement axis than across it: distance errors (over/undershoot) dominate direction errors.
- `REPORTED` Movement time follows Fitts' law (slope ≈ 243 ms/bit in their task).
- `REPORTED` Higher motor acuity correlates with shorter reaction time and less "swipiness" (firing while still moving fast). [donovan]
- **Design consequences:** measure click dwell, pass-throughs (entered target, left without clicking), initial direction error, flick-distance consistency, corrections, reaction onset. Coach on corrections/dwell/timing first: that's where practice gains come from.

## 3. Sensitivity

- `REPORTED` NVIDIA user study (n=13): optimal range ≈ **20–80 cm/360** (0.45–1.8 °/mm). Low sens slows the initial turn; high sens raises corrective submovements roughly steadily. Hit rate showed no clear optimum; only 5 cm/360 was significantly worse. [Boudaoud et al.][nvidia]
- `REPORTED` Pro settings vary up to 8× within one game. [nvidia]
- `REPORTED` Wrist-aiming increases with sens and correlates with upper-limb workload. [dual-sensor mouse study][wrist]
- `ASSUMED` The best sens for a player sits where corrections start rising faster than turn time falls; our sens finder fits score peak + overshoot-neutral point.
- **Design consequence:** flag cm/360 outside 20–80; explain sens results via corrections and overshoot; sens test is blind and repeated across days.

## 4. Crosshair placement

- `REPORTED` Keeping the crosshair at head height / pre-aimed where enemies appear reduces time-to-kill; one vendor test reports 80–100 ms saved. Treat that figure as low-quality evidence. [aiming.pro][ttk], [Aim Lab explainer][aimlab-xp]
- **Design consequence:** Headline drill (fixed head-height line); track vertical drift.

## 5. How motor skill is learned (applies to aim)

- `REPORTED` **Variable / interleaved practice** hurts in-session performance but improves retention and transfer. Meta-analysis: medium effect on transfer (SMD 0.55). [CI transfer meta][ci-transfer], [CI retention meta][ci-retention]
- `REPORTED` **Guidance hypothesis**: feedback after every trial helps during practice but can create dependency; reduced or bandwidth feedback often improves retention. Evidence is mixed in places. [guidance][guidance], [reduced-frequency 2024][guidance2]
- `REPORTED` External vs internal focus-of-attention cues gave **no benefit** in Aim Lab, unlike many sports. [FoA Aim Lab][foa]
- `REPORTED` Quiet eye (final steady fixation on the target before acting) is longer in experts across aiming sports. Not tested in FPS. [quiet eye][qe]
- `REPORTED` Training close to sleep consolidated better than morning training in one motor study; distributed sessions with rest help retention. [Truong 2023][sleep]
- **Design consequences:** interleave scenarios and randomise target size/distance in practice; one primary correction per run, details on demand; fade cues as skill rises; short daily sessions; retention test on a later day.

## 6. Measuring progress honestly

- `REPORTED` KovaaK's scenario scores are highly reliable when averaged over many attempts (ICC .95–.99 over 8 rounds × 5 attempts) but show practice effects between sessions; authors recommend familiarisation and averaging. [KovaaK reliability][kovaak]
- `ASSUMED` Single runs are noisy; first sessions are familiarisation.
- **Design consequence:** compare averages, show a noise band, call a change real only when it exceeds run-to-run spread.

## Open questions (`UNKNOWN`)

- Does improvement in browser drills transfer to in-game aim?
- Reliability of our own metrics (dwell, direction error) in browser conditions (frame rate, input latency).
- Whether our 0–100 skill mapping means anything outside one player's own trend.

[voltaic-bench]: https://docs.google.com/document/d/1vHiQRZMBJlmI69-SgHm3i0eS5ALfq2hEu-ZPyvC6ycE/mobilebasic
[aimlab-basics]: https://aimlabs.com/articles/aimlabs/introduction-to-aim-training-the-basics-of-aimlabs/
[donovan]: https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2022.979293/full
[warburton]: https://pmc.ncbi.nlm.nih.gov/articles/PMC10411933
[nvidia]: https://ar5iv.labs.arxiv.org/html/2203.12050
[wrist]: https://doi.org/10.1145/3613904.3642797
[ttk]: https://aiming.pro/crosshair-placement-time-to-kill
[aimlab-xp]: https://aimlabs.com/articles/aimlabs/a-quick-explainer-on-crosshair-placement/
[ci-transfer]: https://pmc.ncbi.nlm.nih.gov/articles/PMC11349744
[ci-retention]: https://pmc.ncbi.nlm.nih.gov/articles/PMC11237090/
[guidance]: https://pmc.ncbi.nlm.nih.gov/articles/PMC4893479
[guidance2]: https://pmc.ncbi.nlm.nih.gov/articles/PMC10933749
[foa]: https://pmc.ncbi.nlm.nih.gov/articles/PMC10368276
[qe]: https://link.springer.com/doi/10.1007/s00221-017-4988-2
[sleep]: https://pmc.ncbi.nlm.nih.gov/articles/PMC10474136
[kovaak]: https://pmc.ncbi.nlm.nih.gov/articles/PMC10925653
