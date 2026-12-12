# Profile verification cases

Prepared before React implementation. Baseline: [MVP](../specs/mvp.md),
[checklist](../specs/checklist.md), [profile proposal](../specs/profile.md), and
[interaction design](../designs/UX/profile.md).

These cases are an acceptance plan, not recorded application passes. Prototype
checks must be reported separately from React and approved-content checks.
Kiet has authorized professional content from his CV. The current React profile
must use sourced copy. The current standalone HTML is the chip and web revision;
the React app now implements the same revision and latest Overview/removals.
Earlier verification records below are historical.

| Case / AC | Steps | Expected result |
| --- | --- | --- |
| Content / AC1, AC7 subset | Compare rendered identity, introduction, role/date/project/contribution fields, 32 skills, title and metadata with the CV professional sections and `specs/profile.md`. Inspect source and hidden content as well. | Only authorized professional facts appear. Exact month ranges, two roles in reverse chronology, five skill groups and no sample placeholders. No original CV, private contact payload, invented yearly lessons or unsupported metrics. |
| Reading order / AC1, AC6 | Open `/`; inspect headings, landmarks and accessibility tree. | One H1 name; avatar and introduction → two expertise groups → experience → toolkit. No employer web claim; native summaries and skill lists have clear names/roles. |
| Viewports / AC5 | Capture 360×800, 768×1024 and 1440×1000 at default text size. Check long organization names, dates, skill labels and URLs. | At 1440 px, identity/art and timeline/toolkit use asymmetric columns. Below 1024 px, body is one column in DOM order; expertise groups stack below 768 px. Header wraps, no overflow or overlap. |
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
| Compact content / AC1, AC7 | Load with all disclosures closed, then open every role and skill group. Compare with `frontend/src/profile.js`. | Two visible highlights, one per role. Remaining five/latest and four/earlier contributions, exact dates, projects/technologies and all 32 skills remain available. No duplicate or omitted contribution. |
| Disclosure / AC6 | Tab to each role/group summary; open/close with Enter and Space; reverse Tab. Disable JS in the standalone HTML and repeat. | Native expanded state, stable summary focus, no hidden Tab stops or history writes; multiple disclosures may remain open. Native controls work without JS. |
| Motion / AC5, AC6 | Capture the chip for longer than one cycle, pause/resume, scroll through timeline and open details. | Four 5-second signal loops, once-only 420ms entry/560ms marker accents, 240ms open transition and immediate close. Static tracks always remain readable, focus/history stay stable, no Preview only/Replay panel. |
| Reduced motion / AC6 | Emulate reduce before loading, toggle disclosure, scroll, then change preference to reduce during a loop. | Complete static traces, no CSS or Web Animation running, instant disclosures; layout/content/focus preserved and motion control removed from Tab order. |
| Avatar / AC1, AC7 | Try empty src, invalid URL, delayed valid test image and successful load. | HK initials for empty/error/loading; correct fixed-size image on success, no layout shift, empty decorative alt beside H1. No public upload/admin control. |
| Skill alignment / AC5 | Expand all groups at each viewport and 200% text. Measure C, ARM GIC, UART and Cantata with their same-row peers. | Uniform zero margins and 1px borders, matching top/bottom edges, text alignment and tag heights within a row. Long tags wrap without clipping. Contribution-list spacing never leaks into skills. |
| Brand / AC6 | Tab to Kiet Huynh in header and activate with Enter; repeat from the bottom. | Real #main destination, visible focus on main, no meaningless K/ link. Screen-reader link name identifies the introduction. |
| Contacts / AC1, AC6, AC7 | Test empty config, filled Facebook/LinkedIn/mailto/custom records, partial/invalid items and edited/reordered entries. Tab through links at 360/1440 px. | Empty/invalid entries omitted; full readable labels and accessible names in config order beside avatar/name. No guessed personal URL. Valid same-tab URLs/mailto hrefs preserved; test fixtures never send mail. |

For each executed case record artifact, viewport/text setting, browser, result,
limitations and full candidate SHA in the PR. Approval-dependent cases remain
pending until the confirmation exists. A successful prototype check does not
complete application acceptance or the project flow.

## Current React port verification

Run `npm run build` in frontend and backend, then `npm test` in each app.
The profile suite starts and closes its own Vite dev/preview servers, compares
React with `designs/UI/profile.html`, and writes evidence under ignored
`.local-check/profile/`. Browser checks require installed Playwright Chromium;
see README for installation and local run commands.

The Overview must exactly equal the two sentences supplied in the latest
handoff in both React and HTML. The portfolio-stack sentence and aggregate
Experience date are absent from both. The per-role dates remain May 2026–Present
and Jun 2024–May 2026. Tests compare the 11 contribution strings, project labels,
five groups and 32 skills across the data module and prototype. Initially only
two highlights are shown; native disclosures expose the remaining content.

