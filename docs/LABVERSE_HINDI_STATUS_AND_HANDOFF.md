# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

## 2026-12-17 — GitHub Pages deployment failure की जाँच और सुधार

- **Failed deployment:** [Pages workflow run #1](https://github.com/snchat78-svg/LabVerse/actions/runs/50057204994), commit `5ebed298d0baf5a417025274146632d43c3a9d7e`। Chromium installation पर workflow fail हुआ।
- **कारण 1:** `ubuntu-latest` runner Ubuntu 26.04 पर चला, लेकिन pinned Playwright 1.56.1 वहाँ Chromium dependencies install नहीं कर पाया। Error: `Playwright does not support chromium on ubuntu26.04-x64`।
- **कारण 2:** Vite build repository-root `dist/` में बनता है (`app/vite.config.ts` में `outDir: ../dist`), जबकि workflow `app/dist` को upload कर रहा था। केवल runner ठीक करने से PWA publish नहीं होती।
- **सुधार:** runner `ubuntu-24.04` पर pin; static dashboard को `../dist/dashboard` में copy; GitHub Pages artifact में root `dist` upload; नया Pages workflow contract test React CI में जोड़ा।
- **नई regression test:** `app/tests/pages-workflow-contract.mjs`; npm command `npm run test:pages-workflow`; app CI trigger अब Pages workflow edits को भी पकड़ता है।
- **सुधार commit के exact-head CI:** अभी PENDING। पुराने #583 और #322 pre-fix commit पर सफल थे; उन्हें नए fix का प्रमाण न मानें।
- **PWA deployed नहीं मानी जाएगी:** Failed run Chromium step के बाद रुका; PWA acceptance, artifact upload और deployment steps SKIPPED रहे। Pages setting और live URL अभी verify नहीं।
- **Android handset test:** NOT RUN। Native APK, वास्तविक 3D apparatus और full scientific runtime अभी उपलब्ध/verified नहीं माने जाएँ।
- **Phase स्थिति अपरिवर्तित:** 1.1 IN PROGRESS; 2 BLOCKED; 3 PARTIAL; 4 navigation DONE; 4.1 IN PROGRESS; 5–6 NOT STARTED।
- **अगला एकमात्र काम:** नए commit का exact-main React CI पास verify करना, फिर Pages workflow को `main` से manual rerun करना। इसके बाद root PWA और `/dashboard/` route जाँचकर Android checklist चलानी है।

विस्तृत रिपोर्ट: [Phase 3 deployment failure analysis और fix](PHASE_3_PAGES_DEPLOYMENT_FAILURE_AND_FIX_2026_12_17.md)。

---

---

---


**अंतिम अद्यतन:** 17 दिसंबर 2026  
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

- **CI में जाँचा गया application/code baseline:** [`3c5228ac33cae6ba8978a27f080e381e6994fbdb`](https://github.com/snchat78-svg/LabVerse/commit/3c5228ac33cae6ba8978a27f080e381e6994fbdb)।
- **नवीनतम React App CI:** [Actions #576 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49811196772), इसी commit पर।
- **नवीनतम Scientific Source Data CI:** [Actions #315 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/49811196707), इसी commit पर।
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

**Phase 3 — वर्तमान React PWA को GitHub Pages पर उपलब्ध कराना, फिर वास्तविक Android field test करना।**

जाँच में पता चला कि पुराना Pages workflow केवल पुराने static `dashboard/` को publish करता था, जबकि Android checklist को React PWA चाहिए जिसमें Observation Notebook, Virtual Experiment Lab और Research Studio के offline drafts मौजूद हैं।

इस सत्र में workflow ठीक किया गया है:
- React PWA `app/` की pinned dependencies, TypeScript, canonical subject-data, production build और bundle-budget checks चलेंगे।
- Chromium के साथ PWA browser acceptance test चलेगा।
- React PWA site root पर publish होगी: `https://snchat78-svg.github.io/LabVerse/`
- पुराना static dashboard सुरक्षित रहेगा: `https://snchat78-svg.github.io/LabVerse/dashboard/`

**यह अभी live/deployed नहीं है।** अगला एकमात्र कदम:
1. [Repository Settings → Pages](https://github.com/snchat78-svg/LabVerse/settings/pages) खोलकर **Source = GitHub Actions** चुनें।
2. [GitHub Actions](https://github.com/snchat78-svg/LabVerse/actions) में **Deploy LabVerse PWA and static dashboard** चुनें और branch `main` से **Run workflow** करें।
3. Workflow SUCCESS और HTTPS URL मिलने के बाद ही Android फोन पर field checklist चलाएँ: [हिन्दी Android PWA checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md)।

जब तक असली handset के परिणाम नहीं मिलते, Phase 3 **PARTIAL** रहेगा। CI/Chromium को Android फोन का परीक्षण न मानें।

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

- पता लगाया कि पुराना GitHub Pages workflow React PWA के बजाय केवल static dashboard publish करता था।
- Workflow को बदला: React PWA build, TypeScript/data/build/bundle checks, PWA browser acceptance और Pages artifact में React app root पर + पुराना dashboard `/dashboard/` पर।
- Publishing guide, roadmap, phase state, work log, active handoff और Hindi Android checklist का precondition अद्यतन किया।
- **अभी deployment नहीं हुआ:** GitHub Pages source setting और manual workflow run शेष हैं। कोई live URL या physical Android result नहीं बनाया गया।
- अगला कदम: Pages source को GitHub Actions चुनकर deployment चलाना; सफल URL मिलने पर वास्तविक Android checklist पूरी करना।

---
