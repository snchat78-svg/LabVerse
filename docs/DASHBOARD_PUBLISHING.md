# Publish the LabVerse PWA and static dashboard with GitHub Pages

## 2026-12-17 — verification note

- The latest tested application/code baseline `3c5228ac33cae6ba8978a27f080e381e6994fbdb` passed React app checks [#576](https://github.com/snchat78-svg/LabVerse/actions/runs/49811196772) and scientific source-data integrity [#315](https://github.com/snchat78-svg/LabVerse/actions/runs/49811196707). The subsequent 17 December commits updated documentation/handoff files only; no application source, test code or workflow YAML changed. No separate CI run was returned for the latest documentation-only head.
- These checks do not publish the Pages site. The manual deployment workflow has not been run/verified in this session; current Pages Source and the live HTTPS URL remain unverified.
- After selecting GitHub Actions under Settings → Pages, run the deployment workflow on `main`. Only then use the HTTPS URL and start the physical Android checklist.

---


**Primary learner-facing site:** the React + TypeScript PWA in `app/`.  
**Preserved static prototype:** published separately at `/dashboard/`.  
**Hosting:** GitHub Pages; no paid API or application backend is required for this static deployment.

## One-time GitHub Pages setup

1. Open [LabVerse → Settings → Pages](https://github.com/snchat78-svg/LabVerse/settings/pages).
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Open [GitHub Actions](https://github.com/snchat78-svg/LabVerse/actions).
4. Select **Deploy LabVerse PWA and static dashboard**.
5. Select branch `main` and choose **Run workflow**.
6. Wait for the deployment workflow to complete successfully. Only then use the published address.

## Published routes

- Main React PWA: `https://snchat78-svg.github.io/LabVerse/`
- Preserved static dashboard: `https://snchat78-svg.github.io/LabVerse/dashboard/`

The Vite app uses relative asset paths, and the PWA manifest and service-worker registration are relative to the project-site root. The deploy workflow builds `app/`, runs TypeScript, canonical subject-data, production build, bundle-budget and PWA browser acceptance checks, then uploads `app/dist`. It copies the existing `dashboard/` into the artifact's `dashboard/` subdirectory so the older prototype is not lost.

## Deployment status and limitations

- The repository previously reported GitHub Pages disabled (`has_pages: false`); no live URL should be assumed until the one-time setting is enabled and the workflow succeeds.
- The deployment workflow is manual-dispatch only. After future changes to the React app, run it again from Actions on `main`.
- The app and future APK learner-facing UI must remain **English**. Hindi is reserved for project documentation and handoff.
- This publishes an installable web PWA, **not a native Android APK**. The repository still has no native Android/Capacitor build pipeline.
- Notebook, Workbench and Research Studio drafts remain local to the browser/device. This deployment does not add cloud sync, account backup or multi-device recovery.
- A successful GitHub Pages deployment is only the prerequisite for physical-device testing. It does not prove Android installation, offline process recovery, battery behaviour or handset performance.

## Next acceptance step

After the workflow exposes the main PWA URL, use [the Android PWA field checklist](ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md) on a real handset. Record the actual device/browser/build and observed results. Do not mark the physical-device gate complete from GitHub Actions or synthetic Chromium tests.
