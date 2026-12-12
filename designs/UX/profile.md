# Chip and web profile interaction design

Current design revision: 12 December 2026. This direction responds to Kiet's
request for a sharper identity, less visible prose, more motion and an avatar.
It supersedes the earlier Engineering Journal composition in the standalone
[preview](../UI/profile.html) and is implemented in React on the same branch/PR.

Professional facts come from the verified `frontend/src/profile.js` at the
content handoff. All two roles, exact month ranges, 11 contributions and 32
skills are retained. The shortened introduction is a synthesis of that content.
The Overview uses the two sentences supplied in the latest handoff. The
portfolio-stack line and aggregate date beside Experience are omitted; dates
remain in each role. See [specification](../../specs/profile.md) and
[motion/avatar/contact handoff](../UI/motion.md).

## Reading and visual order

1. Skip to content → Kiet Huynh chip/web brand link → Profile, Experience, Skills.
   The brand links to #main and focuses the introduction, with accessible name
   “Kiet Huynh — introduction”.
2. Hero: initials/avatar beside the H1 name, Software Engineer label, a
   two-sentence Overview and Explore experience anchor. Filled contact links
   appear immediately beneath the H1, beside the avatar, before that anchor.
3. Two compact expertise groups: embedded software (ARM GIC, C/C++, SCP, Linux)
   and engineering tools/web (C++ tools, Python, TCP/IP).
4. Experience H2: newest role first, then earlier role. Each has exact dates,
   role, organization and its first sourced contribution visible by default.
5. A native details/summary per role exposes project, technologies and remaining
   contributions. Neither the role nor its first contribution is duplicated.
6. Toolkit H2: five original skill groups as native disclosures. Their original
   labels and counts remain visible; opening a group shows all its skill labels.
7. Footer. The preview notice, Preview only panel and Replay intro motion
   control are removed entirely. A small pause/resume control attached to the
   chip controls its default automatic loop; this is not a replay panel.

No invented annual milestones, metrics, proficiency levels or employer web
claims. Dates remain May 2026–Present and Jun 2024–May 2026. Choosing the first
existing contribution as the highlight is a presentation decision, not new copy.

## Responsive composition

| Property | Candidate |
| --- | --- |
| Container | Maximum 76rem, with 1.25rem side padding below 48rem and 2rem above. |
| Hero desktop | From 64rem (1024 CSS px), identity/prose and chip illustration use 1.5:1 columns. Expertise groups sit in two equal columns underneath. |
| Body desktop | Experience / toolkit columns at 1.65:1. Timeline order is unchanged. |
| Mobile/tablet | Below 64rem, hero and body use one reading column; the full-contrast chip has its own row, without covering text. Expertise groups stack below 48rem. |
| Avatar | 4.5rem small / 6rem from 48rem, square crop beside name, initials visible until an image loads. No reserved full-width portrait panel. |
| Type | System sans-serif prose, monospace labels/dates/navigation. H1 fluid 2–3.75rem. No fixed text heights or line clamps. |
| Palette | Canvas #0b151c; panel #12232d; raised/chip #192e39; text #edf5fa; secondary #b2c6d0; green #a5e79c; cyan #8bd9ed; decorative line #34515e. |
| Focus | 3px green outline, 4px offset, never clipped; system Highlight in forced colors. |
| Targets | Brand, navigation, filled contact links, Explore experience, summaries and motion control at least 44px high and 44px wide. |
| Skill tags | One scoped style for every tag: zero item margins, 1px borders, 2rem minimum height, .8125rem/1.5 text, inline-flex centering. Contribution-list margins/padding apply only inside role disclosures. Tags in the same row share top/bottom edges and text alignment. |
| PCB paths | Four widely spaced signal routes on a 480×320 viewBox. Static tracks #628f9f at 2.5px, animated green/cyan overlays at 3px; non-scaling strokes preserve thickness on mobile. Dot grid uses 32-unit spacing. |

At 360/768/1440 CSS px, doubled text and 200% browser zoom, retain wrapping,
DOM order, readable summaries and all content. Extra prose appears only on
request. An expanded role grows naturally and pushes later content down without
overlays or internal scrolling. Expanded groups never make skill tags interactive.

## Keyboard and disclosures

First Tab reveals Skip to content. Enter focuses main and bypasses the header.
Without activating Skip, forward order is brand → Profile → Experience → Skills
→ filled contact links in config order → Explore experience → pause/resume motion
→ newest role summary → earlier role summary → five skill summaries. Reduced
motion removes the motion control from the order. Shift+Tab reverses the sequence.

Role/group summaries are native controls: Enter and Space toggle them, focus
stays on the summary, and the browser exposes expanded/collapsed state. Several
items may stay open. They do not write history or move focus into prose; closing
restores compact content immediately. No custom button inside summary, manual
ARIA state, tab trap or hidden focusable children. In the standalone HTML with JavaScript disabled, native disclosures and anchor
destinations still work. The React app needs JavaScript, but its content is never
gated on animation or IntersectionObserver.

Brand and Profile target main; Experience targets its H2; Skills targets Toolkit H2. Main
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

Contacts are an ordered array of {label, url} entries in the same configuration
as the avatar. Render only filled labels with an absolute http/https or nonempty
mailto URL. Show full text labels, not icon-only controls. Link names combine the
visible label and “contact Kiet Huynh”; no forced new window. Empty/invalid entries
leave no blank heading, row or Tab stop. The shipped contacts array is empty;
example/demo URLs are test fixtures, not personal destinations.

The chip signal runs gently in a 5-second loop by default, with two pairs phased
apart and static tracks always readable. The adjacent pause/resume button keeps
focus and never restarts navigation. Timeline entries settle in 420ms, with a
560ms marker accent; native disclosures open in 240ms. Reduced motion keeps final
static traces, removes the motion control and disables all animation. Preference
changes apply live. Without JavaScript, traces stay static and native disclosures
still work. No flashing, page parallax or scroll hijack. See the
[motion handoff](../UI/motion.md) for the implementation contract.

Project destinations, original CV download and yearly lessons remain
outside this revision. Keep working Profile/Experience/Skills anchors and the
existing temporary Projects omission pending the owner's final decision.
