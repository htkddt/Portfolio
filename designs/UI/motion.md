# Profile motion and avatar handoff

This document accompanies the self-contained [preview](profile.html),
[interaction design](../UX/profile.md), [profile spec](../../specs/profile.md) and
[verification cases](../../tests/profile.md). It defines the next React design;
the current React implementation remains the prior version until Developer ports it.

## Motion contract

| Trigger | Normal motion | Reduced motion / fallback |
| --- | --- | --- |
| First hero render | Four decorative SVG traces draw from dash offset 1 to 0 over 1600ms, easing cubic-bezier(.22,.61,.36,1); cyan pair delays 120ms. The static circuit underlay is always visible. | Show complete traces immediately. No animation or delayed content. |
| Experience enters viewport | At 20% intersection, each role animates opacity .65→1 and translateY 8px→0 over 420ms with the same easing. Run once, then unobserve. | All content is already visible; observer adds no animation. Without JS/IntersectionObserver, keep the same static content. |
| Open role or skill details | Native open state takes effect immediately; inner text fades .65→1 and moves -4px→0 in 180ms ease-out. | Instant open. |
| Close details | Native immediate close; focus stays on summary. No artificial exit delay. | Same immediate close. |
| Replay (prototype only) | On explicit click, return to and focus main, then restart decorative traces. No history write. | Disabled. Do not port this review control to the public page. |
| Preference changes to reduce | CSS removes trace/disclosure animation and transition; cancel in-flight Web Animations and show final geometry/content. | Navigation/disclosures remain usable. |

All animations are finite and last less than two seconds. Never start an endless
pulse or automatic carousel. Avoid smooth-scroll dependency; navigation and focus
take effect immediately. Decorative SVG and PCB grid are aria-hidden, not controls.
Motion conveys identity, not essential information, loading, success or skill level.
Do not put profile prose at opacity 0 while waiting for an observer.

Use CSS keyframes for trace/disclosure animation and a small IntersectionObserver
plus Web Animations for milestones. No animation library or new dependency is
required. In React, clean up observers, media listeners and active animations on
unmount. Repeated mounting must not accumulate handlers. Use the live media query,
not an initial-only preference snapshot. Native details provides keyboard/state
semantics; preserve that behavior if extracting React components.

## Avatar contract

The intended React field is `profile.avatar = { src: '' }`, configured in the
existing `frontend/src/profile.js`. This design revision documents that field;
Developer adds it when updating React. Empty src means initials, with no network
request. A local approved image can later use a public asset URL such as
`/images/profile.webp`; the example is a path convention, not an existing asset.

The preview has the same single `avatar.src` configuration near the bottom of its
HTML. On image load, reveal it over the fixed initials frame. On error, keep or
restore initials. Reserve dimensions before load; object-fit cover and centered
crop. Adjacent name identifies the person, so the avatar/image use empty alt and
aria-hidden container. No broken image icon, empty control or initials animation.

No portrait has been supplied for this revision. Do not create a synthetic likeness
or extract an unapproved image. No upload, persistent file storage, admin route,
API or authentication change belongs to this handoff. Provide README instructions
for changing the single config field when implementing React, and leave any admin
upload scope decision to Leader.

## Content mapping

Use the existing two experience objects and exact month ranges. Display
`contributions[0]` as each card's highlight and `contributions.slice(1)` inside
its disclosure: six/latest and five/earlier contributions total remain available.
Keep project/technologies inside the same disclosure. Preserve all five skill
groups/32 labels, with only group names and counts initially visible.

The new introduction is a short synthesis of sourced embedded/C++ tool work.
Keep the full sourced introduction available in the data module; add a concise
display summary for the new hero rather than silently losing the source paragraph.
The second expertise group separates verified engineering-tool skills from
“This portfolio: React + NestJS”. It does not assert a web employer or commercial
React experience. No original CV or unrelated personal fields are included.
