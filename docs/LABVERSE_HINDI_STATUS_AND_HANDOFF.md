# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

**अंतिम अद्यतन:** 16 दिसंबर 2026  
**रिपॉजिटरी:** `snchat78-svg/LabVerse`  
**अनिवार्य शाखा:** `main`  
**उद्देश्य:** बातचीत अटकने या नई बातचीत शुरू होने पर इसी फ़ाइल से काम आगे बढ़ाना। पुराने पूरे हो चुके काम को दोबारा शुरू नहीं करना।

## 1. अभी का वास्तविक निष्कर्ष

LabVerse का React app आधार, तीनों विषयों का navigation/catalogue, कई Physics student-input worksheets, Observation Notebook, Research Studio के local drafts, Virtual Experiment Lab के catalogue-candidate drafts, PWA offline shell और automated testing विकसित/जाँचे जा चुके हैं।

लेकिन यह अभी पूर्ण 3D Virtual Science Lab नहीं है। वास्तविक 3D apparatus manipulation, वैज्ञानिक नियमों पर आधारित पूर्ण live simulation और advanced research workflow अभी शेष हैं। Browser में सफल परीक्षण को असली Android या वैज्ञानिक मान्यता का प्रमाण न माना जाए।

## APK और App की भाषा — स्थायी नियम

- Learner-facing App/PWA interface और भविष्य में बनने वाले APK की भाषा **English ही रहेगी**। Navigation, buttons, labels, error messages, offline notice और install metadata English होंगे; device locale के आधार पर अपने-आप Hindi switch नहीं होगा।
- Hindi केवल GitHub handoff, roadmap, work log और engineering documentation में इस्तेमाल होगी।
- Requirement: [FR-20 / English application language decision](PHASE_3_ENGLISH_UI_LANGUAGE_CONTRACT_2026_12_16.md)। Native Android APK build pipeline इस repository में अभी उपलब्ध नहीं है; इसे बना हुआ न बताएं।

## 2. नवीनतम सत्यापित स्थिति

