# RBSE 2026–2027 Class XI Physics — Activity Traceability Register

Audit date: 2026-11-08  
Phase: 1 / subphase 1.1  
Status: PARTIAL TRACEABILITY DESIGN — not scientifically validated and not ready for learners.  
## Implementation checkpoint — 2026-12-11

- ACT-A01/A02/A03 are implemented and exact-head browser-tested. ACT-A04 is verified by Actions run #372 at `b866fc99751bba03e3a3f1bc72e2677d74e6a5ab` (80 browser groups; parity 16; stockroom 515/515 IDs and cabinet memberships).
- ACT-A05 is CI verified by Actions run #381 SUCCESS at exact code/test head `74f5d34448b4e3d083c0b605f78d80254c570daa` (81 browser groups, parity 16, stockroom 515/515 IDs and memberships).
- These are application implementation statuses only. Candidate NCERT item matches remain unverified; no procurement, 3D asset, RBSE method approval, rights approval, safety review or subject-expert validation is implied.

RBSE source range: user-supplied Class XI 2026–2027 PDF, PDF pages 114–119. The current task IDs/descriptions follow docs/PHASE_1_RBSE_ALL_PRACTICAL_COVERAGE_REGISTER.md. Per-task page numbers are not separately available in that transcription and are not invented.

## 1. Coverage

- RBSE XI Physics activities A01–A07 and B01–B06: 13/13.
- Section coverage: A = 7/7; B = 6/6.
- All candidate NCERT Physics item IDs were checked against data/catalogues/ncert_physics_kit_manual_items.csv and exist there.
- Manual item presence is not proof that an item is a procurement-verified match for a particular RBSE activity.
- Proposed assets are IDs only; no 3D models, GLB files or interactive runtime exist.
- Model/rule IDs and test IDs are design reservations; they are not implemented or run.

## 2. Activity-to-source candidate crosswalk