Chromium 159 checks cover dev and built preview at 360×800, 768×1024 and
1440×1000, root font 100%/200%, default and expanded disclosures, 44px targets
and aligned skill rows. React/prototype hero and body rectangles match exactly
at all six settings in reduced mode. Normal-motion and reduced screenshots are
captured separately. Keyboard checks cover skip, brand focus, navigation,
Enter/Space disclosure toggling, stable focus/history, Back/Forward and forced
colors. The profile works with API requests blocked; health is tested separately.

Motion checks run beyond one complete five-second cycle and verify four
infinite signal animations, pause/resume, 420/560ms milestone animations and
240ms disclosure opening. Reduced motion is tested before load and live, with
no running animation and focus transferred from a disappearing motion control.
Native 200% Chromium zoom yields 720×500 CSS px from 1440×1000, with one-column
reflow, no horizontal overflow and working skip navigation.

Avatar fixtures check empty, delayed, successful and failed loading, decorative
alt and stable dimensions. Four valid contact fixtures (Facebook, LinkedIn,
mailto and a custom platform) and eight empty/invalid records check omission,
literal labels, accessible names, order/editing and forward/reverse keyboard
navigation. Demo layouts use example.com and are checked at 360/1440 px with
100%/200% text. No email link is activated. Default avatar/contact config stays
empty; real public destinations/portrait are not supplied.

Both builds and test commands pass (frontend 7/7 including nested cases,
backend 1/1); evidence and full tested SHA are recorded in the PR/handoff.
Screen reader, native OS text-only settings, actual personal asset review and
project navigation remain pending. CI is not configured. These results do not
declare full MVP acceptance. Earlier records below remain historical.

## 12 December prototype verification

The feedback revision passed Chromium 159.0.8154.6 checks at 360×800,
768×1024 and 1440×1000, with default and doubled root font. Six layout cases
and six expanded-skill cases had no horizontal overflow. Measured first-row
tag edges, heights, text positions, 1px borders and zero margins matched,
including C, ARM GIC, UART and Cantata. Contribution-list margins and padding
are now scoped only to role details. Default and expanded-skill desktop/mobile
screenshots were visually inspected.

The Kiet Huynh brand link focuses main on Enter. The default 14-stop sequence,
reverse Tab, skip link, Enter/Space disclosures, hashes/history, visible focus,
forced colors and native disclosures without JavaScript passed. All 11 source
contributions and 32 skills still match the verified profile module.

The shipped contact list is empty and hidden. Four demo links using example.com
destinations exercised Facebook, LinkedIn, email and a custom platform; eight
invalid/partial items were omitted. Config order, edit/remove behavior, literal
text labels, same-tab hrefs, accessible names and actual forward/reverse Tab
passed. Demo contact layouts at 360/1440 px did not overflow, including doubled
text; avatar remained aligned beside the name. No mail link was activated and
no personal URL was invented. Demo screenshots are explicitly labeled.

Four 5000ms infinite signal animations remained running beyond one cycle and
paused/resumed correctly. Timings measured 420ms entry, 560ms marker and 240ms
disclosure motion. Reduced motion at load and when changed live produced static
traces and no running animation; restoring the preference restarted the loop.
When a focused motion control is hidden, Explore experience receives visible
focus. Old Preview only, Replay and top preview notice are absent. A new WebM
shows the loop and disclosure/scroll motion. No browser script errors occurred.

Flat text palette contrast remains at least 7.97:1; static PCB tracks now measure
4.56:1 against the panel, with non-scaling 2.5px underlays/3px signals. Screen
reader, actual browser zoom/OS text settings and the future React port/build/tests
remain unverified for this design-only revision. Avatar empty/error/test-image
states were rechecked; real portrait and delayed-image timing remain outstanding.

The handoff includes screenshots, video and a JSON report linked to the full
candidate SHA. Earlier records below describe previous versions only.

## 11 December prototype verification (superseded)

The 11 December design was checked in Chromium 159.0.8154.6 at 360×800,
768×1024 and 1440×1000, each at 100% and 200% root font size. All six cases
had no horizontal document overflow, one H1 containing the sourced name, working
anchor destinations and control targets at least 44×44 CSS px. Default layout
checks confirmed one body column at 360/768 px and two at 1440 px. Three default
screenshots and an expanded mobile disclosure/focus screenshot were inspected.

Data comparisons with the verified profile module passed for two roles, original
date ranges, project/technology labels, all 11 contributions and 32 skills in
five groups. Exactly two highlights and no open disclosure are visible initially.
Keyboard checks passed for skip/next Tab, all 13 preview Tab stops, reverse Tab,
Enter/Space disclosure opening/closing with stable focus, hash focus and history,
and forced-color outline. Native disclosures also worked with JavaScript disabled.