- **सत्यापित code baseline:** `84738f4e5616a5241c22e795ea741703d00722bf`
- **नवीनतम React App CI:** [Actions #568 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49741433216), exact head यही code baseline।
- **नवीनतम Scientific Source Data CI:** [Actions #309 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49741433364), exact head यही code baseline।
- Browser smoke: **85 groups**; static dashboard ↔ React parity: **16 groups**।
- Stockroom: **515 unique inventory IDs** और **515/515 cabinet memberships** जाँचे गए। इसका अर्थ वास्तविक उपकरणों का भौतिक stock सत्यापित होना नहीं है।
- Notebook, Virtual Experiment Lab candidate draft और Research Studio draft के offline save/reload/restore के exact-head browser tests सफल हैं।
- **असली Android फोन पर field test अभी नहीं हुआ है।** कोई device result, APK validation या native Android lifecycle pass दावा नहीं किया गया है।

## 3. Roadmap Phase स्थिति

| चरण | स्थिति | अर्थ |
|---|---|---|
| Phase 1.1 — स्रोत और उपकरण प्रमाण | IN PROGRESS | Biology मूल दस्तावेज सहित बाहरी प्रमाण शेष |
| Phase 2 — Scientific source/data pipeline | BLOCKED | आवश्यक source/evidence/rights gates खुले हैं |
| Phase 3 — App engineering, offline और performance | PARTIAL | browser work सफल; physical Android acceptance शेष |
| Phase 4 — सीमित workspace navigation | DONE | केवल निर्धारित navigation scope पूरा |
| Phase 4.1 — Stockroom और equipment review | IN PROGRESS | विशेषज्ञ निर्णय शेष |
| Phase 5 — वास्तविक 3D workbench | NOT STARTED | अभी शुरू न करें |
| Phase 6 — advanced scientific simulation/research | NOT STARTED | अभी शुरू न करें |

## 4. इस समय का एकमात्र अगला कार्य

**Phase 3 — असली Android फोन पर PWA field acceptance चलाना।**

इसके लिए हिन्दी checklist:
[ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md)

मूल checklist:
[ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_2026_12_16.md](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_2026_12_16.md)

फोन पर ये वास्तविक परिणाम दर्ज करने हैं:
1. फोन का model, Android version, browser version और deployed Git commit SHA।
2. PWA install/open और Physics, Chemistry, Biology navigation।
3. Notebook में test reading save करके Airplane mode में reload के बाद वही reading वापस मिलना।
4. Virtual Experiment Lab का Vernier candidate placeholder और उसका source/instance ID सुरक्षित मिलना।
5. Chemistry में Physics draft न दिखना।
6. Biology Research Studio draft वापस मिलना और safety-review disclaimer बने रहना।
7. Offline/online banner, app relaunch, screen lock/background cycle और drafts की continuity।
8. Cold, warm, offline launch तथा subject/Analysis readiness के पाँच-पाँच manual samples।

**सीमा:** यह चरण वास्तविक handset के बिना पूरा घोषित नहीं किया जा सकता। Synthetic Chromium test Android WebView, native APK, low-memory process recreation या cloud backup का विकल्प नहीं है। LocalStorage device/browser-local है।

## 5. खुले हुए बाद के कार्य — अभी शुरू नहीं करने हैं

- Phase 1.1: registered Biology kit का पूरा मूल दस्तावेज किसी नए अधिकृत route से प्राप्त कर bytes और SHA-256 सत्यापित करना; पुराने असफल route को बिना नई वजह फिर से न दोहराना।
- Phase 4.1: ALIGNMENT, LIQUID_TRANSFER, DATA_RECORDING और SAMPLE_CONTAINER पर योग्य Physics/Biology reviewers के निर्णय लेना।
- Phase 2: आवश्यक source authentication, rights और review dependencies पूरी होने पर ही आगे बढ़ना।
- Phase 5: खाली 3D bench, original/licensed apparatus assets, placement, movement, rotation, touch controls और low-end fallback।
- Phase 6: नियम-आधारित Physics, Chemistry, Biology simulation; observation events; analysis; uncertainty; provenance और reproducible research।

Phase 5/6 को केवल आकर्षक UI या animation के आधार पर पूरा घोषित न करें। Scientific output deterministic, testable और reviewed होना चाहिए।

## 6. हर नई बातचीत/सत्र के लिए अनिवार्य नियम

1. सबसे पहले यह फ़ाइल, `docs/ACTIVE_HANDOFF.md`, `docs/ROADMAP.md`, `docs/PHASE_STATE.md` और `docs/WORK_LOG.md` पढ़ें।
2. GitHub की वर्तमान `main` HEAD, हाल के commits और exact-head CI देखें। इस फ़ाइल के पुराने SHA को वर्तमान HEAD मानकर न चलें।
3. इस फ़ाइल में दर्ज **एकमात्र अगले कार्य** से शुरू करें। पूरा हो चुका कार्य दोबारा न करें।
4. पुराने failed CI को छिपाएँ नहीं; failure का कारण ठीक करके नए exact-head CI से ही pass घोषित करें।
5. जिस जाँच को वास्तव में नहीं चलाया, उसे NOT RUN लिखें। अनुमानित परिणाम/माप न बनाएं।
6. हर verified work unit के बाद implementation/test/report, `PHASE_STATE.md`, `WORK_LOG.md`, `ACTIVE_HANDOFF.md` और जरूरत के अनुसार `ROADMAP.md`/README अद्यतन करें।
7. हिन्दी में इस handoff को भी अपडेट करें: क्या पूरा हुआ, क्या बाकी है, कौन-सा प्रमाण/commit/CI है, और अगला केवल एक कार्य क्या है।
8. जब कोई नया सत्र शुरू हो, chat history पर निर्भर रहने के बजाय GitHub के नवीनतम दस्तावेज़ और code evidence को authoritative मानें।
9. हमेशा `main` branch पर काम करें; कोई phase skip न करें; किसी काम को केवल चर्चा या दस्तावेज़ लिखने से implementation complete न मानें।

## 7. इस सत्र का परिणाम

- हिन्दी में यह स्थायी कार्य-स्थिति/handoff फ़ाइल बनाई गई।
- Android field acceptance checklist का हिन्दी रूप बनाया गया।
- मौजूदा phase status नहीं बदला गया; कोई physical Android test fabricated नहीं किया गया।
- अगला काम: ऊपर दिए गए हिन्दी Android checklist को वास्तविक फोन पर चलाकर observed परिणाम दर्ज करना।

---
