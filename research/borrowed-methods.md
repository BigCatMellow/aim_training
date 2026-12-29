# Borrowed methods → features

- Role: REFERENCE
- Sources read 2026-12-29: `BigCatMellow/Rung_Teaching` (README, TeachMe skill), `BigCatMellow/Pilot_Projects/ai-design-bible` (AGENT-START, AI-ENABLED-PRODUCT-UX, ANTI-PATTERNS, research/LEARNING-EDUCATION…), `BigCatMellow/MAPSL` (PROJECT_BOOTSTRAP, evidence classes, tenth-seat review).
- Rule: borrow mechanisms, not authority or runtime. Upstream owners stay canonical.

## Rung Teaching

| Rung mechanism | Aim Coach feature |
| --- | --- |
| Learning contract: specific skill, independent success, mastery proof, baseline, boundary | Each skill arc states an observable target, runs a fixed-difficulty baseline, defines a transfer test |
| Attempt first, then diagnose | Arc starts with a cold baseline run, no tips |
| Diagnose before correcting (slip / missing prerequisite / misconception / strategy / judgment / monitoring / transfer / repeated) | Every insight carries a class: Setup, Timing, Planning, Judgment, Consistency, Monitoring, Transfer, Repeated |
| Assistance ladder: least help that restores progress; escalate when struggle stops being informative; hand back after strong help | Six help levels per arc (0 none → 5 path replay). Escalate after two flat sessions; fade after improvement |
| One meaningful question at a time | Self-check: one prediction question after a run ("past or short?") before the numbers are shown |
| Mastery ≠ assisted success; test transfer and delayed retrieval | Transfer test uses an unseen variant at fixed difficulty, unlocks on a later calendar day |
| Repeated mistakes become reusable tools | An insight seen in 3 of the last 4 runs is tagged Repeated and raises help level |
| Guidance should fade | Help level, cues and live HUD stats drop as competence rises |
| Teaching mode vs output mode | Free play (Train tab) never forces the arc loop |
| Stop when mastery proof passes | Arc marked Independent; no extra exercises invented |

## AI Design Bible

| AIDB rule | Feature |
| --- | --- |
| LEARN-01 optimise learning outcome, not completion speed | Arcs judged on transfer test, not runs played |
| LEARN-05 help can be too helpful | Coach chat asks the player to diagnose first unless they ask for the answer |
| LEARN-06 activity ≠ learning evidence | "Runs / minutes / streak" labelled as activity, separate from skill |
| LEARN-07 spacing is a product-time decision | Transfer test gated to a later day; short sessions |
| LEARN-08 progress labels must be honest | Separate labels: practice done, skill estimate, transfer result, streak |
| LEARN-12 compare confidence with evidence | Self-check prediction vs measured result; calibration tracked |
| LEARN-AI-01 AI must not replace target cognition | Coach gives one self-check question and minimum fix, not a lecture |
| LEARN-AI-04 adaptation needs evidence | Adaptive difficulty shows current size/speed and why it moved |
| AI-UX §9 uncertainty must change decisions | "Based on N runs"; trends only claimed beyond noise band |
| AI-UX §10 keep evidence vs synthesis distinct | Coach cards split "Measured" from "Coach's read" |
| AI-UX §14 truthful AI identity | Labels: "AI coach" vs "Built-in analysis" |
| Anti-pattern 8: equal-weight dashboard metrics | Home leads with current focus skill; activity stats demoted |
| Anti-pattern 18: disabled with no reason | Locked transfer test says why and when it unlocks |
| FAILURE-LEARNING K/R/E/I | Used when classifying defects in DECISIONS.md |

## MAPSL

| MAPSL method | Use here |
| --- | --- |
| Project bootstrap: inspect reality → DONE → plan backward → challenge → execute → adapt | README "project brain" + DONE + exclusions |
| Evidence classes VERIFIED / REPORTED / ASSUMED / UNKNOWN | Tags in research notes |
| Tenth-seat review (challenge once before launch) | [`../CHALLENGE.md`](../CHALLENGE.md) |
| Expected observation for consequential steps | Each arc has a pass criterion before the test runs |
| Repair and learning: fix the layer that failed | DECISIONS.md entries name the failure layer |
