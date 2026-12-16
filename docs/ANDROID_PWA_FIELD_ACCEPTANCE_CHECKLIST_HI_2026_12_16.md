# LabVerse — Android PWA की हिन्दी जाँच-सूची

**तैयार:** 16 दिसंबर 2026  
**उद्देश्य:** असली Android मोबाइल पर LabVerse के offline और local-draft workflows की जाँच।  
**वर्तमान स्थिति:** सूची तैयार है; वास्तविक फोन पर परीक्षण अभी नहीं हुआ है।

## 1. जाँच से पहले की तैयारी

1. पहले [Pages publishing guide](DASHBOARD_PUBLISHING.md) के अनुसार repository Settings → Pages में Source = GitHub Actions चुनें और Actions में `Deploy LabVerse PWA and static dashboard` को `main` branch से चलाएँ। Workflow SUCCESS होने के बाद मुख्य React PWA `https://snchat78-svg.github.io/LabVerse/` पर खुलेगी। यही React PWA जाँचें; पुराना static prototype `/dashboard/` पर है। deployed commit SHA लिखें और सुनिश्चित करें कि वह सफल offline PWA test वाले commit जितना नया या उससे नया है।
2. वास्तविक Android फोन और सामान्य Chrome-based browser इस्तेमाल करें। फोन model, Android version, browser version, display size और उपलब्ध storage लिखें।
3. Internet चालू रखें। LabVerse website खोलें और dashboard पूरी तरह load होने दें। Service worker ready होने के बाद browser के Install / Add to Home screen विकल्प से PWA install करें।
4. Home-screen icon से installed app एक बार online खोलें। Physics, Chemistry और Biology खोलें। Notebook, Virtual Experiment Lab और Research Studio भी एक बार खोलें ताकि उनके app chunks पहले load हो जाएँ।
5. जाँच के दौरान site storage clear न करें, PWA uninstall न करें और Incognito mode इस्तेमाल न करें। ऐसा करने से local drafts मिट सकते हैं।

## 2. फोन और build का विवरण

| विवरण | वास्तविक मान लिखें |
|---|---|
| परीक्षण की तारीख/समय | |
| फोन का model | |
| Android version/build | |
| Browser और version | |
| Home-screen PWA के रूप में install? | |
| Deployed HTTPS address | |
| Deployed Git commit SHA | |
| परीक्षण से पहले खाली storage | |
| परीक्षण से पहले network प्रकार | |

## 3. Online और Offline जाँच

| ID | क्या करना है | अपेक्षित परिणाम | Pass/Fail और टिप्पणी |
|---|---|---|---|
| A1 | Installed LabVerse app online खोलें और dashboard तथा तीनों विषय खोलें। | Dashboard सही खुले; layout न टूटे। | |
| A2 | Physics → Scientific Analysis → Observation Notebook खोलें। केवल test के लिए एक raw reading जोड़ें: label `FIELD-OFFLINE-NOTE`, value `15.2`, unit `cm`। Local-save status आने दें। | Reading दिखाई दे और UI बताए कि डेटा इसी device पर save है। | |
| A3 | Physics → Virtual Experiment Lab खोलें। Vernier caliper खोजें और candidate placeholder जोड़ें। Save status आने दें। | एक candidate placeholder दिखे; catalogue source ID स्पष्ट रहे और placeholder को वास्तविक apparatus न बताया जाए। | |
| A4 | Biology में Research Studio खोलें। एक test-only research question लिखें और locally-saved status आने दें। | Draft स्थानीय रूप से save हो; safety review स्पष्ट रूप से pending/not reviewed रहे। | |
| A5 | Airplane mode चालू करें और पुष्टि करें कि Wi-Fi तथा mobile data बंद हैं। App को Recent Apps से swipe करके बंद करें और home-screen icon से फिर खोलें। | App shell offline खुले; offline banner दिखे; इन local drafts के लिए network login आवश्यक न हो। | |
| A6 | Offline रहते Physics → Scientific Analysis → Observation Notebook खोलें। | वही test reading, वही value और unit वापस मिलें। | |
| A7 | Physics → Virtual Experiment Lab खोलें। | Vernier candidate placeholder वापस मिले; source item identity और instance count वही रहें। | |
| A8 | Chemistry → Virtual Experiment Lab खोलें। | Chemistry में Physics वाला workbench draft न दिखे। | |
| A9 | Biology → Research Studio खोलें। | वही research question वापस मिले। Safety-review pending की सूचना भी बनी रहे; draft को approved protocol न माना जाए। | |
| A10 | Dashboard पर लौटकर offline रहते Physics, Chemistry और Biology तीनों खोलें। | तीनों subject catalogue shells बिना network error के खुलें। | |
| A11 | Wi-Fi/mobile data वापस चालू करें। Connection status बदलने दें। फिर एक बार Airplane mode चालू करें। | Online होने पर offline banner हटे और offline होने पर वापस दिखे; drafts सुरक्षित रहें। | |
| A12 | App को सामान्य तरीके से बंद/खोलें और screen-lock/background cycle करें। Site data clear न करें। | Browser/app lifecycle के बाद local drafts उपलब्ध रहें। | |

