# Changelog

## 0.4.0

- Title Case in place of all caps (Steve, 2026-12-09: "I prefer title case throughout."). `text-transform: uppercase` is gone from `.rg-eyebrow`, `.rg-section-label` and every component that had it: Badge, Tabs, AppTabBar, SiteHeader nav, SectionHeading, StatTile, ProgressBar and ScoreScale. Labels now render as typed, so write them in Title Case. Body copy, messages and descriptions stay sentence case.
- Tracking: the 0.1em letter-spacing existed only for caps, so `tracking-eyebrow` is now 0 and the `eyebrow`, `section-label` and `print-label` styles use 0. Components keep reading `var(--tracking-eyebrow)`, so apps pick up the change with no code edit. The 0.1em figure is gone from the docs.
- The My games result badge (Won, Lost, Tied) is no longer a special case: every badge is Title Case now.
- Docs: brand book copy rules, component docs, `SKILL.md`, `README.md`, the eyebrow guideline card, the UI kits (including Elevate) and the Elevate handoff drop uppercase and the matching tracking. Sample text in tokens (`eyebrow`, `section-label`, `print-label`) is Title Case.
- Apps and sites that typed labels in caps by hand, or applied `text-transform: uppercase` themselves, need to change those too.
## 0.3.0

- App radii (Steve and Aaron, 2026-12-07, from the approved app polish comps): new tokens `radius-app-control` 12px (buttons, chips, option tiles, inputs, segmented tracks, toasts, icon buttons), `radius-app-card` 16px (cards, panels, dialogs), `radius-app-sheet` 20px (a sheet's top corners), `radius-app-inner` 10px (a segment in a track, the date chip), `radius-app-tag` 8px (team and number tags) and `radius-app-badge` 6px. Rounded corners on every RiseGame app screen; print, PDF and share images keep the web radii. Web tokens and the React components are unchanged.
- My games results (Steve, with Aaron and Kaycee, 2026-12-07): new tokens `result-win` (accent), `result-loss` #B3261E, `result-loss-dark` #FF6B5B and `result-tie` (mute), from web Tracker. Each finished game is a card with a 6px result bar and a filled title case badge (Won, Lost, Tied). The loss red is the one allowed exception to "no urgency reds", scoped to My games rows; the bar is the one exception to "no colored left borders"; the title case badge is the one exception to uppercase badges. The brand book gets a **Results on My games** section with the row card spec (16px radius, date chip, score, badge).
- Shared app controls (approved comps, 2026-12-07, as shipped): primary label in Roboto 700, secondary outline at 1.5px, chips on the white card fill with a 2px accent border and 700 label when picked, sheets with a 20px top radius, dialogs at 16px. Recorded in the new **The RiseGame app** section and in the `Button`, `Badge`, `Card`, `SectionCard`, `Dialog` and `Input` docs.
- App decisions from the 2026-12-07 call with Aaron and Kaycee: parent tabs Tracker, Reports, Capture, Account (coach: Tracker, Capture, Team, Account); the athlete picker is a dropdown and adding an athlete lives under Account; sport icons on the sport buttons; a stopwatch (`timer`) icon for Tools, not a wrench; no light and dark toggle in the header (Screen colors sits on Account); fields and courts run full width in every sport.
- Safe and Out show words only, no stick figures (Steve, 2026-12-07).
- Iconography: two approved app exceptions to Lucide, web Tracker's sport icons (risegame-whiteboard `SportIcon.tsx`) and the comps' play icons (2026-12-07). `Icon` registers `timer`, `gauge` and `file-chart-column` for the app's Tools button and tabs.
- **Where green goes** is one list again, with the share card and report chart marks (2026-12-02), the live field's ball line and dot (Steve, 2026-12-03) and the My games win bar and Won badge (Steve, 2026-12-07) in it. Section cards keep the gray hairline (Steve, 2026-12-01).
- Guideline cards: the radius card shows the app radii and the semantic color card shows the result colors.
- Brand book: **Lists of tools and items** now matches the 0.2.0 `ToolList` (one card on the theme's card fill, striped rows, paper tile on light) instead of the old dark-only card.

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
