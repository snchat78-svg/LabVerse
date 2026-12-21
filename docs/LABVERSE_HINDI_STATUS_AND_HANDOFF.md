# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

**अंतिम अद्यतन:** 21 दिसंबर 2026  
**रिपॉजिटरी:** https://github.com/snchat78-svg/LabVerse  
**ब्रांच:** main  
**कोड commit:** [87b6d4fc66a4799ce9bb21d88c7e15914b56b6da](https://github.com/snchat78-svg/LabVerse/commit/87b6d4fc66a4799ce9bb21d88c7e15914b56b6da)

## 1. इस बार का वास्तविक development

Research Studio के मौजूदा DQR system में source-backed expected-range matching जोड़ा गया और local draft schema v3 से v4 हुआ।

- X और Y दोनों variables के लिए अब operational definition दर्ज होती है।
- Exact match के लिए variable name + operational definition + unit तीनों का exact match जरूरी है।
- मिलते-जुलते नाम/definition या अलग unit को केवल possible match माना जाता है; unit conversion नहीं होता।
- एक से अधिक exact source matches हों तो सभी अलग-अलग सुरक्षित रहते हैं; ऐप किसी एक source को अपने-आप नहीं चुनता।
- किसी range को लागू करने के लिए source content VERIFIED_FOR_USE, उसी उपयोग के लिए rights PERMITTED_FOR_THIS_USE, method provenance VERIFIED, domain review APPROVED और hazard review PASSED/REVIEWED_NOT_APPLICABLE होना जरूरी है।
- Exact identity मिलने पर भी कोई gate अधूरा हो तो range लागू नहीं होती। बाहर की reading केवल मानव समीक्षा का संकेत है; raw data न बदलता है, न delete होता है।
- Production registry अभी **खाली** है। टेस्ट में इस्तेमाल हुए example.invalid records सिर्फ synthetic test fixtures हैं; वे वास्तविक वैज्ञानिक प्रमाण नहीं हैं।
- पुराने v1/v2 drafts migrate होते रहेंगे। v3 draft v4 में migrate होता है; पुराने raw X–Y values और provenance सुरक्षित रहते हैं और नई definitions खाली रहती हैं।

## 2. Commit और CI

React App CI [#652](https://github.com/snchat78-svg/LabVerse/actions/runs/50728526503) का head_sha code commit 87b6d4f से मिलाया गया।

इस जाँच के समय:
- TypeScript typecheck — PASS
- Canonical subject-data validation — PASS
- Research Studio DQR/expected-range unit tests — PASS
- Chromium installation — IN PROGRESS
- Production build, bundle budget, PWA, browser smoke, parity और stockroom coverage — अभी pending
- कोई failed step नहीं; कोई artifact नहीं

पहले baseline HEAD 8182f012 पर React App CI #651 और source-data CI #415 सफल थे। वे नए 87b6d4f code के tests नहीं माने जाएँगे।

## 3. Roadmap phase स्थिति

| Phase | स्थिति |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app engineering/offline/performance | PARTIAL |
| Phase 4 — bounded workspace navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## 4. Open gates और अगला सटीक काम

Phase 2 अभी BLOCKED है: कोई वास्तविक expected-range record source/method provenance, reuse rights, variable applicability, qualified domain review और hazard review के सभी gates पार नहीं कर पाया है।

अगला काम: पहले से source-grounded किसी वास्तविक practical से एक measurable variable चुनकर उसका primary source और method range-record स्तर पर audit करना—exact definition, unit, applicable conditions, documented bounds, citation/locator, reuse rights तथा domain/hazard review। सभी प्रमाण मिलने पर ही पहला production registry record जोड़ना है; कमी मिलने पर वही blocker दर्ज करके registry खाली रखनी है।

Android पर PWA का वास्तविक handset test और KIT-052 का physical/qualified review अलग owner-run pending कार्य हैं।