| RBSE task / section | Candidate NCERT Physics item IDs | Proposed asset IDs | Proposed model/rule IDs | Evidence state / gap |
|---|---|---|---|---|
| RBSE-XI-PHY-ACT-A01 (A) — Make a paper scale with least count 0.2 cm or 0.5 cm | NCERT-PHY-KIT-071, NCERT-PHY-KIT-065, NCERT-PHY-KIT-082, NCERT-PHY-KIT-083 | LV-ASSET-PHY-PAPER-SCALE-001, LV-ASSET-PHY-DRAWING-BOARD-001, LV-ASSET-PHY-PENCIL-001, LV-ASSET-PHY-PINS-001 | PHY-MEASURE-PAPER-SCALE-LEAST-COUNT-001 | CANDIDATE_MATCH; Paper, exact reference length and cutting/marking template are not itemised in the Physics manual list. Folding metre scale is only a reference candidate. |
| RBSE-XI-PHY-ACT-A02 (A) — Determine mass using a metre scale and moments | NCERT-PHY-KIT-071, NCERT-PHY-KIT-007, NCERT-PHY-KIT-014, NCERT-PHY-KIT-015, NCERT-PHY-KIT-045, NCERT-PHY-KIT-046, NCERT-PHY-KIT-044 | LV-ASSET-PHY-METER-SCALE-001, LV-ASSET-PHY-PIVOT-SUPPORT-001, LV-ASSET-PHY-LOADS-001, LV-ASSET-PHY-BALANCE-PAN-001 | PHY-MECHANICS-MOMENT-BALANCE-001 | CANDIDATE_MATCH; The manual lists a folding meter scale and masses; a knife-edge/pivot support and exact mass procedure are not explicitly matched in the available register. |
| RBSE-XI-PHY-ACT-A03 (A) — Plot data using a suitable scale and show error bars | NCERT-PHY-KIT-065, NCERT-PHY-KIT-071, NCERT-PHY-KIT-082, NCERT-PHY-KIT-083 | LV-ASSET-PHY-DATA-GRAPH-PANEL-001, LV-ASSET-PHY-DRAWING-BOARD-001, LV-ASSET-PHY-METER-SCALE-001, LV-ASSET-PHY-PENCIL-001 | PHY-DATA-GRAPH-ERROR-BARS-001 | CANDIDATE_MATCH; The kit manual lists drawing/measurement tools, but the data set, graph paper and uncertainty values must come from a separate experiment record or declared synthetic example. |
| RBSE-XI-PHY-ACT-A04 (A) — Measure limiting rolling friction | NCERT-PHY-KIT-082, NCERT-PHY-KIT-024, NCERT-PHY-KIT-010, NCERT-PHY-KIT-011, NCERT-PHY-KIT-012 | LV-ASSET-PHY-ROLLING-OBJECT-001, LV-ASSET-PHY-SURFACE-TRACK-001, LV-ASSET-PHY-SPRING-BALANCE-001, LV-ASSET-PHY-TRACK-ANGLE-001 | PHY-MECHANICS-ROLLING-RESISTANCE-001 | CANDIDATE_MATCH; Manual note links a pencil to a rolling-friction activity; exact RBSE apparatus, rolling body, surface, force method and definition of limiting rolling friction are not resolved. |
| RBSE-XI-PHY-ACT-A05 (A) — Study water-jet range versus projection angle | NCERT-PHY-KIT-007, NCERT-PHY-KIT-008, NCERT-PHY-KIT-036, NCERT-PHY-KIT-071, NCERT-PHY-KIT-090, NCERT-PHY-KIT-097 | LV-ASSET-PHY-WATER-JET-RESERVOIR-001, LV-ASSET-PHY-ADJUSTABLE-NOZZLE-001, LV-ASSET-PHY-PROTRACTOR-001, LV-ASSET-PHY-RANGE-SCALE-001, LV-ASSET-PHY-WATER-SYRINGE-001 | PHY-FLUID-WATER-JET-PROJECTILE-001 | CANDIDATE_MATCH; Syringe/straw and measuring/angle tools exist as candidate manual rows, but a calibrated reservoir/nozzle assembly, water-head control and landing-height method are not established. |
| RBSE-XI-PHY-ACT-A06 (A) — Study energy conservation of a ball on a double-inclined plane | NCERT-PHY-KIT-010, NCERT-PHY-KIT-011, NCERT-PHY-KIT-012, NCERT-PHY-KIT-018, NCERT-PHY-KIT-071 | LV-ASSET-PHY-DOUBLE-INCLINED-TRACK-001, LV-ASSET-PHY-STEEL-BALL-001, LV-ASSET-PHY-ROLLER-001, LV-ASSET-PHY-HEIGHT-SCALE-001 | PHY-MECHANICS-ENERGY-ROLLING-BALL-001 | CANDIDATE_MATCH; The manual lists an inclined plane and rollers/steel balls, but a matched double-inclined configuration and ball/roller choice are not procurement-verified. |
| RBSE-XI-PHY-ACT-A07 (A) — Study energy dissipation of a simple pendulum over time | NCERT-PHY-KIT-007, NCERT-PHY-KIT-009, NCERT-PHY-KIT-021, NCERT-PHY-KIT-040, NCERT-PHY-KIT-041 | LV-ASSET-PHY-PENDULUM-STAND-001, LV-ASSET-PHY-PENDULUM-BOB-001, LV-ASSET-PHY-PENDULUM-THREAD-001, LV-ASSET-PHY-STOPWATCH-001, LV-ASSET-PHY-ENERGY-TRACE-001 | PHY-OSCILLATION-PENDULUM-DAMPING-001 | CANDIDATE_MATCH; The manual lists pendulum apparatus components; damping coefficient, air resistance and pivot-friction model are not supplied. |
| RBSE-XI-PHY-ACT-B01 (B, supplied RBSE PDF p.118) — Observe state change and plot cooling curve for molten wax | NCERT-PHY-KIT-009, NCERT-PHY-KIT-029, NCERT-PHY-KIT-031, NCERT-PHY-KIT-034, NCERT-PHY-KIT-035, NCERT-PHY-KIT-049, NCERT-PHY-KIT-050 | LV-ASSET-PHY-WAX-SAMPLE-001, LV-ASSET-PHY-THERMOMETER-001, LV-ASSET-PHY-BEAKER-001, LV-ASSET-PHY-TRIPOD-001, LV-ASSET-PHY-HEAT-SOURCE-001, LV-ASSET-PHY-STOPWATCH-001 | PHY-THERMAL-WAX-PHASE-CHANGE-COOLING-001 | SOURCE_AUDIT_COMPLETE; supplied RBSE page 118 confirms title only. NCERT Manual 13164 Activity 8 is comparable method evidence, not RBSE approval: paraffin wax in a boiling tube with thermometer/cork, water bath in a 500 mL metallic jug/mug, tripod/wire gauge/clamp stand/burner; temperature recorded every 2 minutes and plotted against elapsed time. 009/031/034/049 are candidate instrument/type/label matches; 029 (plastic 100/250 mL vs metallic 500 mL vessel), 035 (spirit lamp vs burner) and 050 (different tube/cork assembly) are possible-only. Wax grade/mass and exact vessel are not established. Official RBSE bytes, procurement/stock, calibration, apparatus equivalence, rights and Physics/safety reviews remain open. Do not reuse EXP-14 Newton-cooling model. |
| RBSE-XI-PHY-ACT-B02 (B) — Study heating effect on a bimetallic strip | NCERT-PHY-KIT-007, NCERT-PHY-KIT-031, NCERT-PHY-KIT-034, NCERT-PHY-KIT-035, NCERT-PHY-KIT-051 | LV-ASSET-PHY-BIMETALLIC-STRIP-001, LV-ASSET-PHY-THERMOMETER-001, LV-ASSET-PHY-STAND-001, LV-ASSET-PHY-HEAT-SOURCE-001 | PHY-THERMAL-BIMETALLIC-EXPANSION-001 | CANDIDATE_MATCH; Bimetallic strip appears as a manual item. Layer materials, dimensions, bonding and safe temperature range are not established in the item schedule. |
| RBSE-XI-PHY-ACT-B03 (B) — Study liquid-level change on heating | NCERT-PHY-KIT-029, NCERT-PHY-KIT-031, NCERT-PHY-KIT-034, NCERT-PHY-KIT-035, NCERT-PHY-KIT-049, NCERT-PHY-KIT-050 | LV-ASSET-PHY-LIQUID-EXPANSION-VESSEL-001, LV-ASSET-PHY-THERMOMETER-001, LV-ASSET-PHY-HEAT-SOURCE-001, LV-ASSET-PHY-HEATING-SUPPORT-001 | PHY-THERMAL-LIQUID-VOLUMETRIC-EXPANSION-001 | CANDIDATE_MATCH; The manual lists glass/plastic vessels, thermometer and heating support, but no capillary indicator tube/scale or matched liquid is confirmed. |
| RBSE-XI-PHY-ACT-B04 (B) — Study detergent effect on water surface tension by capillary rise | NCERT-PHY-KIT-007, NCERT-PHY-KIT-020, NCERT-PHY-KIT-029, NCERT-PHY-KIT-071 | LV-ASSET-PHY-CAPILLARY-TUBE-001, LV-ASSET-PHY-BEAKER-001, LV-ASSET-PHY-STAND-001, LV-ASSET-PHY-MEASUREMENT-SCALE-001, LV-ASSET-PHY-DETERGENT-SAMPLE-001 | PHY-FLUID-SURFACE-TENSION-CONCENTRATION-001 | CANDIDATE_MATCH; Detergent is not an item in the NCERT Physics manual register; concentrations, water quality, capillary bore and contact-angle values need declared evidence. |
| RBSE-XI-PHY-ACT-B05 (B) — Study factors affecting heat-loss rate of a liquid | NCERT-PHY-KIT-008, NCERT-PHY-KIT-009, NCERT-PHY-KIT-029, NCERT-PHY-KIT-031, NCERT-PHY-KIT-034, NCERT-PHY-KIT-035 | LV-ASSET-PHY-LIQUID-HEAT-LOSS-VESSEL-001, LV-ASSET-PHY-THERMOMETER-001, LV-ASSET-PHY-STOPWATCH-001, LV-ASSET-PHY-INSULATION-SAMPLE-001, LV-ASSET-PHY-AIRFLOW-CONTROL-001 | PHY-THERMAL-HEAT-LOSS-MULTIFACTOR-001 | CANDIDATE_MATCH; Vessels, thermometer and timing are candidate kit items; insulating covers/materials, airflow measurement and control apparatus are not itemised. |
| RBSE-XI-PHY-ACT-B06 (B) — Load-related depression of a suitably clamped metre scale at its end and middle | NCERT-PHY-KIT-007, NCERT-PHY-KIT-014, NCERT-PHY-KIT-015, NCERT-PHY-KIT-025, NCERT-PHY-KIT-045, NCERT-PHY-KIT-046, NCERT-PHY-KIT-071 | LV-ASSET-PHY-CLAMPED-METER-SCALE-001, LV-ASSET-PHY-CLAMP-001, LV-ASSET-PHY-SLOTTED-LOAD-001, LV-ASSET-PHY-DEFLECTION-GAUGE-001 | PHY-MECHANICS-BEAM-DEFLECTION-001 | CANDIDATE_MATCH; Meter scale, stand/G-clamp and slotted weights are candidate rows. Exact clamp geometry, beam cross-section and deflection measurement device are not specified. |

