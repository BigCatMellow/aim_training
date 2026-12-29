# Tenth-seat challenge

Weakest assumptions, strongest objections. Revisit when evidence arrives.

1. **Browser ≠ game.** Frame pacing, input latency and pointer-lock raw input differ from native games. Drill gains may not transfer. Status: `UNKNOWN`. Mitigation: keep rotation math identical to game yaw; treat in-game results as the real proof.
2. **Uncalibrated skill scale.** 0–100 values come from guessed midpoints. They are only meaningful as a personal trend. Risk: players compare numbers socially. Mitigation: label "rough scale", lead with personal deltas.
3. **Metric reliability unknown.** Dwell, direction error, overshoot are noisy per run at our sample sizes. Mitigation: averages, noise bands, no single-run verdicts.
4. **Transfer test may be too close to practice.** A size/distance variant of the same drill is "near transfer". Far transfer (in game) untested.
5. **Help ladder thresholds are arbitrary** (+3 improve, 2 flat sessions). Could oscillate. Mitigation: log level changes; tune with data.
6. **Delayed-day gate may annoy.** Players wanting a same-day test get blocked. Mitigation: show reason and unlock time; free play is never gated.
7. **AI coach can sound confident on thin data.** Mitigation: prompt requires citing numbers and saying when data is thin; UI shows run count; measured vs inferred split.
8. **Sens range (20–80 cm/360) comes from 13 people in one study.** Use as a warning band, not a rule.
