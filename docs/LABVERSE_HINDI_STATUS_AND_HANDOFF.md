# LabVerse — हिन्दी कार्य-स्थिति और अगला कदम

**अंतिम सत्यापन:** 18 दिसंबर 2026  
**रिपॉजिटरी:** [snchat78-svg/LabVerse](https://github.com/snchat78-svg/LabVerse)  
**कार्य शाखा:** `main`  
**लाइव PWA:** https://snchat78-svg.github.io/LabVerse/

## 1. अभी की वास्तविक स्थिति

- GitHub Pages पर React PWA deployment पूरा है: [Deploy workflow #2 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50060459581), deployed source commit `1b34a2c1faf9250d847d4f6c40c3c9466e292873`.
- मुख्य React PWA site root पर है। पुराना static dashboard `/dashboard/` पर सुरक्षित है।
- वर्तमान application/source-data परीक्षण head `bdee51126d12f142cfb2c97da91c655cc24e9f0d` है। React App CI [#586 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50222768324) और Scientific Source-Data CI [#325 — SUCCESS](https://github.com/snchat78-svg/LabVerse/actions/runs/50222768070) दोनों इसी exact head पर पास हैं।
- 18 दिसंबर की handoff/documentation commits में app source, tests या deployment workflow नहीं बदले गए। हर नई बातचीत में फिर भी live `main` HEAD और उसके बाद के CI को जाँचना है।
- मालिक की रिपोर्ट और screenshots के अनुसार PWA install हुई है और basic offline use काम कर रहा है। Android launcher icon दिखाई देता है। विस्तृत प्रमाण और सीमाएँ [Android field observation](PHASE_3_ANDROID_PWA_FIELD_OBSERVATION_2026_12_18.md) में हैं।

## 2. क्या पूरा है और क्या अभी प्रमाणित नहीं है?

| काम | स्थिति |
|---|---|
| React PWA का GitHub Pages deployment | पूरा; workflow #2 SUCCESS |
| मुख्य PWA और पुराना Dashboard दोनों artifact में | सत्यापित |
| वर्तमान main code/data CI | दोनों SUCCESS, exact tested head `bdee511` |
| Android पर PWA installation | USER-REPORTED PASS; launcher icon screenshot उपलब्ध |
| Basic offline use | USER-REPORTED PASS; कौन-से scenarios किए, यह अभी स्पष्ट नहीं |
| A1 dashboard/subject navigation | आंशिक प्रमाण |
| A2–A4 Notebook, Workbench और Research Studio local saves | NOT RUN / NOT EVIDENCED |
| A5–A12 offline restore, subject isolation, recovery और lifecycle | NOT RUN / NOT ITEMISED |
| पाँच-पाँच वास्तविक handset performance timings | NOT RUN |
| Native APK / cloud sync / वास्तविक 3D apparatus | उपलब्ध/सत्यापित नहीं |

सिर्फ browser CI या “offline काम कर रहा है” की सामान्य रिपोर्ट से पूर्ण Android acceptance PASS नहीं होगा। फोन का model, Android build, browser/version और timings अनुमान से नहीं भरने हैं।

## 3. Roadmap की निश्चित स्थिति — इसे न बदलें

| चरण | स्थिति | सीमा |
|---|---|---|
| Phase 1.1 — स्रोत और उपकरण प्रमाण | IN PROGRESS | मूल स्रोत और बाहरी प्रमाण शेष |
| Phase 2 — Scientific source/data pipeline | BLOCKED | source, rights और review dependencies खुली |
| Phase 3 — App engineering, offline और performance | PARTIAL | handset acceptance शेष |
| Phase 4 — सीमित workspace navigation | DONE | केवल स्वीकृत navigation scope पूरा |
| Phase 4.1 — Stockroom/equipment review | IN PROGRESS | योग्य Physics/Biology निर्णय शेष |
| Phase 5 — वास्तविक 3D workbench | NOT STARTED | prerequisites से पहले शुरू नहीं करना |
| Phase 6 — advanced simulation/research | NOT STARTED | Phase 5 और वैज्ञानिक gates से पहले शुरू नहीं करना |

Phase 1.1 में Biology kit के पूरे मूल दस्तावेज का प्रमाण अभी खुला है। Phase 4.1 में `ALIGNMENT`, `LIQUID_TRANSFER`, `DATA_RECORDING` और `SAMPLE_CONTAINER` पर योग्य reviewers के निर्णय शेष हैं। Phase 2 के source authentication, rights, hazard और qualified-review gates खुले हैं। पहले से दर्ज failed retrieval या सफल audit दोहराकर कृत्रिम progress नहीं बनानी है।

## 4. अभी का एकमात्र अगला कार्य — Android handset field acceptance

Deployment या PWA install दोबारा न करें। पहले से install हुई live PWA पर यह checklist चलाएँ:

[हिन्दी Android PWA जाँच-सूची](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md)

1. फोन model, Android version/build, Chrome-based browser/version, test date/time, उपलब्ध storage, live URL और deployed SHA दर्ज करें।
2. Online A2: Physics → Scientific Analysis → Observation Notebook में केवल test reading `FIELD-OFFLINE-NOTE`, value `15.2`, unit `cm` जोड़ें और local-save status देखें।
3. Online A3: Physics → Virtual Experiment Lab में Vernier caliper का candidate placeholder जोड़ें। इसे वास्तविक/verified apparatus न मानें।
4. Online A4: Biology → Research Studio में test-only research question save करें। Safety review pending/not reviewed ही रहना चाहिए।
5. इसके बाद checklist के A5–A12 क्रम से चलाएँ: Airplane mode, force-close/relaunch, तीनों drafts restore, Physics/Chemistry subject isolation, offline subject navigation, online/offline recovery, background/screen-lock और relaunch।
6. हर item को केवल वास्तविक परिणाम के आधार पर PASS / FAIL / NOT RUN लिखें। Cold startup, warm startup, offline startup, Physics catalogue और Scientific Analysis के पाँच-पाँच stopwatch samples लें।

**महत्वपूर्ण:** परीक्षण पूरा होने तक site data/cache साफ न करें, PWA uninstall न करें और Incognito न चलाएँ। Notebook, Workbench और Research Studio drafts device-local हैं; ऐसा करने से test data मिट सकता है। वास्तविक failure मिलने पर ही targeted code fix और regression test करें।

## 5. स्थायी product नियम

- विद्यार्थी को दिखने वाली App/PWA UI और भविष्य के APK की भाषा **English only** रहेगी। Hindi केवल GitHub documentation/handoff में होगी।
- अभी installable target PWA है; native APK build pipeline उपलब्ध नहीं है।
- Device-local drafts को cloud sync या multi-device backup न बताएं।
- आकर्षक animation या catalogue placeholder को वास्तविक 3D apparatus या वैज्ञानिक रूप से validated simulation न बताएं।

## 6. हर नई बातचीत का नियम

1. सबसे पहले यह फ़ाइल, `docs/ACTIVE_HANDOFF.md`, `docs/ROADMAP.md`, `docs/PHASE_STATE.md` और `docs/WORK_LOG.md` पढ़ें।
2. Live `main` HEAD, उसके बाद के commits और exact-head CI जाँचें। पुराने SHA को current HEAD न मानें।
3. ऊपर दर्ज एकमात्र अगले अधूरे task से शुरू करें। Deployment, CI tests या completed implementation बिना नई वजह दोबारा न करें।
4. जिस जाँच को चलाया नहीं, उसे NOT RUN लिखें। कोई माप, physical stock, source approval, safety approval या scientific result न गढ़ें।
5. हर verified work unit पर संबंधित report, phase state, work log, active handoff और इस हिन्दी handoff को अद्यतन करें।
6. हमेशा `main` पर काम करें। Roadmap के phase क्रम को न बदलें; Phase 2 या Phases 5–6 में prerequisites पूरे होने से पहले न जाएँ।

## 7. मुख्य continuity files

- [Active handoff](ACTIVE_HANDOFF.md)
- [Roadmap](ROADMAP.md)
- [Phase state](PHASE_STATE.md)
- [Work log](WORK_LOG.md)
- [Android field observation](PHASE_3_ANDROID_PWA_FIELD_OBSERVATION_2026_12_18.md)
- [Android field checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md)
- [Pages deployment failure/fix audit](PHASE_3_PAGES_DEPLOYMENT_FAILURE_AND_FIX_2026_12_17.md)