## 3. Proposed model logic and test plan

### RBSE-XI-PHY-ACT-A01 — Make a paper scale with least count 0.2 cm or 0.5 cm

**Proposed model:** PHY-MEASURE-PAPER-SCALE-LEAST-COUNT-001. Least count = smallest reliably readable division; construct the scale by dividing a verified reference length into equal intervals and state the construction error.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-A01-0P2; TV-XI-PHY-ACT-A01-0P5; TV-XI-PHY-ACT-A01-DIVISION-COUNT; TV-XI-PHY-ACT-A01-SCALE-ERROR.

**Safety:** Low risk; use virtual paper/marking actions. Do not imply actual instrument calibration.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-A02 — Determine mass using a metre scale and moments

**Proposed model:** PHY-MECHANICS-MOMENT-BALANCE-001. For static rotational equilibrium about a pivot, Στ = 0; for ideal point loads, m₁g d₁ = m₂g d₂. Include the scale's own centre of mass if not negligible.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-A02-PIVOT; TV-XI-PHY-ACT-A02-MOMENT-BALANCE; TV-XI-PHY-ACT-A02-SELF-MASS; TV-XI-PHY-ACT-A02-UNIT.

**Safety:** Virtual suspended loads only; no real falling weights.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-A03 — Plot data using a suitable scale and show error bars

