# Phase 5 — First interactive 3D apparatus: Vernier caliper

**Checkpoint:** 31 December 2026  
**App source item:** **NCERT-PHY-KIT-003** — Vernier caliper  
**Practical link:** **RBSE-XI-PHY-EXP-01**  
**Model asset ID:** **labverse.physics.vernier-caliper.procedural-webgl.v1**

## What is implemented in this slice

- An original, low-poly procedural WebGL scene is generated from repository-authored geometry; it does not load a third-party model, image or remote asset.
- The scene contains a main beam and scale, fixed external/internal jaws, a movable carriage and jaws, a direct-vernier scale, lock/thumb hardware, a depth-rod representation, a virtual cylinder sample and a lab-bench surface.
- A learner moves the jaw/sample control from 0.1 to 40.0 mm. The sample, carriage, vernier zero and highlighted coincidence mark are rebuilt from that same state.
- The live readout calls the existing deterministic calculateVernierReading() function with the direct-Vernier example configuration (1 mm main division, 10 vernier divisions, 0.1 mm least count, zero error assumed zero).
- Pointer drag rotates the camera; mouse wheel zooms; reset view restores the initial camera. A touch-friendly range control moves the jaw without requiring drag precision.
- A reading can be sent to the existing Observation Notebook under RBSE-XI-PHY-EXP-01. Its note records SIMULATED OBSERVATION, the jaw setting, MSR, coincidence, least count and the model's evidence limitations.

## Important boundaries

- The 3D geometry is original project-authored illustrative geometry, not a traced or dimensionally authenticated commercial Vernier caliper. Its proportions, 0–40 mm demonstration control interval, jaw geometry and surface finish are visual choices.
- The default 1 mm / 10-division relationship is an NCERT calculation example already documented by the earlier calculator work; it is not asserted to be the user's physical instrument specification.
- Zero error is assumed 0 for this first interactive model. No calibration, uncertainty budget, instrument range, supplied scale, physical stock, device measurement or expert approval is inferred.
- Notebook entries are explicitly simulated; they must not be mixed up with readings taken on a physical instrument.
- Only the Vernier caliper has this first interactive model. Other bench items remain candidate placeholders; Chemistry/Biology objects, full apparatus compatibility, saved 3D scene transforms, collision, physics, and general 3D inventory coverage remain incomplete.
- The WebGL viewer is a starter implementation, not the completed general-purpose Phase 5 workbench acceptance gate.

## Next exact work

1. Run exact-head React browser smoke, static-dashboard parity, item-level stockroom coverage, bundle budget and source-data integrity.
2. Verify WebGL start, camera controls, jaw movement, highlighted vernier coincidence and notebook transfer on a real Android Chrome/WebView device; record screenshot, browser/WebView version, FPS and five manual timing samples.
3. Add deterministic tests for scale conversion and visual-to-reading state mapping; validate the direct-vernier mark alignment for each 0.1 mm step.
4. Continue the reusable asset contract (stable ID, source/licence, scale metadata, pivot, bounds, allowed transforms/actions and mobile fallback) before expanding to other instruments.
5. Keep Phase 2 source/method/rights/hazard/expert-review gates closed for physical instructions and real-world execution.
