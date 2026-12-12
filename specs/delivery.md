# CI and same-origin hosting

This implementation for PR review covers delivery of the existing React profile and NestJS health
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

On 12 December 2026, Kiet explicitly authorized continuing implementation to
produce a PR and reserved the final configuration decision for his PR check.
The table's pending approvals mean final approval, not a block on implementation.
Git Preview still requires separate permission. The review artifacts are
[route/interaction notes](../designs/UX/hosting.md) and the
[JSON candidate](../designs/UX/vercel.proposed.json). Root `vercel.json` implements
the same candidate for review; ingress and bindings are unchanged from it.
Developer owns implementation and the PR. Changes to ingress require a new decision.

## Implementation and acceptance

| ID | Required result | Verification/evidence |
| --- | --- | --- |
| D1 | GitHub Actions runs on PRs targeting `main` and pushes to `main`. Stable proposed job/check name: `PPW CI`. | Inspect event filters and job name; attach run URL and exact tested commit. Keep this name stable once adopted. Kiet chooses required checks. |
| D2 | Node 24; `npm ci` using each app's lockfile; both builds and both test suites pass. | Install each app, build backend and frontend, run backend tests, run `npx playwright install --with-deps chromium` from frontend, then frontend tests. Both suites import `backend/dist`; browser preview also needs `frontend/dist`. |
| D3 | Root Vercel config implements the proposed service/routing model for final owner review. | Validate against the published JSON schema and record schema retrieval date; run `vercel dev --local` from root and record CLI version and readiness. |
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
The root config matches the JSON candidate. `PPW CI` implements D1/D2 and
[delivery cases](../tests/delivery.md) cover D3-D8. Full SHA, command exit codes,
CI links and smoke evidence belong in the PR and issue handoff.

On 12 December 2026, the design candidate passed validation against the live
`https://openapi.vercel.sh/vercel.json` schema using Python jsonschema 4.26.0.
Its parsed JSON equals the supplied prompt's JSON. Service roots, the selected
entrypoint and relative documentation links resolve; `git diff --check` passes.
These checks cover the review artifact, not D3's root Vercel runtime check.

Implementation verification on 12 December 2026 used Node 24.20.0, npm 11.19.0
and Vercel CLI 66.6.0. Both locked installs/builds, backend tests, frontend tests
and root Vercel local smoke checks passed. The published schema was fetched
again that day: Python jsonschema 4.26.0 `Draft4Validator(schema).validate(config)`
accepted the root config (using the schema's declared draft directly).
The ordinary frontend run skips the explicit-origin smoke test; that test also
passed separately with `DELIVERY_ORIGIN=http://127.0.0.1:3100`.

The first root `vercel dev --local` returned HTTP 500
`FUNCTION_INVOCATION_FAILED` for `/api/health` with
`Can't detect way to handle request`. Inspection of the installed NestJS builder
27.0.0 confirmed its entrypoint callback selected `src/app.ts`: it filters
candidate files by direct `@nestjs/core` imports, and the old `src/main.ts`
imported only the factory. The bootstrap now imports/uses `NestFactory` directly,
with shared prefix/shutdown configuration. The builder selects `src/main.ts`;
same-origin smoke and both original local flows pass. Host binding, local npm
commands, Vite proxy and API prefix did not need adjustment.

The first Linux CI run exposed a test synchronization race: layout was measured
after changing the media preference but before React hid the motion control.
The profile test now waits for that observable reduced-motion state before
comparing geometry. All layout and interaction assertions remain in place.

Git Preview, protection/access and the remote Vercel project remain unverified
pending separate owner permission. Local CLI evidence does not imply deployment.