**Proposed model:** PHY-DATA-GRAPH-ERROR-BARS-001. Plot the independent variable on x and dependent variable on y; choose a readable scale; error-bar endpoints follow the declared measurement uncertainty, not arbitrary visual size.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-A03-AXIS-UNITS; TV-XI-PHY-ACT-A03-SCALE; TV-XI-PHY-ACT-A03-SYMMETRIC-ERROR; TV-XI-PHY-ACT-A03-MISSING-UNCERTAINTY.

**Safety:** No physical hazard; distinguish imported, measured, synthetic and simulated data.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-A04 — Measure limiting rolling friction

**Proposed model:** PHY-MECHANICS-ROLLING-RESISTANCE-001. Use an explicitly defined rolling-resistance model and measured pull/normal force; do not substitute the sliding Coulomb-friction coefficient unless the protocol actually measures sliding friction.

**Executed browser coverage (Actions run #372, PASS):** threshold-onset check; normal-reaction and pull-force conversion from learner-entered masses; surface/apparatus capture; rolling-versus-sliding distinction; invalid, duplicate and non-increasing observations; three-record Notebook transfer. Exact RBSE method and equipment equivalence remain unresolved.

**Safety:** Virtual-only moving object; model-specific limits and surface dependence must be shown.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-A05 — Study water-jet range versus projection angle

**Proposed model:** PHY-FLUID-WATER-JET-PROJECTILE-001. For a jet launched and landing at equal height with constant exit speed, ideal range R = u² sin(2θ)/g. A real outlet jet also depends on water head, nozzle geometry and losses; these must not be silently ignored.

**Executed browser coverage (Actions run #381, PASS):** measured angle/range input; unique and increasing angle validation; impact-centre confirmation; measured-point scatter graph and largest-observed-point label; source/setup capture and three-record Notebook transfer. Head-change and height-difference simulations are not implemented; those test vectors remain open.

**Safety:** Student-input observation worksheet only; it does not operate pressurised hardware or provide instructions to build or operate a pressurised system.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-A06 — Study energy conservation of a ball on a double-inclined plane

**Proposed model:** PHY-MECHANICS-ENERGY-ROLLING-BALL-001. Track energy accounting should include mgh, translational kinetic energy and rotational kinetic energy for rolling without slipping; losses must be declared rather than hidden.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-A06-ENERGY-START-END; TV-XI-PHY-ACT-A06-ROLLING-ROTATION; TV-XI-PHY-ACT-A06-FRICTION-LOSS; TV-XI-PHY-ACT-A06-HEIGHT-REVERSAL.

**Safety:** Virtual track only; do not imply perfect conservation when rolling/sliding losses are included.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-A07 — Study energy dissipation of a simple pendulum over time

**Proposed model:** PHY-OSCILLATION-PENDULUM-DAMPING-001. Track gravitational and kinetic energy over the pendulum cycle; dissipated mechanical energy is the decrease in total mechanical energy under the declared damping model.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-A07-UNDAMPED-BASELINE; TV-XI-PHY-ACT-A07-ENERGY-MONOTONIC; TV-XI-PHY-ACT-A07-DAMPING-RATE; TV-XI-PHY-ACT-A07-ENERGY-CYCLE.

**Safety:** Virtual damped oscillation; do not label modelled energy loss as an observed measurement.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-B01 — Observe state change and plot cooling curve for molten wax

**Proposed model:** PHY-THERMAL-WAX-PHASE-CHANGE-COOLING-001. Temperature-time curve may show a phase-change interval; the plateau and cooling rates require wax identity, composition/purity and an appropriate phase-change model.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-B01-COOLING-CURVE; TV-XI-PHY-ACT-B01-PLATEAU; TV-XI-PHY-ACT-B01-COOLING-RATE; TV-XI-PHY-ACT-B01-WAX-VARIANT.

**Safety:** Heating and molten wax are virtual-only; no real heating/flame or burn instructions.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-B02 — Study heating effect on a bimetallic strip

**Proposed model:** PHY-THERMAL-BIMETALLIC-EXPANSION-001. Differential thermal expansion follows ΔL₁−ΔL₂ = (α₁−α₂)LΔT for a simple unconstrained length comparison; strip curvature additionally depends on layer thickness, elastic moduli and bonding.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-B02-TEMP-RISE; TV-XI-PHY-ACT-B02-DIRECTION; TV-XI-PHY-ACT-B02-REVERSAL; TV-XI-PHY-ACT-B02-MATERIAL-PAIR.

**Safety:** Virtual heating only; no real flame exposure.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-B03 — Study liquid-level change on heating

**Proposed model:** PHY-THERMAL-LIQUID-VOLUMETRIC-EXPANSION-001. Observed level change combines liquid volumetric expansion and vessel expansion; ΔV_liquid≈β_l V₀ΔT and ΔV_vessel≈β_v V₀ΔT under the chosen simplified model.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-B03-LIQUID-EXPANSION; TV-XI-PHY-ACT-B03-VESSEL-CORRECTION; TV-XI-PHY-ACT-B03-TEMP; TV-XI-PHY-ACT-B03-UNIT.

**Safety:** Virtual-only heating; no glass breakage or flame instructions.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-B04 — Study detergent effect on water surface tension by capillary rise

**Proposed model:** PHY-FLUID-SURFACE-TENSION-CONCENTRATION-001. Capillary relation h=2γcosθ/(ρgr); detergent concentration can alter surface tension and contact angle. Use measured/reference properties for each concentration, not an invented universal curve.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-B04-WATER-BASELINE; TV-XI-PHY-ACT-B04-CONCENTRATION; TV-XI-PHY-ACT-B04-CONTACT-ANGLE; TV-XI-PHY-ACT-B04-MONOTONICITY-NOT-ASSUMED.

**Safety:** Virtual water/detergent model only; no household chemical mixing advice.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-B05 — Study factors affecting heat-loss rate of a liquid

**Proposed model:** PHY-THERMAL-HEAT-LOSS-MULTIFACTOR-001. Compare temperature-time slopes or fit a declared heat-transfer model; vary one factor at a time while controlling liquid mass, vessel geometry, initial temperature and ambient conditions.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-B05-ONE-FACTOR; TV-XI-PHY-ACT-B05-REPEAT; TV-XI-PHY-ACT-B05-AMBIENT; TV-XI-PHY-ACT-B05-CONFOUNDING.

**Safety:** Virtual thermal model only; distinguish empirical comparison from a universally valid heat-transfer law.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

### RBSE-XI-PHY-ACT-B06 — Load-related depression of a suitably clamped metre scale at its end and middle

**Proposed model:** PHY-MECHANICS-BEAM-DEFLECTION-001. Deflection depends on boundary condition, load position, span, cross-section and Young's modulus; choose the correct cantilever/supported-beam equation only after the exact clamp arrangement is resolved.

**Planned tests (NOT RUN):** TV-XI-PHY-ACT-B06-BOUNDARY; TV-XI-PHY-ACT-B06-LOAD-LINEARITY; TV-XI-PHY-ACT-B06-END-MIDDLE; TV-XI-PHY-ACT-B06-ELASTIC-LIMIT.

**Safety:** Virtual loads only; refuse overload beyond declared elastic range.

**Evidence and review:** The cited NCERT source IDs are present in the Physics manual schedule; exact activity-to-kit equivalence and procurement specification are not established. Mark CANDIDATE_MATCH / NEEDS_EXPERT_REVIEW. Create original LabVerse assets and explanations; complete source rights review before publication.

## 4. Cross-cutting limitations

1. Some activities use consumables or instruments not established in the Physics manual list: paper, wax, detergent, insulating samples, jet nozzle/reservoir, pivot hardware and deflection gauge.
2. Activity names alone do not establish a unique apparatus configuration. Preserve the missing geometry and variables as UNKNOWN.
3. Water-jet trajectory requires a clear distinction between constant-speed projectile launch and an outlet jet whose speed depends on water head/nozzle conditions.
4. Rolling friction must not be silently treated as sliding Coulomb friction.
5. Molten wax and all heating activities are virtual-only; no real flame, hot-liquid or burn instructions are exposed.
6. Heat-loss and beam-deflection experiments require controlled conditions and correct boundary conditions before a model can emit quantitative results.
7. NCERT Physics manual copyright remains applicable; LabVerse should create original 3D geometry/text and obtain rights review.

## 5. Documentary acceptance checks

- RBSE activity IDs A01–A07/B01–B06 exist in the activity section of the all-six-pack master register: PASS (13/13).
- Every candidate NCERT Physics item ID exists in the 106-row Physics manual CSV: PASS (to be read-back checked after commit).
- Every row has candidate asset, model/rule, planned test, safety and gap fields: PASS by generated schema.
- Procurement equivalence, final apparatus specification, scientific validation and expert sign-off: NOT DONE.
- Application/model tests: NOT RUN; application code does not yet exist.

## 6. Next task

After GitHub read-back verification, continue with the 11 RBSE Class XI Physics project rows. Preserve any overlap with the experiment/activity apparatus as shared assets, and do not infer research materials or exact apparatus that the source does not specify.
