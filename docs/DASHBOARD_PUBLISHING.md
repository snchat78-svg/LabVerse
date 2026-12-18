## 2026-12-18 — Latest deployment status

- GitHub Pages is configured with Source = **GitHub Actions** (confirmed by repository-owner screenshot).
- Successful current deployment: [run #2](https://github.com/snchat78-svg/LabVerse/actions/runs/50060459581), exact `main` source SHA `1b34a2c1faf9250d847d4f6c40c3c9466e292873`; all deployment steps passed.
- Public root PWA: https://snchat78-svg.github.io/LabVerse/ . Preserved static prototype: https://snchat78-svg.github.io/LabVerse/dashboard/ .
- Artifact `github-pages` was inspected: root PWA `index.html`, English manifest, service worker, built assets and `dashboard/index.html` are present.
- **Current gate:** deployment is complete; actual Android PWA field acceptance is still NOT RUN. Use `docs/ANDROID_PWA_FIELD_ACCEPTANCE_CHECKLIST_HI_2026_12_16.md`. This is a PWA deployment, not a native Android APK or cloud-sync release.

---

# Publish the LabVerse PWA and static dashboard with GitHub Pages

## 2026-12-17 — deployment failure and correction

- Manual deployment [run #1](https://github.com/snchat78-svg/LabVerse/actions/runs/50057204994) failed while installing Chromium. `ubuntu-latest` resolved to Ubuntu 26.04, which is unsupported by the pinned Playwright 1.56.1. Production build and bundle-budget checks passed; subsequent preview/acceptance/upload/deploy steps were skipped.
- The old workflow also targeted the wrong artifact directory: Vite writes to repository-root `dist/` (from `app/vite.config.ts`), not `app/dist`.
- Workflow correction: use `ubuntu-24.04`; preserve the legacy dashboard under `../dist/dashboard`; upload repository-root `dist`.
- Added a Pages workflow contract regression test to React app CI. Exact-head verification is pending.
- **Deployment status: NOT DEPLOYED by run #1.** The workflow did not reach Pages configuration, artifact upload or deploy. Do not treat the intended URL as live until a successful deployment run and direct URL check.

---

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
