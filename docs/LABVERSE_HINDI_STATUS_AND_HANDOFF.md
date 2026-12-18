# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

**अंतिम repository review:** 18 दिसंबर 2026  
**रिपॉजिटरी:** [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)  
**कार्य शाखा:** `main`  
**लाइव PWA:** https://snchat78-svg.github.io/LabVerse/

## 1. नवीनतम वास्तविक काम

- KIT-016 का Boyle-method boundary correction पूरा और exact-head source-data CI #328 सफल है। पुराने NCERT syringe/wooden-block method को current mercury U-tube traceability के बराबर नहीं माना गया; item candidate-only है।
- KIT-022 का helical-spring scale review पूरा। इसे supporting-scale PARTIAL_ANALOGUE रखा गया; exact mirror-backed assembly को method में अनिवार्य नहीं बताया गया। Source-data CI #331 ने latest prior main head पर SUCCESS दिया।
- **इस session में KIT-038 Spirit level पर नया वास्तविक काम किया गया।** पाँच मौजूदा task candidates — EXP-07, EXP-08, ACT-A02, ACT-A04 और ACT-A06 — का NCERT source/method evidence जाँचा और पाँच-row ledger, detailed report तथा regression tests जोड़े।
- Experiment 7/8 और Activity 4/6 में NCERT procedure spirit level से surface/table को horizontal करने का स्पष्ट निर्देश देता है। Activity 2 में 2018 kit manual इसे apparatus में सूचीबद्ध करता है; उसका procedure leveling step अलग से स्पष्ट नहीं करता। 2025–26 NCERT Physics manual की Activity 2 में wedge को spirit level से horizontal करने का निर्देश supplementary evidence के रूप में दर्ज है।
- RBSE के reviewed pages 117–118 पर task titles हैं, detailed apparatus lists नहीं। इसलिए पाँचों relationships **candidate-only / NOT_PROMOTED** रखे। कोई `sourceItemIds`, operational task link, canonical stock claim, asset या simulation नहीं जोड़ा।
- Code/data commit: [0193e0b](https://github.com/snchat78-svg/LabVerse/commit/0193e0bea3fdb4e0285dda4b92e317021bcb5a1a)। Exact-head source-data Action [#332](https://github.com/snchat78-svg/LabVerse/actions/runs/50299721327) और dashboard Action [#327](https://github.com/snchat78-svg/LabVerse/actions/runs/50299721310) queue हुई हैं; उसी commit की SUCCESS जाँचने के बाद ही CI verified लिखें।

## 2. अगला engineering task

अगला अलग candidate **NCERT-PHY-KIT-047 — Grease 10g** है। इसे Boyle's-law syringe method में grease की भूमिका और current RBSE/NCERT traceability के साथ compare करना है। KIT-016/022/038 दोबारा नहीं करने और पर्याप्त RBSE evidence, rights, procurement तथा qualified review के बिना promote नहीं करने का नियम जारी रहेगा।

## 3. फोन पर अलग pending काम

PWA install और basic offline use user-reported हैं, पर detailed Android validation बाकी है। [Hindi Android checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) में A2–A4 online local saves और A5–A12 offline restore/isolation/lifecycle checks करके phone/browser metadata तथा पाँच timing samples दर्ज करें। Test से पहले site data clear, uninstall या Incognito न करें; drafts इसी device/browser में सेव हैं।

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

Learner-facing UI English-only रहेगी। Native APK या cloud sync का दावा नहीं है। अगली बातचीत में पहले latest `main`, यह handoff, ACTIVE_HANDOFF, PHASE_STATE, ROADMAP, WORK_LOG और exact-head CI देखें; KIT-038 CI verify करने के बाद KIT-047 से आगे बढ़ें।
