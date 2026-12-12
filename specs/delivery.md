# CI and same-origin hosting

This proposal covers delivery of the existing React profile and NestJS health
endpoint. Project listing/detail screens and data APIs remain separate scope.
Follow the [repository workflow](workflow.md).

## Decisions

| Decision | Proposal | Approval |
| --- | --- | --- |
| Project/root | One Vercel project, repository root | Pending Kiet |
| Services | `backend`: NestJS, root `backend`, entrypoint `src/main.ts`; `frontend`: Vite, root `frontend` | Pending Kiet |
| Public ingress | `/api` and `/api/*` to backend; every other path to frontend | Pending Kiet |
| Internal services/bindings | Zero internal-only services; zero bindings | Pending Kiet |
| Frontend deep link | Exact `/health` rewrite to `/index.html` inside frontend | Pending Kiet |
| Git Preview/access | Separate permission and protection/access confirmation | Pending Kiet |

Record the owner's decision and date here when received; do not infer approval
from an assignment or the existence of the proposal. The review artifacts are
[route/interaction notes](../designs/UX/hosting.md) and the
[JSON candidate](../designs/UX/vercel.proposed.json). Developer promotes the
approved bytes to root `vercel.json`, updates these decisions and the README,
and owns implementation and the PR. Changes to ingress require a new decision.

## Implementation and acceptance

| ID | Required result | Verification/evidence |
| --- | --- | --- |
| D1 | GitHub Actions runs on PRs targeting `main` and pushes to `main`. Stable proposed job/check name: `PPW CI`. | Inspect event filters and job name; attach run URL and exact tested commit. Keep this name stable once adopted. Kiet chooses required checks. |
| D2 | Node 24; `npm ci` using each app's lockfile; both builds and both test suites pass. | Install each app, build backend and frontend, run backend tests, run `npx playwright install --with-deps chromium` from frontend, then frontend tests. Both suites import `backend/dist`; browser preview also needs `frontend/dist`. |
| D3 | Root Vercel config implements the approved service/routing model. | Validate against the published JSON schema and record schema retrieval date; run `vercel dev` from root and record CLI version and readiness. |
| D4 | `/` loads the current profile with JS/CSS. | Browser smoke at the tested origin; check real asset URLs, status and content type; profile interaction checks in the UX notes. |
| D5 | Direct load and reload `/health` show a working health view. | Confirm address remains `/health`, loading/connected states and a same-origin `/api/health` request; exercise failure and Retry recovery. |
| D6 | API ownership remains with NestJS. | `/api/health`: 200 JSON `{"status":"ok"}`. `/api`, `/api/` and `/api/missing`: NestJS 404 JSON, never frontend HTML. Record headers and body. |
| D7 | Original local dev and build-preview flows still work. | Repeat README commands and existing test suites; preserve Vite proxy and prefix. Record any bootstrap/dev-command adjustment with the Vercel failure that required it. |
| D8 | One implementation PR targets `main`, with results tied to full candidate SHA. | Supply PR URL, full SHA, CI result and authorized Git Preview URL for that SHA. If Preview is unavailable or protected, state what was not verified. |

Do not change Vercel settings/integration, main protection, secrets, or production
deployment. Kiet owns approval, merge and release. A documentation candidate is
not evidence of a deployed application.

## Current evidence

Design baseline: `430ac63eaa129aa486969c65b4413e9c90dcfd6d`.
Source review confirms the exact `/health` route, relative fetch URL, NestJS
prefix, entrypoint and local proxy described above. The JSON candidate follows
the supplied prompt. All runtime, viewport, CI and Preview acceptance checks
remain pending Developer implementation and the relevant owner permissions.

On 12 December 2026, the design candidate passed validation against the live
`https://openapi.vercel.sh/vercel.json` schema using Python jsonschema 4.26.0.
Its parsed JSON equals the supplied prompt's JSON. Service roots, the selected
entrypoint and relative documentation links resolve; `git diff --check` passes.
These checks cover the review artifact, not D3's root Vercel runtime check.
