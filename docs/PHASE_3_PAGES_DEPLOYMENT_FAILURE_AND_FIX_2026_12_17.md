# Phase 3 — GitHub Pages deployment failure analysis and correction (2026-12-17)

## Observed deployment run

- Failed deployment attempt: [Pages workflow run #1](https://github.com/snchat78-svg/LabVerse/actions/runs/50057204994), triggered by `workflow_dispatch` on commit `5ebed298d0baf5a417025274146632d43c3a9d7e`.
- Job `deploy` failed at step 9, **Install Chromium for PWA acceptance**. The log says the runner OS was not officially supported, Playwright attempted an Ubuntu 26.04 fallback, then failed with `Playwright does not support chromium on ubuntu26.04-x64` (Playwright pinned at 1.56.1).
- Steps that passed before failure: checkout, Node 24, `npm ci`, TypeScript, generated subject-data validation, production Vite build and bundle budget. Production build wrote `../dist/index.html`.
- The preview, PWA browser acceptance, artifact upload and deployment steps were skipped. Therefore this run did not publish a new PWA.

## Second deployment defect found by source inspection

- `app/vite.config.ts` sets production `outDir` to `../dist`, i.e. repository-root `dist/`.
- The old deployment workflow created/copied the static dashboard into `app/dist/dashboard` because shell steps use `working-directory: app`, then uploaded `app/dist`. That path did not contain the generated root-level React PWA build.
- Fixing only the runner would therefore still risk publishing the wrong artifact.

## Implemented correction

- Pin the Pages deployment job to `ubuntu-24.04`, matching the already passing React app CI runner.
- Copy the preserved static dashboard into `../dist/dashboard`, alongside the React PWA generated in `../dist`.
- Upload repository-root `dist` with `actions/upload-pages-artifact@v3`.
- Add `app/tests/pages-workflow-contract.mjs` to assert the supported runner, Vite output path, dashboard copy destination and Pages artifact path.
- Add `npm run test:pages-workflow` and run it in the React app CI.
- Add the Pages workflow to the React app CI path filters so future deployment-workflow edits execute this contract test.

## Verification status

- Code, workflow and regression-test corrections were committed to `main` as [`da5763498dd82125665f285b8afee256ebbbd484`](https://github.com/snchat78-svg/LabVerse/commit/da5763498dd82125665f285b8afee256ebbbd484); exact-head React CI is still in progress, while source-data CI #323 is SUCCESS.
- Existing app and source-data CI at pre-fix commit `5ebed298d0baf5a417025274146632d43c3a9d7e` both passed (#583 and #322), but they do not validate these new corrections.
- The failed Pages run did not reach `actions/configure-pages`, artifact upload or deployment. GitHub Pages configuration and live deployment URL remain unverified.
- No Android handset acceptance, native APK, 3D apparatus, or full scientific runtime is claimed.

## Fixed roadmap position and next step

Phase 1.1 IN PROGRESS; Phase 2 BLOCKED; Phase 3 PARTIAL; bounded Phase 4 navigation DONE; Phase 4.1 IN PROGRESS; Phases 5–6 NOT STARTED.

**Next exact task:** inspect exact-main React app CI for the correction commit and confirm the new Pages contract test passes. Then run the manual Pages workflow again on `main`; verify the deployed PWA root and preserved `/dashboard/` route before starting the real Android handset checklist.