## 4. Startup और responsiveness की पाँच-पाँच जाँच

एक ही वास्तविक फोन पर हर माप के पाँच sample लिखें। Stopwatch एक ही तरीके से चलाएँ। ये manual field observations हैं, browser laboratory metrics नहीं।

| माप | नमूना 1 | नमूना 2 | नमूना 3 | नमूना 4 | नमूना 5 |
|---|---:|---:|---:|---:|---:|
| Cold launch से dashboard उपयोग योग्य होने तक (सेकंड) | | | | | |
| Warm relaunch से dashboard उपयोग योग्य होने तक (सेकंड) | | | | | |
| Offline relaunch से dashboard उपयोग योग्य होने तक (सेकंड) | | | | | |
| Physics catalogue tap के बाद उपयोग योग्य होने तक (सेकंड) | | | | | |
| Scientific Analysis tap के बाद उपयोग योग्य होने तक (सेकंड) | | | | | |

अगर frame drop, blank screen, देर से काम करते controls, horizontal overflow, browser error, draft loss, असामान्य heating या battery drain हो तो टिप्पणी में लिखें।

## 5. अंतिम परिणाम दर्ज करें

| जाँच | वास्तविक परिणाम/टिप्पणी |
|---|---|
| Notebook offline save और restore | |
| Workbench draft offline save और restore | |
| Workbench subject isolation | |
| Research Studio offline save और restore | |
| Offline banner और online recovery | |
| Offline subject navigation | |
| Screen lock/background/relaunch | |
| Layout और touch usability | |
| Performance की समस्या | |
| कोई data loss या unexpected व्यवहार | |

हर जाँच को केवल वास्तविक observation के आधार पर PASS, FAIL या NOT RUN लिखें। खाली परिणाम को PASS न मानें। Failure होने पर उसका चरण, दोहराने के steps और सम्भव हो तो निजी जानकारी हटाया हुआ screenshot दर्ज करें।

## 6. परीक्षण की सीमाएँ और सावधानियाँ

- यह checklist एक field procedure है, completed device test नहीं। इसे वास्तविक फोन पर जाँच के बाद ही भरें।
- Synthetic Chromium PWA test से Android WebView, native APK, native background resume, low-memory process recreation या cloud backup सिद्ध नहीं होते।
- अभी Workbench में catalogue candidate identity सुरक्षित होती है; इससे 3D model, वास्तविक apparatus setup या scientific simulation result सत्यापित नहीं होता।
- Research Studio planning notes रखता है। User द्वारा चुना गया safety status किसी योग्य व्यक्ति की safety approval नहीं है।
- Notebook, Workbench और Research Studio drafts browser/device-local हैं; cloud sync नहीं है। Site data clear या app uninstall करने पर drafts हट सकते हैं। जहाँ export सुविधा हो वहाँ जरूरी records export करें।
- Test drafts में असली निजी, छात्र-पहचान या गोपनीय जानकारी न लिखें।

## 7. Roadmap में इस gate को कब बंद करना है?

“Offline operation and low-end Android performance” को तब तक खुला रखें जब तक वास्तविक फोन का विवरण, install, offline persistence, subject isolation, lifecycle और responsiveness के observed परिणाम दर्ज होकर review न हो जाएँ। Synthetic browser Actions के आधार पर इस gate को DONE न करें।

**अगला कदम:** भरी हुई जाँच-सूची के वास्तविक परिणाम GitHub handoff में दर्ज करें। किसी repeatable defect पर ही targeted code fix और regression test करें।
