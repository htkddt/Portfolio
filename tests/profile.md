# Profile verification cases

Prepared before React implementation. Baseline: [MVP](../specs/mvp.md),
[checklist](../specs/checklist.md), [profile proposal](../specs/profile.md), and
[interaction design](../designs/UX/profile.md).

These cases are an acceptance plan, not recorded application passes. Prototype
checks must be reported separately from React and approved-content checks.

| Case / AC | Steps | Expected result |
| --- | --- | --- |
| Content / AC1, AC7 | Compare every rendered string, title, metadata, URL and any asset/alt with the confirmed public inventory. Inspect source and hidden content as well. | Only approved facts and assets appear; no CV data, placeholder prose or unapproved contact details. |
| Reading order / AC1, AC6 | Open `/`; inspect headings, landmarks and accessibility tree. | One H1; introduction → latest experience → earlier experience → skills → optional contacts. Role H3s and group H3s sit under the right H2. Nav is labeled; skill tags remain lists. |
| Viewports / AC5 | Capture 360×800, 768×1024 and 1440×1000 at default text size. Check long organization names, dates, skill labels and URLs. | At 1440 px, introduction/latest role form the first 1.4:1 row and timeline/skills the second. Below 960 px, one column in DOM order. Header wraps; no horizontal document overflow, clipped controls or overlaps. |
| Text resize / AC5 | In the browser, double text size at each viewport; inspect and capture. Also test browser zoom 200% and record resulting CSS viewport. | Text and controls grow/reflow, all content and focus remain usable. CSS root-font doubling is useful prototype evidence but does not replace browser text/zoom checks on React. |
| Keyboard / AC6 | Reload without hash. Tab to skip link, Enter; reload and Tab through each header/contact link; Shift+Tab back; Enter each link. | Skip link is visible on focus and focuses main; target headings receive visible focus and are not ordinary Tab stops; forward/reverse order matches DOM. No trap or offscreen focus. Space is not required to activate links. |
| Hash / AC6 | Open `/#skills`, then activate Experience; use Back/Forward, reload, and activate the current section again. | Correct heading gets focus and is visible; history returns to the selected section; reactivation does not create duplicate entries. Empty hash targets main. |
| Targets/contrast / AC5, AC6 | Measure header and contact targets, text contrast and outline visibility; check forced colors. | Targets at least 44×44 CSS px; ordinary text contrast at least 4.5:1, focus at least 3:1 against adjacent background; focus remains visible in forced colors. |
| Assistive technology / AC6 | Record browser and screen reader; navigate landmarks, headings and links. | Names/roles and sequence are understandable; static profile does not announce backend states or move focus on initial load. |
| Optional omission / AC7 | Use an approved profile with no image, contact or CV download. | No empty headings, blank image frames, hidden personal payloads or dummy links. |
| Staged projects / AC1, AC6 | After Kiet confirms staging, inspect every visible destination before `/projects` exists. | Profile anchors work; no Projects/View projects link. AC1 project-entry portion is explicitly pending, not passed. |
| Future projects / AC1, AC2, AC3, AC6 | Once project delivery lands, follow header Projects and View projects, reload destination and return. | Both navigate to real `/projects`; route focus and return behavior match MVP. Outside profile-only delivery. |
| Independence / AC1 | Open the React profile with backend stopped and repeat navigation. | Approved static profile remains readable and usable; no connection-check copy in the public profile. |
| Build / AC8 subset | In `frontend/`, run `npm ci` and `npm run build`; run relevant automated tests after updating health-screen assumptions. | Build succeeds; record commands, exit codes and full implementation SHA. Health functionality remains verified separately. |

For each executed case record artifact, viewport/text setting, browser, result,
limitations and full candidate SHA in the PR. Approval-dependent cases remain
pending until the confirmation exists. A successful prototype check does not
complete application acceptance or the project flow.

## Prototype verification record

The Engineering Journal HTML candidate was checked in headless Chromium 159.0.8154.6.
At 360×800, 768×1024 and 1440×1000, both default and doubled root font size had
document scroll width equal to viewport width. All navigation targets were at
least 44×44 CSS px. Each view had one H1 and every visible link had a real local
target. Panel coordinates confirmed the 1.4:1 desktop grid at 1440 px and the
single-column introduction → latest role → earlier roles → skills order at
360/768 px. Screenshots were captured for all six combinations; all three default
layouts and the mobile section-focus screenshot were visually inspected.

First Tab revealed Skip to content and Enter focused main. Forward order was
Skip to content → Profile → Experience → Skills; reverse Tab and Enter on
Experience worked. Section focus had a 3 px outline. Back, Forward, direct
`#skills` entry and reactivation without duplicate history were checked. Forced
colors retained a solid 3 px target outline. No browser script errors occurred.

Calculated contrast ratios: body/canvas 15.64:1, body/surface 13.14:1,
secondary/canvas 11.29:1, secondary/surface 9.49:1, accent/canvas 11.92:1 and
accent/surface 10.01:1. The accent also supplies the focus outline against both
backgrounds; decorative separators are not the sole cue for any control.

Limitations: root-font doubling is a text-reflow simulation, not a browser zoom
or native text-only resize result. No screen reader or React application was
tested, no approved public-content comparison was possible, and no frontend build
was run for this design-only candidate. The final application cases above remain
pending. Screenshots and the measurement report accompany the design handoff;
the issue/PR records the full candidate SHA.
