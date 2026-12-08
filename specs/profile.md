# Profile page design proposal

Status: Engineering Journal direction selected by Kiet on 8 December 2026 and
confirmed for the next design iteration by Leader. This revised candidate still
needs final design review and approved public copy. The MVP checklist remains the
acceptance baseline; the direction selection does not approve public content.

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
| Language | English UI labels; public prose must be supplied or approved separately. | Awaiting Kiet |
| Navigation during the profile-only stage | Profile, Experience and Skills are working in-page links. Omit Projects and View projects until `/projects` exists and is verified. Do not link to a placeholder or health screen. | Awaiting Kiet |
| Optional assets | No portrait, contact links or downloadable CV in the initial candidate. Add only individually approved assets/URLs. | Awaiting Kiet |
| Public content | Exact display name, headline, introduction, experience entries and skill groups must be confirmed before implementing the public page. | Awaiting Kiet |

The staged navigation proposal differs from the full MVP's two-link header and
View projects action. Kiet must confirm it before implementation. AC1's project
entry remains pending until project routes are delivered; it must not be reported
as passed for a profile-only candidate. Keep AC2 and the project portions of
AC3/AC4/AC6 for the project delivery. Once the destination exists, restore the
Projects header link and View projects action to `/projects`; do not introduce
project cards in the profile delivery.

The selected Engineering Journal direction supersedes the earlier light,
single-column desktop proposal. The headline “Building with intent.” is sample
design copy, not approved biographical text. Numeric section labels identify
reading order, not years of experience, proficiency or availability.

## Public content confirmation record

No approved public copy or asset inventory was found in the repository or the
reviewed specification discussion. A merged specification does not supply the
missing copy. The CV is an internal reference, not a publication permission.
Do not transcribe private source content into this table while seeking approval.

| Field | Confirmation needed before use | Current state |
| --- | --- | --- |
| Identity and introduction | Exact public display name, page title, H1 headline, introduction and language. | Missing |
| Experience | Included entries and order; exact role, organization, dates and contribution text. | Missing |
| Skills | Exact group labels, skills and their ordering. | Missing |
| Contact | Each label, URL/destination and permission to publish; explicit omission is valid. | Omit in candidate; awaiting confirmation |
| Images | File, ownership/use permission, crop and exact alt text; explicit omission is valid. | Omit in candidate; awaiting confirmation |
| CV download | Specific permission and a public-safe file. | Omitted; no permission found |

Record Kiet's confirmation reference with the final approved copy before the
Developer adds it to React. Keep unapproved values out of source, hidden DOM,
metadata, JSON, screenshots and API payloads.

## Delivery and evidence

Only design/specification artifacts change in this candidate. The existing React
health check and NestJS implementation remain as the local foundation until the
profile is implemented. Developer must update README local checking instructions
and review the existing health-page tests when replacing that screen.

Prototype screenshots and measured checks demonstrate the design candidate only.
Application content approval, React integration, real assistive technology,
frontend build and full MVP navigation require their own evidence on the final
implementation SHA. See [MVP](mvp.md) and [acceptance checklist](checklist.md).
