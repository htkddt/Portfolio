# Delivery verification

Acceptance cases for [delivery](../specs/delivery.md), fixed before implementation.

| Case | Command or steps | Expected result |
| --- | --- | --- |
| CI | Open a PR targeting `main`; inspect the `PPW CI` job. Repeat on a push to `main` after owner merge. | Node 24, locked installs in both apps, both builds, backend tests, Chromium with system dependencies, frontend tests; failures fail the job. |
| Schema | Validate root `vercel.json` against `https://openapi.vercel.sh/vercel.json`. | No schema errors; record retrieval date and validator version. |
| Vercel local | From root run `vercel dev --local --listen 127.0.0.1:3100`. | Services start without creating/linking a remote project; run the smoke test below against this origin. |
| Profile/assets | GET `/`; load the profile in Chromium and request its JS/CSS URLs. | HTTP 200, expected content types, rendered profile, no failed assets. |
| Deep link | Load and reload `/health`. | URL stays `/health`, React shows `Backend connected.`, same-origin `/api/health` succeeds. |
| API boundary | GET `/api/health`, `/api`, `/api/`, `/api/missing`. | Health returns 200 JSON exactly `{"status":"ok"}`; others return NestJS 404 JSON, never frontend HTML. |
| Local regression | Follow README builds and tests. | Dev/preview proxy, health failure/Retry recovery, profile responsive/keyboard/motion checks pass. |
| Preview | With separate owner authorization, test the Git Preview for the PR head. | Repeat smoke checks, record URL/full SHA and any protection/access limitations. |

Run the reusable smoke test from root against an already running origin:

```powershell
$env:DELIVERY_ORIGIN = 'http://127.0.0.1:3100'
node --test tests/integration_test/delivery-smoke.test.mjs
Remove-Item Env:DELIVERY_ORIGIN
```

The smoke test skips when `DELIVERY_ORIGIN` is unset. Ordinary frontend tests
start isolated local servers; they do not claim to validate Vercel routing.
Initial implementation/runtime results: pending; record evidence in PR metadata.
