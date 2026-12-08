# Profile interaction design

Design candidate; confirmation gates are in [the profile spec](../../specs/profile.md).
Editable preview: [profile.html](../UI/profile.html). All bracketed preview text is
sample content, with no personal facts. The review banner belongs only to the
prototype.

## Reading order and structure

1. A skip link, revealed on focus, targets `main#main` with `tabindex="-1"`.
2. Header: approved display name as plain text and a labeled primary navigation.
   Candidate links: Profile → `#main`, Experience → `#experience`, Skills → `#skills`.
3. Main: one H1 containing the approved display name, followed by a short
   introduction. Keep text to about 65 characters per line.
4. Experience: H2, then entries in the approved reverse chronological order.
   Each entry has an H3 role, organization, date range and contribution bullets.
   Dates wrap above the entry body on small screens rather than being clipped.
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
| Reading column | Maximum 46rem; introduction maximum 65ch. |
| Side padding | 1.25rem on small screens, 2rem from 48rem viewport width. |
| Flow | One column throughout; header wraps and navigation moves below the name below 48rem. |
| Type | Existing `system-ui, sans-serif`; body 1rem / 1.6; H1 fluid 2.25–3.5rem, no fixed text height. |
| Rhythm | 4/8 px derived spacing; section separation 3.5rem small and 5rem large. |
| Colors | Canvas #fafafa, surface #ffffff, text #202124, secondary #525866, accent #174ea6, border #d9dde3. |
| Focus | 3px #174ea6 outline, 3px offset; reserved surrounding space, never clipped. |
| Links | Underlined in body; navigation has underline on hover/focus; do not rely on color alone. |
| Targets | Navigation/contact controls at least 44 × 44 CSS px, with wrapping labels. |
| Overflow | Flex children may shrink; long public words and URLs wrap; no line clamp. |

At 360/768/1440 CSS px and at 200% text size, preserve DOM order, readable text
and every action. At browser zoom, use available CSS viewport width without fixed
heights or transforms. Border colors are decorative; text and focus carry meaning.
Keep system colors in forced-color mode and avoid removing outlines.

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
