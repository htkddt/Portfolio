# Profile page specification

Status: chip and web design revision requested by Kiet and handed to Designer on
11 December 2026, with owner-directed refinements on 12 December 2026,
superseding the earlier Engineering Journal composition.
The current React implementation now uses the chip and web design. On 8 December 2026, Kiet authorized
publication of his professional profile and Leader instructed replacement of the
sample React content using his supplied CV. The MVP checklist remains the
acceptance baseline. Final navigation and review remain pending.

The earlier sample-only draft authorization is superseded for professional copy.
Keep Profile/Experience/Skills anchors and the existing temporary omission of
Projects/View projects while its final confirmation proceeds separately. The
AC1 project entry remains pending. Publication permission for content does not
authorize deployment, merging or publishing the original CV.

## Scope and implementation boundary

Design `/` with avatar/initials beside the name, a two-sentence Overview, two
compact expertise groups, reverse chronological experience and grouped skills.
Each role shows one sourced highlight and opens remaining content on demand.
Use readable PCB linework, a gentle default signal loop and static reduced-motion
state. Align all skill tags, make the Kiet Huynh chip/web brand link focus the
introduction, and support configurable contact links immediately beside the avatar.
No portrait file has been supplied; use initials until an approved image is added.
The profile is static React content and must remain readable if the backend is
unavailable. Project listing/detail pages, backend contracts, deployment and CV
downloads are outside this change.

The [interaction design](../designs/UX/profile.md) defines reading order, states,
responsive behavior and keyboard handling. The
[HTML design preview](../designs/UI/profile.html) is an editable, standalone
prototype using verified professional fields from `frontend/src/profile.js`,
with the same role/date/contribution and skill data. It is not the React page.
The old preview notice and replay panel are removed. The
[motion/avatar/contact handoff](../designs/UI/motion.md) defines animation and the
single configuration contract. Default contacts stay empty until supplied.
The [verification cases](../tests/profile.md) are recorded before implementation.

## Decisions for confirmation

| Decision | Proposed candidate | Approval state |
| --- | --- | --- |
| Layout direction | Chip and web: navy/green/cyan PCB identity, avatar/name and concise introduction, two expertise cards; timeline plus toolkit below. Maximum 1216 px, single body column below 1024 px. | Requested direction; prototype and React synchronized for review |
| Language | English labels and professional prose from the supplied English CV. | Authorized by Leader's content handoff |
| Navigation during the profile-only stage | Profile, Experience and Skills are working in-page links. Omit Projects and View projects until `/projects` exists and is verified. Do not link to a placeholder or health screen. | Awaiting Kiet |
| Avatar | Fixed avatar frame beside name, HK initials for empty/error source; use the profile.avatar config. No upload/admin flow. | Requested by Kiet; image not yet supplied |
| Contacts | Ordered profile.contacts records with label and URL, beside avatar/name; show only valid filled items and support http/https/mailto. | Requested by Kiet; actual destinations not yet supplied |
| Other optional assets | No downloadable CV in this revision. Keep the original CV and unrelated personal data internal. | Outside this design update |
| Public content | Use the CV identity, profile paragraph, both professional roles with dates/contributions, and technical skill groups. | Kiet authorized professional publication; source comparison required |

The staged navigation proposal differs from the full MVP's two-link header and
View projects action. Kiet must confirm it before public acceptance. AC1's project
entry remains pending until project routes are delivered; it must not be reported
as passed for a profile-only candidate. Keep AC2 and the project portions of
AC3/AC4/AC6 for the project delivery. Once the destination exists, restore the
Projects header link and View projects action to `/projects`; do not introduce
project cards in the profile delivery.

The chip and web direction replaces the previous large-prose Engineering Journal
preview. The new H1 is the sourced name, with the Software Engineer label beside
it and the two-sentence Overview supplied in the latest handoff.
The two expertise groups use verified embedded/system and engineering-tool skills;
The portfolio-stack line and aggregate date beside Experience are omitted in
both prototype and React. Individual role dates are unchanged.
No years-of-experience metric, invented annual lesson or proficiency is added.

## Public content confirmation record

Source: the owner-supplied CV, pages 1–2. The permission record and source
attachment reference live in the issue/PR metadata. The original document and
extracted private working copies stay outside Git and frontend assets.

| Field | Sourced public scope | Current state |
| --- | --- | --- |
| Identity and introduction | Huynh Tuan Kiet; Software Engineer. Prototype and React use the two-sentence Overview supplied by Leader, grounded in embedded/C++ tools, structured debugging and automated tests. | Authorized source; visual synthesis for review |
| Latest experience | Embedded Software Engineer, Ban Vien Corporation (Onsite at Renesas), May 2026–Present; SCP project, technologies and six original contribution bullets. | CV p. 1; authorized |
| Earlier experience | C++ Developer, TerraLogic Inc., Jun 2024–May 2026; NoC development tools, technologies and five original contribution bullets. | CV p. 1; authorized |
| Skills | Programming; Embedded & System; Protocols; Testing & Quality; Tools. Preserve the original 32 labels and group order. | CV p. 2; authorized |
| Avatar | HK initials; optional image source empty. No photograph or synthetic portrait is included. | Requested placeholder state; actual image pending |
| Contacts | Empty default configuration; no inferred Facebook/LinkedIn handles or email from the CV. | Ready for owner-entered labels and URLs |
| CV download | Omitted; no original CV is included. | Outside this revision |
| Other CV sections | Standalone projects, education, location and language scores are not part of this profile-content revision. | Omitted |

Public fields live in `frontend/src/profile.js`. Each role keeps its supplied
month/year range. In the prototype and React, both roles form a timeline with their
first contribution visible; remaining contributions, project and technologies
are inside native disclosures. All five skill groups/32 labels remain available
through group disclosures. Do not split multi-year contributions into
invented annual milestones. This array can accept future owner-supplied entries.

Owner verification still needed: confirm that May 2026–Present and the current
SCP role remain accurate; provide any year-specific lessons, dates or outcomes
to add. The CV does not describe annual lessons, so none are invented. No day
precision, seniority, performance metrics or proficiency rankings are inferred.

## Delivery and evidence

The React profile at `/` implements the chip/web layout, native disclosures,
five-second circuit loops, reduced-motion handling and avatar/contact config.
Both versions use the exact revised Overview and omit the two redundant lines.
The original source introduction remains in the profile data module; rendered
copy uses `profile.summary`. All roles, month ranges, contributions and skills
are retained. Title/metadata and noindex stay in place; deployment is separate.

Profile navigation focuses main or the target H2 and supports direct hash entry,
Back/Forward and reactivation without duplicate history. The static profile makes
no backend request. The existing connection-check component is retained at
`/health`, with the same API, Retry and failure/recovery behavior. Unknown paths
render Not found with a return link. NestJS and the API contract are unchanged.
No router dependency is needed for these local entry points. The
[README](../README.md) documents local run/build and separate health verification.

Prototype screenshots and measured checks demonstrate the design candidate only.
React evidence is recorded separately in [verification cases](../tests/profile.md).
Owner verification of current facts, real assistive technology and full MVP
navigation remain pending. See [MVP](mvp.md) and [acceptance checklist](checklist.md).
