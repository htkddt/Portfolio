# Profile interaction design

Engineering Journal candidate, following Kiet's selected direction. Confirmation
gates are in [the profile spec](../../specs/profile.md).
Editable preview: [profile.html](../UI/profile.html). The headline and all bracketed
text in that historical HTML are sample content, with no personal facts. React
now uses owner-authorized professional copy from the CV, as recorded in the spec;
the sample notice/headline and bracketed placeholders are removed.

## Reading order and structure

1. A skip link, revealed on focus, targets `main#main` with `tabindex="-1"`.
2. Header: approved display name as plain text and a labeled primary navigation.
   Candidate links: Profile → `#main`, Experience → `#experience`, Skills → `#skills`.
3. Main: an introduction panel with one H1 headline and short introduction; the
   approved name appears in the header. Keep introduction text within 44ch.
4. Experience: Latest experience H2 in a dedicated card, then Earlier experience
   H2 with a timeline of previous roles. The latest role is not duplicated in the
   timeline. Roles remain in the approved reverse chronological order. Each entry
   has an H3 role, organization, date range and contribution bullets.
5. Skills: H2, then H3 group names and ordinary lists. No proficiency meters or
   unsupported ranking claims.
6. Footer: approved contact links when provided. Omit the contact region entirely
   when absent; do not render dummy buttons, social icons or an empty heading.

Use real anchors for navigation, no positive tabindex and no nested controls.
No sticky header, menu overlay, carousels or automatic animation is needed.
The full MVP navigation is restored only after its real route is available,
subject to the staged-navigation decision in the spec.

## Responsive and visual rules

| Property | Candidate |
| --- | --- |
| Outer container | Centered; maximum 70rem (1120 px at default size), includes side padding. |
| Desktop composition | From 60rem (960 px at default font size), two grid columns in ratio 1.4:1. First row: main introduction / latest experience; second row: earlier experience / skills. Each row sizes to content. |
| Mobile/tablet composition | Below 60rem, one column: introduction → latest experience → earlier experience → skills. No CSS reordering or duplicated content. |
| Reading width | Introduction maximum 44ch; grid cells use `minmax(0, ...)` so long text can wrap. |
| Side padding | 1.25rem on small screens, 2rem from 48rem viewport width. |
| Header | Name and always-visible section links; nav moves below the name below 60rem and wraps naturally. No hamburger. |
| Type | `system-ui, sans-serif` for prose; `ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace` for section labels, navigation and dates. Body 1rem / 1.6; H1 fluid 3–5.75rem with natural wrapping of the sourced title; no fixed text height. |
| Rhythm | 1rem mobile / 1.25rem desktop grid gutters; 1.5rem mobile / 2rem tablet panel padding; introduction 2.5rem padding on desktop. Square panel corners and fine separators. |
| Colors | Canvas #101c27, surface #1b2b38, text #edf5fa, secondary #c5d3de, accent #a5e79c, decorative border #344956, skill-tag border #587080. |
| Focus | 3px #a5e79c outline, 4px offset; reserved surrounding space, never clipped. |
| Links | Underlined in body; navigation has underline on hover/focus; do not rely on color alone. |
| Targets | Navigation/contact controls at least 44 × 44 CSS px, with wrapping labels. |
| Overflow | Flex children may shrink; long public words and URLs wrap; no line clamp. |

At 360/768/1440 CSS px and at 200% text size, preserve DOM order, readable text
and every action. At browser zoom, use available CSS viewport width without fixed
heights or transforms. Border colors are decorative; text and focus carry meaning.
Keep system colors in forced-color mode and avoid removing outlines.

The asymmetric grid gives the introduction priority while keeping the newest role
in view. Monospace section numbers, timeline markers and square skill tags carry
the journal direction without a fake terminal, invented metrics or status claims.
The timeline line, dots and brand mark are decorative. Skill tags are ordinary
list items, not buttons; explicit list roles preserve semantics when bullets are
removed. Only the existing section links enter the Tab sequence. Keep the latest
and earlier experience in DOM order when turning the candidate into React.

## Keyboard and focus

On initial load, do not move focus. The first Tab reveals Skip to content;
Enter focuses main and scrolls to the introduction, bypassing header navigation;
the next Tab reaches the next interactive element after main's start (approved
contact links, if present). Without activating Skip, Tab reaches the header links
in DOM order, then approved contact links. Shift+Tab reverses that sequence.

Activating Profile focuses main; Experience and Skills focus their respective
H2 targets (each `tabindex="-1"`) and scroll them into view. The focused target
keeps a visible outline. The prototype uses a small anchor handler to demonstrate
this; React must implement and verify the same behavior, including direct hash
entry and history navigation. On direct hash entry or Back/Forward, focus the
matching target when the hash is valid; an empty hash returns to main. Avoid
duplicating history entries when reactivating the current hash.

Do not give headings ordinary Tab stops. Do not set `aria-current="page"` on
every section anchor; these are sections of one page. Project route navigation,
when introduced, follows the MVP's route-heading focus behavior and Back contract.

## States

| State | Visible and interaction behavior |
| --- | --- |
| Approved static profile | Render its complete content immediately. No profile spinner, skeleton, Retry or health status. Backend failure must not hide it. |
| Missing required copy | Design preview uses explicit placeholders. Public implementation cannot be accepted until introduction, experience and skills are approved; do not publish placeholders or fabricate entries. |
| Contact/image absent | Remove that optional region with no reserved blank box or broken image. Required reading order is unchanged. |
| Approved image later added | Confirm file/rights/alt first. Content image has descriptive alt; decorative image has empty alt. Constrain width and preserve aspect ratio without pushing text off screen. |
| Project route unavailable | Under the proposed staged decision, omit both Projects and View projects. No `href="#"`, disabled link or substitute destination. |
| Project route available later | Show Projects and View projects pointing to `/projects`, after route checks; preserve profile content and reading order. |

Do not add live regions to static content. Loading/error/empty project states
remain in the MVP spec and are outside this prototype. If fetching profile content
is proposed later, return the new loading/error requirements for a design decision.
