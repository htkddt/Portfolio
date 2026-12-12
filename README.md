# Portfolio

Local foundation for the personal portfolio: React with JavaScript in `frontend/`
and NestJS with TypeScript in `backend/`. See [MVP spec](specs/mvp.md),
[acceptance checklist](specs/checklist.md), and [verification cases](tests/local-foundation.md).
The local React app renders the chip and web profile at `/` using the
owner-authorized professional content from his CV. The public data module is
`frontend/src/profile.js`; the original CV is not included. Project APIs and database
integration remain separate work.

The [delivery specification](specs/delivery.md) and
[public route review](designs/UX/hosting.md) describe the Vercel Services model
implemented in root `vercel.json` for PR review. Kiet authorized implementation
on 12 December 2026 and will make the final service/routing/binding decision on
the PR. Git Preview requires separate permission.

The [profile design proposal](specs/profile.md),
[interaction design](designs/UX/profile.md) and
[profile verification cases](tests/profile.md) describe the profile draft.
Open `designs/UI/profile.html` directly in a browser for the matching chip and web
design: avatar initials beside the name, PCB traces, compact expertise groups and
timeline/toolkit disclosures. It uses verified professional fields and includes
a gentle circuit signal loop plus a reduced-motion alternative. Open role details
with Enter or Space; the chip's compact control pauses/resumes its motion.
[Motion, avatar and contact handoff](designs/UI/motion.md) describes the implemented
behavior. In the HTML preview, edit the single `profile-config` JSON block for an
avatar and contact label/URL records. Only valid filled links appear beside the
avatar/name; default contacts are empty. No preview/replay panel is shown.
React and the prototype share the revised two-sentence Overview. The portfolio
stack sentence and aggregate date beside Experience are removed from both;
each role retains its original month range. React keeps the full source
introduction in its data module and renders the concise `profile.summary`.
Final navigation still awaits confirmation: Projects/View projects remain
temporarily omitted, and the project entry requirement is pending. The PR stays
open for review; deployment is separate work.

## Update avatar and contacts

Edit `frontend/src/profile.js` for the React app. Place an approved portrait at
`frontend/public/images/profile.webp` (create the directories if needed), then
set `avatar: { src: '/images/profile.webp' }`. Leave `src: ''` to show HK initials.
Loading or broken images retain the initials and fixed frame. No portrait ships
with this revision; keep the original CV and unrelated files out of `public/`.

In the same file, edit the ordered `contacts` array, for example:

```js
contacts: [
  { label: 'LinkedIn', url: 'https://example.com/your-profile' },
  { label: 'Email', url: 'mailto:you@example.com' },
],
```

Replace these example destinations with your actual public URLs before use.
Facebook and other platforms use the same fields. Empty/invalid entries are
omitted; labels render as ordinary text. Links keep normal same-tab/mail handler
behavior. The shipped list is empty. Refresh local preview after edits; run the
frontend build again for built preview. No upload/admin service is involved.

## Prerequisites and installation

Use Node.js 24 LTS (see `.nvmrc`) and npm 11. Run from the repository root in
PowerShell, or use the same npm commands in your shell. Each app has its own
committed lockfile; no global NestJS or Vite installation is required.

```powershell
cd backend
npm ci
cd ../frontend
npm ci
cd ..
```

## Run locally

In one terminal, from the repository root:

```powershell
cd backend
npm run dev
```

In a second terminal:

```powershell
cd frontend
npm run dev
```

Open <http://127.0.0.1:5173> to review the professional profile. Use Profile, Experience
and Skills to navigate within the page, or Tab/Shift+Tab and Enter to check focus.
The first Tab reveals Skip to content. The profile works without the backend.

Open <http://127.0.0.1:5173/health> for the local connection check, separate from
the profile. This page displays `Backend connected.` when React
receives `{"status":"ok"}` from NestJS. In browser developer tools, Network shows
`GET /api/health` with status 200 and that JSON body. Use Retry to repeat the call.
Stop the backend and retry to see the error; restart it and retry to recover.
Requests time out after five seconds. Stop each local process with Ctrl+C.

Check the backend directly in PowerShell:

```powershell
Invoke-RestMethod http://127.0.0.1:3000/api/health
```

Expected: HTTP 200 and `status` equal to `ok`. This endpoint reports that the
application is running; it does not check any external service.

## Configuration

Defaults work without environment files. For local overrides, copy the examples:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

