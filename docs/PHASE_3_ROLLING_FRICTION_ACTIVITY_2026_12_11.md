# Phase 3 — RBSE Class XI Physics ACT-A04 rolling-friction worksheet

Date: 2026-12-11  
Task: `RBSE-XI-PHY-ACT-A04` — Measure limiting rolling friction.

## Source audit and method boundary

The user-supplied RBSE Class XI 2026–27 syllabus copy, PDF page 118, lists the ACT-A04 task title but does not supply the detailed method, rolling medium, apparatus dimensions, or measurement instrument. It does not resolve the operational meaning of "limiting rolling friction" in this task.

Comparable source A is NCERT Class XI Physics Laboratory Manual 2025–26, Activity 4, printed pages 136–139:
https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXI/physics/kelm108.pdf

The current manual's Activity 4 method describes a wooden block on a layer of lead-shot rollers over a horizontal plane, pulled through a thread and low-friction pulley by a hanging pan. The pan is loaded gradually until the block just starts rolling. It records block/pan masses and calculates normal reaction and pull force. This is comparable NCERT guidance only; it is not evidence that RBSE has approved the identical method.

Source B is the older NCERT Secondary Stage Physics Laboratory Kit, Activity 4, printed pages 98–99:
https://ncert.gov.in/division/dek/pdf/Manual_Secondary_Stage_Physics_Laboratory_Kit-11%2612_EN.pdf

That separate kit description uses cylindrical pencils as rollers. It differs from the current Class XI manual's lead-shot roller layer. The worksheet therefore records the rolling medium actually used (lead shots, cylindrical pencils, or other) and does not treat the two procedures as identical.

## Implemented learner workflow

- Added `app/src/rollingFriction.ts` and lazy-loaded `app/src/RollingFrictionCalculator.tsx` for `RBSE-XI-PHY-ACT-A04`; routed it to Class XI Physics Scientific Analysis.
- Added the typed `rolling-friction` transfer source and three-record local Observation Notebook transfer.
- The worksheet presents an original schematic of the wooden block, roller layer, thread, pulley and pan. It explicitly warns not to enter a sliding-friction or steady-motion reading.
- The learner identifies the real practical-record/teacher data source; enters measured wooden-block and empty-pan masses, local (g), measuring instrument/least count, actual rolling medium, block surface and horizontal-plane material/condition.
- Each of 4–8 observations records added mass on the block, added mass in the hanging pan and a separate confirmation that the block just begins to roll at the threshold. Repeated or non-increasing block loads are rejected.
- Under the declared idealised arrangement (level plane, horizontal thread, freely hanging pan and negligible pulley drag), the worksheet calculates:
  - (R = (m_{block}+m_{added,block})g)
  - (F_{LR} = (m_{pan}+m_{added,pan})g)
  - Masses entered in grams are converted to kilograms for newtons.
- The interface displays trial-level normal reaction and threshold pull force, then stores raw inputs, calculated values, roller identity, apparatus surfaces, measuring instrument/least count, source caveats and setup confirmations in the Observation Notebook.
- Six setup checks gate Notebook transfer: level plane, clean/dry/parallel rolling elements, low-friction pulley, horizontal string, freely hanging pan, and centred load.

## Scientific and evidence limits

- The displayed force relation assumes pulley drag is negligible. The source cautions that pulley friction inflates the reading; it must be checked before trusting the threshold pull.
- This task worksheet does not infer the rolling coefficient or fit an (F)-versus-(R) graph. The NCERT manual presents that graph as a suggested additional activity, which is not automatically folded into RBSE ACT-A04.
- It is not a measurement of sliding friction, a physical sensor, a calibration certificate, or a real-time/3D simulation. It relies on learner-entered observations.
- Existing source candidate IDs `NCERT-PHY-KIT-082/024/010/011/012` remain unchanged and unpromoted. Actual procurement/stock, apparatus equivalence, source rights, safety and qualified Physics/teacher review remain open.

## Verification status

React app Actions [run #372](https://github.com/snchat78-svg/LabVerse/actions/runs/48760321413) **SUCCESS** at exact code/test head `b866fc99751bba03e3a3f1bc72e2677d74e6a5ab`. TypeScript, canonical generated-data validation, production build, bundle budget, React browser smoke **80 groups**, static↔React parity **16 groups**, and stockroom coverage (**515/515 unique IDs + 515/515 cabinet memberships across three subjects**) all passed. The canonical activity CSV status is `CALCULATOR_IMPLEMENTED; STUDENT_INPUT_ONLY; DOMAIN_REVIEW_PENDING; CI_BROWSER_TESTED`.

The passing CI verifies the browser worksheet and data transfer only. Scientific source equivalence, physical stock/procurement, rights, safety, calibration and qualified Physics/teacher review remain open; no candidate asset was promoted and no physical or 3D simulation is claimed.

## Next action

After exact-head CI and roadmap synchronization, continue with the next sequential task in `docs/ROADMAP.md`. Do not repeat ACT-A01, ACT-A02, ACT-A03 or this ACT-A04 implementation.
