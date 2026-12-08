# Profile page specification

Status: Engineering Journal direction selected by Kiet on 8 December 2026 and
confirmed for implementation by Leader. On 8 December 2026, Kiet authorized
publication of his professional profile and Leader instructed replacement of the
sample React content using his supplied CV. The MVP checklist remains the
acceptance baseline. Final navigation and review remain pending.

The earlier sample-only draft authorization is superseded for professional copy.
Keep Profile/Experience/Skills anchors and the existing temporary omission of
Projects/View projects while its final confirmation proceeds separately. The
AC1 project entry remains pending. Publication permission for content does not
authorize deployment, merging or publishing the original CV.

## Scope and implementation boundary

Design `/` with an introduction, reverse chronological experience and grouped
skills. Contact links and a portrait are optional and require separate approval.
The profile is static React content and must remain readable if the backend is
unavailable. Project listing/detail pages, backend contracts, deployment and CV
downloads are outside this change.

The [interaction design](../designs/UX/profile.md) defines reading order, states,
responsive behavior and keyboard handling. The
[HTML design preview](../designs/UI/profile.html) is an editable, standalone
prototype containing marked sample copy and placeholders. It is not the React
page and must not be copied into production with its sample content.
The [verification cases](../tests/profile.md) are recorded before implementation.

## Decisions for confirmation

| Decision | Proposed candidate | Approval state |
| --- | --- | --- |
| Layout direction | Engineering Journal: navy canvas, green accent, monospace labels; asymmetric 1.4:1 desktop grid, latest experience card, earlier-role timeline and grouped skills. Maximum 1120 px; single column below 960 px. | Direction selected by Kiet; revised candidate awaiting review |
| Language | English labels and professional prose from the supplied English CV. | Authorized by Leader's content handoff |
| Navigation during the profile-only stage | Profile, Experience and Skills are working in-page links. Omit Projects and View projects until `/projects` exists and is verified. Do not link to a placeholder or health screen. | Awaiting Kiet |
| Optional assets | No portrait, contact links or downloadable CV in this profile revision. Keep the original CV and unrelated personal data internal. | Outside the professional-content handoff |
| Public content | Use the CV identity, profile paragraph, both professional roles with dates/contributions, and technical skill groups. | Kiet authorized professional publication; source comparison required |

The staged navigation proposal differs from the full MVP's two-link header and
View projects action. Kiet must confirm it before public acceptance. AC1's project
entry remains pending until project routes are delivered; it must not be reported
as passed for a profile-only candidate. Keep AC2 and the project portions of
AC3/AC4/AC6 for the project delivery. Once the destination exists, restore the
Projects header link and View projects action to `/projects`; do not introduce
project cards in the profile delivery.

The selected Engineering Journal direction supersedes the earlier light,
single-column desktop proposal. The HTML preview retains historical sample copy;
React uses the sourced title “Software Engineer.” and professional content.
Numeric section labels identify reading order, not years of experience,
proficiency or availability.

## Public content confirmation record

Source: the owner-supplied CV, pages 1–2. The permission record and source
attachment reference live in the issue/PR metadata. The original document and
extracted private working copies stay outside Git and frontend assets.

| Field | Sourced public scope | Current state |
| --- | --- | --- |
| Identity and introduction | Huynh Tuan Kiet (case normalized from the CV); Software Engineer; original profile paragraph and embedded/C/C++ focus. | CV p. 1; authorized |
| Latest experience | Embedded Software Engineer, Ban Vien Corporation (Onsite at Renesas), May 2026–Present; SCP project, technologies and six original contribution bullets. | CV p. 1; authorized |
| Earlier experience | C++ Developer, TerraLogic Inc., Jun 2024–May 2026; NoC development tools, technologies and five original contribution bullets. | CV p. 1; authorized |
| Skills | Programming; Embedded & System; Protocols; Testing & Quality; Tools. Preserve the original 32 labels and group order. | CV p. 2; authorized |
| Contact, images, CV download | Omitted; no original CV, personal contact payload or portrait is included. | Outside this revision |
| Other CV sections | Standalone projects, education, location and language scores are not part of this profile-content revision. | Omitted |

Public fields live in `frontend/src/profile.js`. Each role keeps its supplied
month/year range; the latest role has its own card and earlier roles form a
reverse chronological timeline. Do not split multi-year contributions into
invented annual milestones. This array can accept future owner-supplied entries.

Owner verification still needed: confirm that May 2026–Present and the current
SCP role remain accurate; provide any year-specific lessons, dates or outcomes
to add. The CV does not describe annual lessons, so none are invented. No day
precision, seniority, performance metrics or proficiency rankings are inferred.

## Delivery and evidence

The React profile implements the selected layout at `/` with sourced professional
content, a matching title/description and no sample placeholders. It retains
`noindex, nofollow` while the PR is Draft; deployment is separate work. The
standalone HTML remains a design reference and is not the current content source.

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
