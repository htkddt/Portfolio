# Profile motion, avatar and contact handoff

This document accompanies the self-contained [preview](profile.html),
[interaction design](../UX/profile.md), [profile spec](../../specs/profile.md) and
[verification cases](../../tests/profile.md). It defines the next React design;
the current React implementation remains the prior version until Developer ports it.

## Motion contract

| Trigger | Normal motion | Reduced motion / fallback |
| --- | --- | --- |
| Hero shown | Four SVG signal packets travel along static tracks in a 5-second linear loop. Cyan pair phases by -2.5 seconds. Start automatically once JS controls are available. | Show continuous complete static traces; no packets or delayed content. Without JS, keep static artwork. |
| Pause/resume circuit motion | Small integrated control pauses/resumes signal time, keeps focus and leaves history/scroll unchanged. It replaces no navigation and is not a replay panel. | Control is hidden and absent from Tab order. |
| Experience enters viewport | At 20% intersection, each role animates opacity .65→1 and translateY 8px→0 over 420ms, cubic-bezier(.22,.61,.36,1). Its marker scales .5→1.4→1 over 560ms. Run once, then unobserve. | All content is already visible; observer adds no animation. Without JS/IntersectionObserver, keep the same static content. |
| Open role or skill details | Native open state takes effect immediately; inner text fades .6→1 and moves -6px→0 in 240ms with the same easing. | Instant open. |
| Close details | Native immediate close; focus stays on summary. No artificial exit delay. | Same immediate close. |
| Preference changes to reduce | CSS removes trace/disclosure animation and transition; cancel in-flight Web Animations and show final geometry/content. If the disappearing motion control had focus, transfer it to Explore experience. | Navigation/disclosures remain usable. |

Only the decorative chip signal loops; no flashing or looping prose/markers.
Remove the old Preview only panel, Replay button and top preview notice.
Avoid smooth-scroll dependency; navigation and focus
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

The preview uses the `avatar.src` member in its single `profile-config` JSON
block near the bottom of the HTML. On image load, reveal it over the fixed initials frame. On error, keep or
restore initials. Reserve dimensions before load; object-fit cover and centered
crop. Adjacent name identifies the person, so the avatar/image use empty alt and
aria-hidden container. No broken image icon, empty control or initials animation.

No portrait has been supplied for this revision. Do not create a synthetic likeness
or extract an unapproved image. No upload, persistent file storage, admin route,
API or authentication change belongs to this handoff. Provide README instructions
for changing the single config field when implementing React, and leave any admin
upload scope decision to Leader.

## Contact configuration contract

The same React data module should hold `profile.contacts`, an ordered list of
`{ label, url }` records alongside `profile.avatar`. This design documents the
contract; Developer adds these fields to the React implementation. The standalone
preview reads both from one `profile-config` JSON block. Its shipped contacts
array is empty because no personal destinations have been supplied.

```json
{
  "avatar": { "src": "" },
  "contacts": [
    { "label": "Facebook", "url": "" },
    { "label": "LinkedIn", "url": "" },
    { "label": "Email", "url": "" },
    { "label": "Other platform", "url": "" }
  ]
}
```

Fill a label and absolute https/http URL, or `mailto:address` for email. Trim
surrounding whitespace; omit missing labels, empty destinations, invalid URLs,
unsupported schemes and an empty `mailto:`. Set visible labels with textContent
or ordinary React text, never interpret them as HTML. Render anchors in config
order under the name beside the avatar. Empty lists create no row or heading.
Each link has an accessible name containing its visible label and the owner name;
use the browser's normal same-tab link/mail handler behavior. Do not open or send
email during automated checks; inspect href and keyboard focus instead.

Facebook and LinkedIn require no fixed icon set. Any other platform uses the
same label/URL fields. Blank examples above are not links and must stay invisible.
Fixture screenshots may show clearly labeled demos on example.com and an
example.com email address; they are separate from the shipped empty configuration.
No CV email, inferred social handle, form, admin screen or persistence API is added.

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