| File | Variable | Default | Purpose |
| --- | --- | --- | --- |
| `backend/.env` | `PORT` | `3000` | NestJS HTTP port (1–65535). |
| `frontend/.env` | `BACKEND_URL` | `http://127.0.0.1:3000` | Vite proxy target, including protocol and backend port. |

For example, use `PORT=3001` and `BACKEND_URL=http://127.0.0.1:3001` together.
Restart both commands after changes. Both apps bind to loopback. The browser
always requests `/api/health` from the frontend origin; Vite forwards `/api` to
NestJS in development and local preview. No cross-origin browser request or CORS
configuration is needed. `BACKEND_URL` is server configuration and is not a
`VITE_` browser variable. Keep real `.env` files and secrets out of Git.

If a port is occupied, stop its owning process or choose another port. Vite fails
instead of silently choosing another port; use `npm run dev -- --port 5174` or
`npm run preview -- --port 4174` for a different frontend port.

## Build and run the builds

From the repository root:

```powershell
cd backend
npm run build
npm start
```

In a second terminal:

```powershell
cd frontend
npm run build
npm run preview
```

Backend output is `backend/dist/`; frontend output is `frontend/dist/`. Open
<http://127.0.0.1:4173> for the profile and <http://127.0.0.1:4173/health>
to repeat the health check. Preview includes the local
API proxy. Static files alone do not include a proxy; Vercel uses the Services
routing below when deployed with owner authorization.

## Automated verification

Build both apps as above, then stop the manual servers. The tests start their
own servers on available ports and close them when finished. Install Chromium
once for the browser tests:

```powershell
cd frontend
npx playwright install chromium
cd ../backend
npm test
cd ../frontend
npm test
```

Backend tests verify the HTTP health contract and 404 handling. Chromium tests
verify an actual React request through the Vite proxy in development and build
preview, a custom backend port, malformed responses, HTTP failure, Retry and
recovery at `/health`. Profile tests verify dev/build-preview rendering without
backend requests, responsive layout, doubled root font, keyboard focus, hashes,
history, forced colors and native Chromium tab zoom at 200%. A test-only local
extension sets tab zoom; it is not part of the app. Screenshots and measurements
are written to ignored `.local-check/profile/`. See [profile cases](tests/profile.md)
for the source comparison, owner verification items and screen-reader checks.
Test sources live in `tests/integration_test/`. Backend tests also start the
TypeScript and compiled entrypoints on custom ports and verify the API prefix.
Record results against the full PR head SHA.

## CI and Vercel Services

`.github/workflows/ci.yml` runs on pull requests targeting `main` and pushes to
`main`. The stable check name is **PPW CI**. It uses Node 24, runs `npm ci` against
both app lockfiles, builds both apps, runs backend tests, installs Playwright
Chromium with Linux system dependencies, then runs frontend tests. Both suites
need `backend/dist`; profile preview also needs `frontend/dist`.
Kiet chooses whether to require this check in main protection.

Root `vercel.json` defines one project with `backend` (NestJS, `backend`,
`src/main.ts`) and `frontend` (Vite, `frontend`). `/api` and `/api/*` reach
NestJS with their original paths; every other path reaches frontend. Only the
frontend service rewrites `/health` to `/index.html`. There are no internal-only
services or bindings. The browser still fetches `/api/health` from its own origin;
`BACKEND_URL` configures only the original Vite local proxy. No secrets or extra
environment variables are required by the current health endpoint.

With Vercel CLI installed, run from the repository root:

```powershell
vercel dev --local --listen 127.0.0.1:3100
```

`--local` uses local configuration without creating/linking a Vercel project or
pulling remote settings/environment variables. Verified with CLI 66.6.0.
Open <http://127.0.0.1:3100> and load/reload
<http://127.0.0.1:3100/health>. Expect the profile and `Backend connected.`.
`/api/health` returns 200 JSON `{"status":"ok"}`; `/api`, `/api/` and
`/api/missing` return NestJS JSON 404. Stop with Ctrl+C. The two-terminal
development and build-preview commands above remain supported.

The NestJS builder detects entrypoints by a direct `@nestjs/core` import.
The bootstrap constructs the application in `src/main.ts` and shares prefix
and shutdown configuration with the test factory, so the builder selects the
HTTP bootstrap instead of the factory in `src/app.ts`.

See [delivery verification](tests/delivery.md) for the reusable browser/HTTP
smoke test against an existing origin. Normal `npm test` skips that external
origin test unless `DELIVERY_ORIGIN` is set. Local Vercel checks do not establish
Git Preview or production compatibility. Kiet owns project setup at repo root,
integration/settings, Preview permission/access, final configuration approval,
merge and production release.
