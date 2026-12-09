# SectionCard

A labeled section of a product screen: a Title Case section header above one white card on the paper page, with a 1px gray hairline.

    <SectionCard label="Jump back in" onDark padding="12px 16px">…</SectionCard>
    <SectionCard label="Tools" onDark><ToolList>…</ToolList></SectionCard>

The consumer provides
- `label`: the section name. It is set in `section-label` (13px Title Case) in `text-heading` ink on light and `text-inverse` white on dark, never mute, never accent.
- Children: a ToolList (leave `padding` at 0) or free content (pass `padding`).
- `onDark` on black chrome.

Spacing
- Stack sections in a column with `gap: var(--section-gap)` (32px). The header sits `--section-label-gap` (10px) above its card, so the space above a header is larger than the space below it.
- Card content has `--card-pad` (16px) padding. The card carries the full-strength `shadow-card` on light and no shadow on dark.

Outline
- The card border is a 1px gray hairline: `border-section` (#D6D6D6) on light, `border-dark` (#2E2E2E) on dark.
- Steve, 2026-12-01: too much green on the screen, so the hairline replaces the 1px accent outline of option C (2026-11-27). Green stays on the one primary button, selected states and the active tab.
- In the RiseGame app the card takes the 16px app radius (`radius-app-card`). Printed section cards keep 8px with no shadow.

Don't
- Use dashed borders, accent borders, or a label set into the border line (the live Tracker style).
- Nest a SectionCard inside another.
