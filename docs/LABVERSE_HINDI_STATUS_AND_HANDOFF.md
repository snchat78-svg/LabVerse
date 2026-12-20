# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

**अंतिम अद्यतन:** 20 दिसंबर 2026  
**रिपॉजिटरी:** snchat78-svg/LabVerse  
**शाखा:** main  
**नवीनतम code commit:** 0c4fe1fd529a0305709b5907d5bfd583b932c610

## 1. इस बार का वास्तविक काम

Research Studio में schema v3 paired X–Y raw dataset पहले जोड़ा गया था। अब उसके ऊपर **Data Quality Review Engine** भी जोड़ा गया है।

- खाली, आधी भरी और गलत/non-finite numeric rows अलग-अलग गिनता है।
- 1.0 और 1 जैसे अलग text format वाली समान numeric X–Y जोड़ियों को duplicate review के लिए चिह्नित करता है।
- समान X पर अलग Y readings को संभावित repeated trials मानता है, गलती नहीं।
- कम-से-कम चार complete pairs और non-zero IQR होने पर X और Y पर generic 1.5×IQR outlier prompt देता है।
- Outlier prompt को error या गलत measurement का प्रमाण नहीं माना जाता। कोई raw reading delete या correct नहीं होती।
- कोई unit conversion या physical/domain-approved range अभी नहीं जोड़ी गई है। Scientific result, curve fit या experiment approval नहीं बनता।
- Quality panel केवल Research Studio खोलने पर lazy-load होता है, ताकि सामान्य lab startup bundle पर अनावश्यक भार न पड़े।

## 2. Regression fixes और CI

पिछले runs में failure के कारण जाँचकर ठीक किए गए:
- PWA test में schema v2 की पुरानी assertion को v3 किया।
- Incomplete/invalid rows मौजूद होने पर status अब NO_DATA की जगह ENTRY_ISSUES आता है।
- Zero-IQR test matcher को वास्तविक explanatory wording से मिलाया।
- Quality panel को lazy-load किया, क्योंकि startup + subject + task bundle path budget से 1,549 bytes अधिक था।
- Browser smoke में .protocol-readiness के ambiguous selector को मूल protocol checklist तक सीमित किया।

नया exact-head React App CI #646 अभी चल रहा है: https://github.com/snchat78-svg/LabVerse/actions/runs/50584102839
TypeScript, canonical subject-data verification और नए Research Data Quality unit tests pass हैं। Chromium installation के बाद बाकी build/bundle/PWA/smoke/parity/stockroom checks पूरे होने हैं। अभी पूर्ण app CI PASS का दावा नहीं है।

## 3. Roadmap की स्थायी स्थिति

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

केवल उन variables के लिए source-backed expected-range registry बनानी है जिनके लिए qualified reference उपलब्ध हो और variable/unit बिल्कुल match करें। अनुमान से physical range नहीं जोड़ना है। Unit conversion या automatic rejection नहीं करना है।

## 5. अलग owner-run pending काम
- वास्तविक Android फोन पर Phase 3 PWA acceptance।
- KIT-052 की physical construction/tube fit, qualified Physics review और independent lab-safety review।
