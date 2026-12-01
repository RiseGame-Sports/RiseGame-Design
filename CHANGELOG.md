# Changelog

## 0.2.0

- Print type scale (Steve, 2026-12-01): two new type groups for paper, "Print display" and "Print body". `print-h1` 20pt, `print-h2` 15pt, `print-h3` 12pt and `print-h4` 10pt in Barlow Condensed 700; `print-body` 8pt, `print-body-medium` 8pt, `print-small` 7.5pt and `print-label` 7pt uppercase with 0.1em tracking in Roboto. Print only, never on screens. Printed body text stays at 8pt or more.
- Section cards go back to a gray hairline (Steve, 2026-12-01: too much green on the screen). `border-section` is now `rg-card-line` (#D6D6D6) on light; on dark `SectionCard` uses `border-dark` (#2E2E2E). This replaces option C below. Green stays on the one primary button, selected states and the active tab; the trend line, pitch pad and join request rulings are unchanged.
- Style A for setting sections apart (2026-11-25). Light page ground (`surface-page`) is paper #F2F2F2; cards stay white. `border-default` is the card hairline #D6D6D6 (new `rg-card-line`); the light `AppTabBar` is white with that hairline so it separates from the paper page. New tokens: `surface-row-alt`, `surface-dark-row-alt`, `section-gap` (32px), `section-label-gap` (10px), `card-pad` (16px), `size-section-label` (13px) and the `section-label` type style with `.rg-section-label`. `SectionCard` headers are ink (white on dark) in `section-label`, and `SectionCard` and `ToolList` carry `shadow-card` on light. `ToolList` stripes every second row (`striped`, `ToolRow` `alt`). Light pixels change; dark changes only in the row tint.
- Section outline, option C (Aaron, 2026-11-27). New token `border-section` (`rg-accent`, #1DFE1B): `SectionCard` takes a 1px accent outline on light and dark in place of the gray hairline. Other cards keep `border-default`. The brand book also records the Nov 27 rulings: trend lines are green with a faint flat fill (no gradient), Called strike and Swinging strike get a 1px accent outline on the live pitch pad, and join requests show a filled Approve beside an outlined Decline.
- Docs and the Elevate kit follow the Nov 27 rulings: README, SKILL.md, `Button` and `Card` docs point at **Where green goes** instead of the three-moment budget, and the Elevate sparkline and trend panel stay accent in light mode (no switch to ink), with a flat 12% accent fill under the line.
- `Logo` moves to `@risegame/design-system/logo`; `SiteHeader` and `Testimonial` move to `@risegame/design-system/marketing`. Importing the main entry no longer emits the eight logo PNGs; an app gets them only when it imports `@risegame/design-system/logo`. Breaking for imports of those three from the main entry.
- `AppTabBar`: follows the theme. Light is the default (white bar, #D6D6D6 hairline top border, ink active, mute inactive); `onDark` keeps the dark bar (white active, #9A9A9A inactive).
- `AppTabBar`: items take `lines` (a two-line label) and `buttonProps` (spread onto the tab's button); the bar takes `compact` (icon beside the label, 44px row, 6px gap).
- `Button` and `IconButton` apply hover colors only where the device has hover, through the new internal `shouldHover()`. A tap on a phone no longer sticks the hover state.

## 0.1.0

- Initial design system package: tokens, base styles, brand marks and 31 React components.
- Test harness (`npm test`) and CI that rebuilds and fails on stale committed output.
- Removed the UMD bundle.
- Fonts and icons are bundled: `dist/fonts/` and `fonts.css` replace Google Fonts, and `Icon` draws `lucide-react` glyphs instead of masks from unpkg. New `registerIcons` export for app-specific glyphs.
