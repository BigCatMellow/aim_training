# Decisions

Format: date · decision · why · evidence class.

- 2026-12-28 · Rotation per count = sens × game yaw; DPI only for eDPI/cm/360 · matches games exactly · VERIFIED (math)
- 2026-12-28 · Sens finder is blind and shuffled · removes preference bias · ASSUMED good practice
- 2026-12-28 · Sens pick blends score peak (70%) with overshoot-neutral point (30%) · two independent signals · ASSUMED
- 2026-12-29 · Measure click dwell + pass-throughs · not clicking while on target was the top failure (48%) in Warburton 2023 · REPORTED
- 2026-12-29 · Measure initial direction error and flick-distance spread · strongest kinematic predictors in Warburton 2023 · REPORTED
- 2026-12-29 · Practice is interleaved with randomised size/distance · contextual-interference meta-analyses favour random practice for retention/transfer · REPORTED
- 2026-12-29 · One primary correction per run; details on demand; optional hidden HUD accuracy · guidance hypothesis · REPORTED (mixed)
- 2026-12-29 · Skill arcs with baseline → practice → next-day transfer test · Rung mastery rules (transfer, delayed retrieval) · method
- 2026-12-29 · Flag cm/360 outside 20–80 · NVIDIA optimal range · REPORTED (n=13)
- 2026-12-29 · No focus-of-attention cue framing (internal vs external) · no benefit found in Aim Lab study · REPORTED
- 2026-12-29 · Restyle to the Deadlock companion / practice app theme: brass double lines, cream text, condensed caps heads, worn-paper menu tab (paperStrip copied from deadlock/trainer/app/paper.js), green go buttons, quiz-style self-check · owner asked · method

## 2026-12-29 — Deadlock edition (v4)
- App is now Deadlock-only: hero guns (community Deadlock API snapshot, 17 Dec 2026), heroes/orbs/troopers as targets, Deadlock city art, Deadlock sens. VERIFIED from raw items.json/heroes.json.
- Deadlock yaw = 0.044°/count (2× CS2). REPORTED by mouse-sensitivity.com and community guides.
- FOV 90 treated as Source 4:3 horizontal, converted to real hFOV by aspect. ASSUMED; check against in-game feel.
- Third-person camera offset not simulated (crosshair = eye ray). Known gap.
- Live sens tune: staircase on flick data. Every 4 flicks ≥8°: overshoot >10% or >1.8 subs/flick → down; undershoot >12% or slow (s/bit >0.3, few subs) → up. Step 10% halving on reversal, min 1%. Stops at 5 reversals + step ≤1.5%, or 5 holds. Estimate = geomean of last 4 reversals. Thresholds are guesses; sim median within ~5% of true optimum. Optional slow drift during normal training (lockable).
- Voice lines dropped from the build (not reviewed).
