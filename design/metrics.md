# Metrics

All angles in degrees of view rotation. "Segment" = from previous kill (or spawn) to this kill.

| Metric | Definition | Why |
| --- | --- | --- |
| mt | Time per target (segment start or target spawn → kill) | Base speed |
| rt | Movement onset: first frame view speed > 25°/s | Reaction |
| tp | Fitts throughput: mean of log2(D/W+1)/mt, D = angular distance, W = target angular diameter | Speed normalised for difficulty |
| os | Overshoot %: projection of first-movement endpoint onto start→target vector, (p−1)×100. + past, − short | Distance control; sens signal |
| osSd | Std of os across targets | Flick-distance consistency (Warburton extent variability) |
| lat | Perpendicular endpoint error as % of distance | Direction / vertical drift |
| dirErr | Angle between early movement direction (first 2° of travel) and target direction | Planning; strongest predictor in Warburton |
| subs | Submovements − 1 (speed crossing 18°/s up, 8°/s down) | Corrections; rises with high sens (NVIDIA) |
| eff | D / path length | Path straightness |
| dwell | Time from last entering target to click | Click timing |
| pass | Times crosshair entered and left target without clicking, per target | #1 failure mode in research |
| cspd | View speed at the click | "Swipiness" |
| near | Share of misses within 1.8× target radius | Early clicks |
| cv | Coefficient of variation of mt | Rhythm |
| on | % time crosshair on target (tracking) | Tracking |
| lag | Mean signed yaw error along target velocity; − behind | Tracking strategy |
| rev | Time until crosshair velocity matches target after a reversal | Reactive tracking |

Skill scores (0–100, logistic, uncalibrated; mid/scale values are guesses, `ASSUMED`):

| Skill | Inputs |
| --- | --- |
| Flicking | tp (mid 3.8, scale 0.7) |
| Precision | accuracy (0.8, 0.07) + mt (0.6 s, 0.12) |
| Tracking | on (50%, 10) |
| Reactivity | rt (290 ms, 35) or rev (230 ms, 35) |
| Switching | mt (0.85 s, 0.15) |
| Control | |os| (14%, 5) + subs (1.8, 0.4) + eff (0.8, 0.06) |

Noise band: std of the last 10 scores of a scenario. A change is called real only when |Δavg| > band.
