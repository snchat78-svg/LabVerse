# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

**अंतिम सत्यापन:** 18 दिसंबर 2026  
**रिपॉजिटरी:** [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)  
**कार्य शाखा:** main  
**लाइव PWA:** https://snchat78-svg.github.io/LabVerse/

## 1. ताज़ा वास्तविक प्रगति

- नवीनतम main में KIT-016 का source/method boundary correction पूरा है: [implementation commit a48f427](https://github.com/snchat78-svg/LabVerse/commit/a48f427ca39267b531be195fb5dc2b0e6da41ec7) और reconciliation snapshot fix [2381e9d](https://github.com/snchat78-svg/LabVerse/commit/2381e9d5c122f44eb9c29476b070d16e6a82ac03)।
- Scientific Source-Data CI [Actions #328 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50294681825) exact head 2381e9d पर पास हुआ; सभी 89 steps सफल।
- पुराने NCERT Kit Manual Experiment 10 में Boyle's law के लिए syringe/wooden-block method है, जबकि वर्तमान LabVerse EXP-11 traceability 2025–26 NCERT Experiment 11 के mercury U-tube method से जुड़ी है। RBSE source page पर task title है, detailed apparatus list नहीं।
- KIT-016 का पुराना DIRECT_ANALOGUE label बदलकर ALTERNATE_NCERT_KIT_METHOD_ONLY_NOT_RBSE_METHOD_EQUIVALENT किया। यह candidate-only और NOT_PROMOTED है।
- नया evidence ledger, विस्तृत report, तीन regression tests, दोनों inventory reconciliation validators में guards और मुख्य Physics crosswalk validator में KIT-016 specific exception जोड़ा।
- CI #326 में hidden DIRECT_ANALOGUE assumption और #327 में generated stockroom wording mismatch मिला; दोनों ठीक करने के बाद #328 में complete source-data suite पास हुआ।
- किसी task sourceItemIds, operational link, canonical inventory item, asset या simulation को नहीं जोड़ा। Physical stock, procurement, rights और qualified safety/Physics review अभी pending हैं।

## 2. क्या अभी भी खुला है?

- Phase 4.1 IN PROGRESS है। चार qualified cabinet decisions बाकी हैं।
- Phase 3 PARTIAL है। PWA install और basic offline use user-reported हैं, लेकिन A2–A4 तथा A5–A12 handset checks और five-sample real-device timings अभी नहीं हुए।
- Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; bounded Phase 4 DONE; Phases 5–6 NOT STARTED।

## 3. अगला काम — दो अलग tracks

**अगला engineering item:** NCERT-PHY-KIT-022 — Plane mirror strips with scale। इसका proposed RBSE-XI-PHY-EXP-10 relationship source/method के विरुद्ध जाँचना है। Exact method component, ancillary role या unresolved candidate में फर्क स्पष्ट करना है। पर्याप्त RBSE evidence, procurement, rights और qualified review के बिना task link promote नहीं करना। KIT-016 दोबारा नहीं करना।

**आपके फोन पर अलग field task:** [हिन्दी Android PWA checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) के A2–A4 online local saves और A5–A12 offline restore/isolation/lifecycle checks चलाकर वास्तविक device/browser metadata और पाँच-पाँच timing samples दर्ज करें। Site data clear, uninstall या Incognito न चलाएँ; drafts device-local हैं।

## 4. स्थायी Roadmap स्थिति

| चरण | स्थिति |
|---|---|
| Phase 1.1 — स्रोत और उपकरण प्रमाण | IN PROGRESS |
| Phase 2 — Scientific source/data pipeline | BLOCKED |
| Phase 3 — App engineering/offline/performance | PARTIAL |
| Phase 4 — सीमित workspace navigation | DONE |
| Phase 4.1 — Stockroom/equipment review | IN PROGRESS |
| Phase 5 — वास्तविक 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## 5. नई बातचीत के लिए continuity

सबसे पहले यह फ़ाइल, docs/ACTIVE_HANDOFF.md, docs/ROADMAP.md, docs/PHASE_STATE.md, docs/WORK_LOG.md और live main HEAD/Actions जाँचें। KIT-016, Pages deployment या पहले से सफल tests बिना नई वजह दोबारा न करें। अब KIT-022 के source/method review से आगे बढ़ें। सभी phase gates और English-only learner UI नियम यथावत रखें।
