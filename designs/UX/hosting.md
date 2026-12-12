# Public routes and deployment proposal

Status: implemented for PR review with Kiet's permission on 12 December 2026;
final service/routing approval remains pending. The editable
[JSON candidate](vercel.proposed.json) is the exact proposed root `vercel.json`.
Its service roots are relative to the repository root after promotion; this
design-directory copy is for review. Root `vercel.json` contains the same JSON.
The implementation permission and remaining decisions are recorded in the
[delivery specification](../../specs/delivery.md).

## Review decision

Please confirm one Vercel project rooted at the repository root, services named
`backend` and `frontend`, public API ingress at `/api` and `/api/*`, public
frontend ingress for every remaining path, zero internal-only services and zero
bindings. Approving this proposal does not authorize a Preview deployment or
production release. Preview permission is a separate decision.

The frontend is a browser application and calls `fetch('/api/health')` directly.
There is no server-side caller in the current source. An internal-only backend
would require a different caller design and a new decision before implementation.
The public API namespace also covers future API routes; narrowing it to health
alone would change this proposal.

## Request ownership

| Request | Proposed owner and observable behavior |
| --- | --- |
| `/` | Frontend profile with working JS/CSS and the current profile interactions. |
| `/assets/*` and approved public images | Frontend static files; check actual built URLs and content types. |
| Direct load/reload `/health` | Frontend serves `index.html` through its exact rewrite; browser URL stays `/health`. React selects the health view. |
| `/api/health` | Backend receives the full path; HTTP 200 and JSON `{"status":"ok"}`. |
| `/api`, `/api/`, `/api/missing` | Backend owns the response; expect NestJS JSON 404, with no frontend HTML fallback. |
| `/apix` or another non-API path | Frontend owns the request. This proposal adds no general SPA rewrite or new React route; observe and record the host's unknown-path response. |

The two API rules precede the frontend catch-all. Vercel documents ordered
service selection, original request paths, and no fallback to another service
after selection. The exact `/health` rewrite runs inside `frontend`, so it cannot
capture API requests. See [Services routing](https://vercel.com/docs/services/routing)
and [service configuration](https://vercel.com/docs/services/config-reference).

## Interaction and accessibility checks after implementation

The existing profile remains usable without a health request. At `/health`,
`role="status"` announces loading, connected and error text; Retry is disabled
while loading. A response must be successful JSON with `status: 'ok'`; HTTP
failure, malformed JSON, an unexpected value or the five-second timeout displays
the existing connection error. Retry requests the same-origin endpoint again.
These behaviors are present in `frontend/src/Health.jsx`; verify them against
the routed deployment, including keyboard operation and visible focus.

Recheck the profile at 360, 768 and 1440 CSS px, 200% zoom, reduced motion and
keyboard navigation after hosting integration. The current layout, disclosures,
motion control and approved avatar/contact configuration remain the reference
in [profile interactions](profile.md). No new empty/data state is introduced by
this proposal; project data screens are a separate feature.

## Runtime review boundaries

`backend/src/main.ts` is the selected bootstrap; `backend/src/app.ts` is a factory.
The factory sets NestJS's `api` prefix. Vite's `BACKEND_URL` and loopback settings
serve local dev/preview; the browser uses the relative API URL. No binding or
browser API-host variable is proposed. Developer must first reproduce any
bootstrap/host/dev-command failure under root `vercel dev`, then make only the
change supported by that evidence and rerun the original local flows.

The candidate deliberately follows the supplied configuration without additional
build overrides. Developer verifies framework detection, per-service lockfile
installation/build output and Node 24 runtime. The [NestJS entrypoint guide](https://vercel.com/docs/frameworks/backend/nestjs)
lists `src/main.ts` as a supported entrypoint. Schema validation alone cannot
establish runtime compatibility.

Design evidence is source inspection and the candidate diff. No browser render,
Vercel dev run, CI run or Preview is claimed for this design proposal.
