# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

**अंतिम repository review:** 18 दिसंबर 2026  
**रिपॉजिटरी:** [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)  
**कार्य शाखा:** `main`  
**लाइव PWA:** https://snchat78-svg.github.io/LabVerse/

## 1. नवीनतम सत्यापित काम

- **KIT-016:** 2018 NCERT kit-manual का syringe/wooden-block Boyle method, वर्तमान mercury U-tube method से अलग है। Candidate-only / NOT_PROMOTED रखा।
- **KIT-022:** Helical spring के लिए mirror-scale supporting evidence; PARTIAL_ANALOGUE और NOT_PROMOTED।
- **KIT-038:** Spirit level के पाँच existing candidates — EXP-07, EXP-08, ACT-A02, ACT-A04, ACT-A06 — का NCERT method audit; सभी candidate-only / NOT_PROMOTED। Task sourceItemIds या live link नहीं जोड़ा।
- **KIT-047:** Grease 10g का method-boundary review पूरा। 2018 NCERT Experiment 10 में syringe piston को grease किया जाता है; current 2025–26 Experiment 11 mercury U-tube method पर आधारित है। इसलिए classification `ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT` की गई। Candidate-only / NOT_PROMOTED रखा; कोई task link नहीं जोड़ा।
- KIT-047 के लिए evidence CSV, report, Physics crosswalk assertion, stockroom/unlinked validators, दोनों reconciliation snapshots और Boyle-method regression test update किए।
- Code/data commit [29e8472](https://github.com/snchat78-svg/LabVerse/commit/29e84728251cb6eb8e3f9646975419fbd97cd545); test correction commit [7f737f5](https://github.com/snchat78-svg/LabVerse/commit/7f737f5d58f8e615067b04b3e48d54edb8dfcab5)।
- Exact-head source-data CI [#336 SUCCESS — 91/91 steps](https://github.com/snchat78-svg/LabVerse/actions/runs/50301095960)। Dashboard CI [#329 SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50300954450) (code/data commit `29e8472`)।

## 2. अगला engineering task

अगला candidate **NCERT-PHY-KIT-052 — Pinch clip** है, जो resonance-tube speed-of-sound task EXP-16 से संबंधित है।

प्रारंभिक source review में:
- 2018 NCERT item schedule इसे spring-operated metallic pinch clip बताता है और इसका उपयोग resonance tube में पानी रोकने के लिए बताता है।
- 2018 NCERT Experiment 14 और 2025–26 NCERT Experiment 16 दोनों method में “pinch cock” शब्द rubber tube से पानी का flow रोकने/जल-स्तर स्थिर करने के लिए आता है।
- Function मिलती-जुलती है, लेकिन “pinch clip” और “pinch cock” का exact physical mechanism/variant अभी verified नहीं है। इसलिए फिलहाल candidate-only / NOT_PROMOTED रखें। समान कार्य देखकर सीधे physical equivalence न मानें।

## 3. फोन पर अलग pending काम

PWA install और basic offline use user-reported हैं, पर detailed Android validation बाकी है। [Hindi Android checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) के A2–A4 local save/restore और A5–A12 offline restore/isolation/lifecycle tests करके phone/browser metadata तथा पाँच timing samples दर्ज करें। Test से पहले site data clear, uninstall या Incognito न करें; drafts इसी device/browser में सेव हैं।

## 4. स्थायी roadmap gates — कोई बदलाव नहीं

| चरण | स्थिति |
|---|---|
| Phase 1.1 — स्रोत और उपकरण प्रमाण | IN PROGRESS |
| Phase 2 — Scientific source/data pipeline | BLOCKED |
| Phase 3 — App engineering/offline/performance | PARTIAL |
| Bounded Phase 4 — workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — वास्तविक 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

Learner-facing UI English-only रहेगी। Native APK या cloud sync का दावा नहीं है। अगली बातचीत में latest `main`, ACTIVE_HANDOFF, PHASE_STATE, ROADMAP, WORK_LOG और exact-head CI देखें; KIT-052 से आगे बढ़ें।
