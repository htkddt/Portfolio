# Local foundation verification

Cases fixed before implementation. This covers the local foundation portion of
[AC8](../specs/checklist.md); project list/detail data and AC1–AC7 are outside this change.

| Case | Steps | Expected result |
| --- | --- | --- |
| Clean install/build | In a clean checkout run `npm ci` and `npm run build` in each app. | Both commands exit 0; frontend assets and backend JavaScript are emitted. |
| Health contract | Start compiled NestJS; GET `/api/health`. | HTTP 200, JSON content type, body exactly `{"status":"ok"}`. Unknown routes return 404. |
| Browser integration | Start both apps; open frontend `/health` in Chromium. Repeat with the frontend build preview at `/health`. | An actual browser fetch to `/api/health` receives NestJS JSON; the page announces `Backend connected.` without browser errors. |
| Failure/recovery | Fail the health request, then use Retry after restoring connectivity. | The page shows a readable error, Retry succeeds, and the connected message returns. |
| Invalid response | Return non-JSON or a body without `status: "ok"`. | The page shows the error state, never a false connected result. |
| Configuration | Set an alternate backend port and matching frontend `BACKEND_URL`. | The browser still connects through the frontend proxy. |
| Development | Run both documented development commands; open `/health`. | Both start locally and frontend health succeeds. The static profile at `/` remains independent. |

Initial status: not run (application not yet implemented). Record execution results
and the full tested head SHA in PR metadata and the issue handoff.
