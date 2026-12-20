# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

**अंतिम अद्यतन:** 20 दिसंबर 2026  
**रिपॉजिटरी:** snchat78-svg/LabVerse  
**शाखा:** main  
**नवीनतम HEAD:** 7a4f1854ce11ce986f75d96bb3874c703c731ab9

## 1. इस बार का वास्तविक काम

Research Studio में schema v3 paired X–Y raw dataset के ऊपर Data Quality Review Engine जोड़ा गया है।

- खाली, आधी भरी और गलत/non-finite numeric rows अलग-अलग गिनता है।
- अलग text format वाली समान numeric X–Y जोड़ियों को duplicate review के लिए चिह्नित करता है।
- समान X पर अलग Y readings को सम्भावित repeated trials मानता है, duplicate नहीं।
- कम-से-कम चार complete pairs और non-zero IQR होने पर X तथा Y के लिए generic 1.5×IQR outlier prompt देता है।
- Outlier prompt केवल जाँच-सुझाव है; कोई raw reading delete/correct नहीं होती।
- कोई unit conversion, physical/domain-approved range, curve fitting, scientific result या experiment approval नहीं बनाया गया।
- DQR panel केवल Research Studio में lazy-load होता है। सामान्य Learning Lab के 120 KiB budget को बढ़ाया नहीं गया है; Research Studio path का अलग strict budget है।

## 2. नवीनतम CI स्थिति

React App CI [#650](https://github.com/snchat78-svg/LabVerse/actions/runs/50584937174) exact HEAD 7a4f185 पर चल रहा है। अंतिम जाँच में ये PASS थे:
- TypeScript
- Canonical subject-data validation
- Research Data Quality unit tests
- Production build
- Bundle budget

Profiler और बाकी browser acceptance steps अभी पूरे होने बाकी हैं।

पिछला run [#649](https://github.com/snchat78-svg/LabVerse/actions/runs/50584478568) में PWA/offline, service-worker lifecycle और 88/88 React browser smoke groups PASS हुए। Static parity test में पुराने selector ने Research Studio के दो sections को एक माना; commit 7a4f185 में planning section और DQR panel की अलग-अलग assertions की गई हैं। इसे #650 में pass होना बाकी है।

Source-data CI [#414](https://github.com/snchat78-svg/LabVerse/actions/runs/50584248239) SUCCESS था; scientific source data में कोई बदलाव नहीं हुआ।

## 3. Roadmap phase स्थिति

| Phase | स्थिति |
|---|---|
| Phase 1.1 — source/equipment evidence | IN PROGRESS |
| Phase 2 — scientific source/data pipeline | BLOCKED |
| Phase 3 — app engineering, offline और performance | PARTIAL |
| Phase 4 — bounded navigation | DONE |
| Phase 4.1 — stockroom/equipment review | IN PROGRESS |
| Phase 5 — real 3D workbench | NOT STARTED |
| Phase 6 — advanced simulation/research | NOT STARTED |

## 4. अगला software task

पहले #650 का parity और stockroom result verify करना। उसके बाद केवल उन variables के लिए source-backed expected-range registry बनानी है जिनका qualified source और exact variable/unit match उपलब्ध है। अनुमान से physical range, silent unit conversion या automatic rejection नहीं जोड़ना है।

## 5. अलग owner-run pending काम
- वास्तविक Android phone पर Phase 3 PWA acceptance; Chromium CI वास्तविक handset test नहीं है।
- KIT-052 की physical construction/tube fit, qualified Physics review और independent lab-safety review।
