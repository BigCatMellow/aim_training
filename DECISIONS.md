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

## 2026-12-29 — Coach-led sessions (v5)
- No mode picking. The coach builds every session and explains each block. Skill arcs and the separate assessment were folded into it.
- One habit at a time through the Five-A stages (Feel it → Fix it → Automatic → Prove it → Holding). REPORTED basis: Carson & Collins 2011; Huang & Shadmehr 2009; Lally et al. 2010; Soderstrom & Bjork 2015. All pass thresholds ASSUMED.
- Habit = rawInsights key repeated in ≥2 of the last 12 relevant runs; ranked by summed severity × importance weight (sliding through targets and corrections weighted highest, per Warburton 2023).
- Feel it: two on-purpose runs (habit, then opposite). Advance when both are exaggerated enough, or after 2 sessions.
- Fix it: targets 1.2× size / 0.85× speed (1.35 / 0.75 after stalling), full feedback. Advance when half the runs and the last run are in range.
- Automatic: normal varied targets, one cue, feedback only when out of range, live HUD hidden. Advance after ≥75% in range on 2 different days.
- Prove it: pressure runs (0.85× size, 1.15× speed), cold start, tired finish must all be in range. Pressure fail → back to Automatic.
- Holding: cold checks at +7 and +30 days. Fail, or 2 of 3 later runs out of range (free play included) → queued, reopened straight at Automatic (savings).
- Sens settled before any habit work, then locked; re-check at 30 days changes only if >5% off.
- On-purpose and easier-target runs are excluded from scores, profile and detection.
- Verified only with simulated sessions (14-session headless walk through every transition) and headless UI checks. Not yet checked with real hands.
