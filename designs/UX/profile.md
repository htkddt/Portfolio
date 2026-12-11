# Chip and web profile interaction design

Current design revision: 11 December 2026. This direction responds to Kiet's
request for a sharper identity, less visible prose, more motion and an avatar.
It supersedes the earlier Engineering Journal composition in the standalone
[preview](../UI/profile.html). The React app still has the previous design;
Developer will port this revision on the same branch and PR.

Professional facts come from the verified `frontend/src/profile.js` at the
content handoff. All two roles, exact month ranges, 11 contributions and 32
skills are retained. The shortened introduction is a synthesis of that content.
React/NestJS describe this portfolio's stack, not a newly claimed employment
history. See [specification](../../specs/profile.md) and
[motion/avatar handoff](../UI/motion.md).

## Reading and visual order

1. Skip to content → header name/mark and Profile, Experience, Skills links.
2. Hero: initials/avatar beside the H1 name, Software Engineer label, a single
   introduction sentence and Explore experience anchor.
3. Two compact expertise groups: embedded software (ARM GIC, C/C++, SCP, Linux)
   and engineering tools/web (C++ tools, Python, TCP/IP). React + NestJS is
   explicitly labeled as the portfolio stack.
4. Experience H2: newest role first, then earlier role. Each has exact dates,
   role, organization and its first sourced contribution visible by default.
5. A native details/summary per role exposes project, technologies and remaining
   contributions. Neither the role nor its first contribution is duplicated.
6. Toolkit H2: five original skill groups as native disclosures. Their original
   labels and counts remain visible; opening a group shows all its skill labels.
7. Footer. Review-only notice and replay control belong to the prototype and
   must not become public application content.

No invented annual milestones, metrics, proficiency levels or employer web
claims. Dates remain May 2026–Present and Jun 2024–May 2026. Choosing the first
existing contribution as the highlight is a presentation decision, not new copy.

## Responsive composition

| Property | Candidate |
| --- | --- |
| Container | Maximum 76rem, with 1.25rem side padding below 48rem and 2rem above. |
| Hero desktop | From 64rem (1024 CSS px), identity/prose and decorative chip illustration use 1.75:1 columns. Expertise groups sit in two equal columns underneath. |
| Body desktop | Experience / toolkit columns at 1.65:1. Timeline order is unchanged. |
| Mobile/tablet | Below 64rem, hero and body use one reading column; PCB artwork becomes a faint, absolutely positioned decorative layer. Expertise groups stack below 48rem. |
| Avatar | 4.5rem small / 6rem from 48rem, square crop beside name, initials visible until an image loads. No reserved full-width portrait panel. |
| Type | System sans-serif prose, monospace labels/dates/navigation. H1 fluid 2–3.75rem. No fixed text heights or line clamps. |
| Palette | Canvas #0b151c; panel #12232d; raised/chip #192e39; text #edf5fa; secondary #b2c6d0; green #a5e79c; cyan #8bd9ed; decorative line #34515e. |
| Focus | 3px green outline, 4px offset, never clipped; system Highlight in forced colors. |
| Targets | Navigation, Explore experience, disclosure summaries and preview controls at least 44px high and 44px wide. |

At 360/768/1440 CSS px, doubled text and 200% browser zoom, retain wrapping,
DOM order, readable summaries and all content. Extra prose appears only on
request. An expanded role grows naturally and pushes later content down without
overlays or internal scrolling. Expanded groups never make skill tags interactive.

## Keyboard and disclosures

First Tab reveals Skip to content. Enter focuses main and bypasses the header.
Without activating Skip, forward order is header Profile → Experience → Skills
→ Explore experience → newest role summary → earlier role summary → the five
skill summaries → prototype replay. Shift+Tab reverses the same order.

Role/group summaries are native controls: Enter and Space toggle them, focus
stays on the summary, and the browser exposes expanded/collapsed state. Several
items may stay open. They do not write history or move focus into prose; closing
restores compact content immediately. No custom button inside summary, manual
ARIA state, tab trap or hidden focusable children. With JavaScript disabled,
native disclosures and anchor destinations still work; content is never gated
on animation or IntersectionObserver.

Profile targets main; Experience targets its H2; Skills targets Toolkit H2. Main
and H2 targets have tabindex -1 and visible focus. Direct hashes, reload,
Back/Forward and reactivation use the existing focus/history contract. No automatic
focus on initial load without a hash, and no positive tabindex.

## Avatar and motion states

Empty or invalid image source: show HK initials. Valid source: cover-crop the
image in the same frame with no layout shift. A delayed image keeps initials
until load. The avatar is redundant with the adjacent H1, so the entire visual
is decorative and omitted from the accessibility tree. Image upload/admin flows
are outside this design; the documented React contract is a single profile.avatar
configuration field. Do not invent a public edit/upload button.

PCB traces draw once in 1.6 seconds; timeline entries settle once when scrolled
into view; disclosures have a brief opening transition. There is no infinite
loop, flashing, page parallax or scroll hijack. Reduced motion keeps the same
complete layout, final trace geometry and instant disclosures with all animation
disabled. Changes to the preference apply while the page is open. See the
[motion handoff](../UI/motion.md) for durations and implementation boundaries.

Project destinations, contact, original CV download and yearly lessons remain
outside this revision. Keep working Profile/Experience/Skills anchors and the
existing temporary Projects omission pending the owner's final decision.
