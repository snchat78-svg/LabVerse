# LabVerse — Android PWA field acceptance checklist

**Prepared:** 16 December 2026  
**Purpose:** physical-device verification of the browser-local offline workflows.  
**Status:** checklist prepared; **not yet run on a physical Android device**.

## Preconditions

1. Deploy the current verified LabVerse main-branch build to its normal HTTPS origin. Record the deployed commit SHA and confirm it is at least as new as the commit whose offline PWA workflow passed.
2. Use a physical Android handset and its normal Chrome-based browser. Record handset model, Android version, browser version, display size and available free storage.
3. Start with network access enabled. Open the production site, wait for the dashboard to finish loading, and wait for the service worker to be ready. Install it as a home-screen app using the browser's install / add-to-home-screen flow.
4. Open the installed home-screen app once online. Visit Physics, Chemistry and Biology, then open the Notebook, Virtual Experiment Lab and Research Studio workspaces once so their chunks have been fetched before the offline run.
5. Do not clear site storage, uninstall the PWA or use private/incognito mode during this test. Those actions can erase browser-local drafts.

## Device and build record

| Field | Observed value |
|---|---|
| Test date/time | |
| Device model | |
| Android version/build | |
| Browser name/version | |
| Installed as home-screen PWA? | |
| Deployed HTTPS origin | |
| Deployed Git commit SHA | |
| Free storage before test | |
| Network type before test | |

## Offline acceptance

| ID | Action | Expected result | Pass/Fail and notes |
|---|---|---|---|
| A1 | Open the installed LabVerse app while online; verify dashboard and all three subject directions. | Dashboard opens without layout breakage. | |
| A2 | Open Physics → Scientific Analysis → Observation Notebook. Add a clearly labelled test-only raw reading, for example label “FIELD-OFFLINE-NOTE”, value “15.2”, unit “cm”. Wait for the local-save status. | Reading appears and the UI says it is saved on this device. | |
| A3 | Open Physics → Virtual Experiment Lab. Search for Vernier caliper and add it as a candidate placeholder. Wait for the save status. | One candidate placeholder appears with its catalogue source ID; it is still clearly labelled as a placeholder. | |
| A4 | Open Research Studio in Biology. Enter a test-only research question and wait for the locally-saved status. | Draft is saved locally; safety review remains explicitly not reviewed / pending and no experiment approval is implied. | |
| A5 | Enable Airplane mode and confirm Wi-Fi/mobile data are actually disabled. Swipe the installed app away from Recents, then relaunch it from the home-screen icon. | App shell opens offline; the offline banner is visible; no network-dependent login is required for these local drafts. | |
| A6 | In the relaunched offline app, reopen Physics → Scientific Analysis → Observation Notebook. | The exact test-only reading is restored with the same value and unit. | |
| A7 | Reopen Physics → Virtual Experiment Lab. | Vernier candidate placeholder is restored; its source item identity and displayed instance count remain correct. | |
| A8 | Open Chemistry → Virtual Experiment Lab. | Chemistry does not display the Physics workbench draft. | |
| A9 | Open Biology → Research Studio. | The exact research question is restored. The safety-review boundary remains visible; draft text is not treated as an approved protocol. | |
| A10 | Navigate back to the dashboard and open each subject while still offline. | Physics, Chemistry and Biology catalogue shells open from the cached app without a network error. | |
| A11 | Restore Wi-Fi/mobile data. Wait for the connection state to update, then enable Airplane mode once more. | Offline banner disappears when online and reappears when offline; saved local drafts remain intact. | |
| A12 | Repeat a normal close/reopen and screen-lock/background cycle without clearing app data. | Local drafts remain available after the browser/app lifecycle transition. | |

## Startup and responsiveness observations

Use the same physical handset and record five samples for each measure. Use a stopwatch consistently; these are manual field observations, not browser lab metrics.

| Measure | Sample 1 | Sample 2 | Sample 3 | Sample 4 | Sample 5 |
|---|---:|---:|---:|---:|---:|
| Cold launch to usable dashboard (seconds) | | | | | |
| Warm relaunch to usable dashboard (seconds) | | | | | |
| Offline relaunch to usable dashboard (seconds) | | | | | |
| Physics catalogue usable after tap (seconds) | | | | | |
| Scientific Analysis usable after tap (seconds) | | | | | |

Record any dropped frames, blank views, delayed controls, horizontal overflow, browser error pages, lost drafts, or unusually high device heating/battery drain in the notes below.

## Final observations

| Check | Result / notes |
|---|---|
| Notebook offline save and restore | |
| Workbench draft offline save and restore | |
| Workbench subject isolation | |
| Research Studio offline save and restore | |
| Offline banner / online recovery | |
| Offline subject navigation | |
| Screen lock / background / relaunch | |
| Visual layout and touch usability | |
| Performance issues | |
| Any data loss or unexpected behaviour | |

## Interpretation limits

- This checklist is a field protocol, not a completed device test. Fill it only after observing a real physical device.
- A passing browser PWA test does not prove Android WebView, native APK, native background-process resume, low-memory process recreation or cloud backup.
- The current workbench stores catalogue candidate identity only. It does not verify a 3D model, physical apparatus setup or simulated scientific result.
- Research Studio stores planning notes only. A user-entered safety status is not qualified safety approval.
- Notebook, Workbench and Research Studio drafts are browser-local. They are not cloud-synced. Clearing site data or uninstalling the app can remove them; export important records where an export function exists.
- Do not enter real personal, patient, student-identifying or confidential information in test drafts.

## Roadmap completion gate

Keep “Offline operation and low-end Android performance” open until the observed device record, offline persistence checks, lifecycle checks and performance samples are reviewed. Attach any screenshots only after removing personal or confidential information. Do not mark the gate complete from the synthetic Chromium Actions workflow alone.