Avatar checks passed for empty source, invalid source and a valid abstract test
image with fixed dimensions and decorative alt; no actual portrait was supplied.
Delayed image delivery was not explicitly timed. Motion measurements confirmed
four finite 1600ms traces (two delayed 120ms), 420ms scroll entries, static final
traces in reduced mode, instant reduced disclosures and cancellation when the
preference changes during motion. A recorded WebM demonstrates the normal intro,
scroll and detail interactions. Screenshots and JSON accompany the design handoff.
Targeted checks also confirmed the normal 180ms disclosure transition and replay
returning visible focus to main, restarting all four traces without changing history.

Flat palette contrast ratios: primary text 16.73:1 / 14.60:1 / 12.77:1 on canvas,
panel and raised surface; secondary text 10.44:1 / 9.11:1 / 7.97:1; green/focus
12.75:1 on canvas and 11.13:1 on panel; cyan on panel 10.16:1. PCB lines/grid
are decorative, and the subdued mobile artwork sits behind the content.

These are prototype results, not updated React acceptance. Browser zoom,
OS text settings, screen reader, final owner fact review and the React
port/build/regression tests remain outstanding for the implementation step.
Full candidate SHA and the artifact report identify the design handoff in the PR.

## Earlier Engineering Journal prototype verification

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

## Earlier React implementation verification

Run `npm ci` and `npm run build` in both apps, then `npm test` in backend and
frontend. Frontend tests start isolated dev/preview servers and close them when
finished. They use the installed Chromium browser (`npx playwright install chromium`
if needed). No manual server or backend is needed for profile tests. On a sandbox
that blocks child processes, run the same tests with permission to spawn Chromium.

The React implementation was checked with Chromium 159.0.8154.6 in development
and build preview. All commands above exited 0; backend has one passing test and
frontend reports seven passing tests including nested cases. Existing health
tests now visit `/health` and retain real NestJS/proxy responses, malformed JSON,
HTTP failure, Retry and recovery checks.

Profile evidence covers 360×800, 768×1024 and 1440×1000 at default and doubled
root font size. No horizontal document overflow; header links are at least
44×44 CSS px. The 1440 px desktop grid retains its 1.4:1 ratio, and 360/768 px
stack in DOM order. Media-query rem units use the browser's initial font size;
root font overrides increase text but do not themselves change the breakpoint.
Six full-page screenshots and a mobile focus screenshot are captured in
`.local-check/profile/` (ignored by Git).

Native Chromium tab zoom was also set to 200% with a test-only extension. A
1440×1000 browser viewport reports 720×500 CSS px, reflows to one column with no
horizontal overflow, and retains keyboard skip navigation. Its screenshot is
`react-browser-zoom-200.png`; this is actual browser zoom, separate from root
font simulation. Native OS text-only settings have not been tested.

Skip link, Tab/Shift+Tab order, Enter, target focus with 3 px outline, direct hash,
reload, Back/Forward, repeated current-section activation without duplicate
history, empty hash and forced colors pass. One H1, named navigation, grouped
skill lists and omitted optional assets are preserved. The profile has no live
region, makes zero API requests and remains usable with API requests blocked.
Unknown paths show Not found and a working link to the profile. No browser
script errors were recorded. `react-review.json` contains measurements and
browser details; evidence is attached to the issue handoff, with the full tested
head SHA in the PR metadata.

The original sample-draft run did not compare public content. For the current
professional-content run, compare each field in `frontend/src/profile.js` with
the original CV internally: page 1 identity/profile/two roles and page 2 technical
skills. Normalize whitespace from PDF line wrapping and identity capitalization;
retain source wording, dates, role order and all 32 skill labels. Record the
comparison result in the PR and handoff without attaching the original CV.
Browser regression checks also verify identity/title, date ranges, role order,
six/latest and five/earlier contribution bullets, five skill groups and absence
of placeholders and unrelated CV sections. Re-capture responsive/keyboard/zoom
evidence with the real, longer content.

Professional-content run: 63 source comparisons passed, covering identity,
introduction/focus, both roles and exact month ranges, project/technology labels,
11 contribution bullets, five group names and 32 skills. Both app builds and
test commands exited 0 (frontend 7/7, backend 1/1). The same responsive, keyboard,
history, backend-independence and native-zoom checks above passed with real copy;
new screenshots and source-comparison JSON accompany the handoff. The original
CV is not part of the evidence attachments or repository.

Current employment facts, yearly lessons, final navigation approval, AC1 project
entry, project routes and screen-reader verification remain pending. The inherited design
colors preserve the prototype's calculated contrast ratios above; no new color
palette is introduced. These draft checks do not declare AC1–AC8 fully accepted.
