Youth-sports software for leagues, coaches, parents and athletes. The through-line of the
brand is **upgrade**: better versions of things leagues already do. Not disruption, not
replacement.

**Brand in one line:** black field, white mark, neon green trail, rocket rising through the **R**.
Momentum, not sport-clipart.

---

## Sources this system was built from

Everything here is derived from the brand pack (logo masters and the brief, both in `docs/sources/`) plus the live public site.
No Figma file was provided. Since December 2026 the RiseGame app sections (Results on My games, The RiseGame app) also draw on the approved app polish comps (Steve and Aaron, 2026-12-07) and the shipped Flutter app, whose values win where the two differ.

| Source | What came from it |
|---|---|
| `docs/sources/design.md`: internal design brief, locked from Aaron's Sep 5 2026 logo pack, live risegame.com and the Aug 28 brand book | Color values, type roles, radius rules, product names + jobs, logo rules, do/don't list |
| The Sep 5 2026 logo pack (`*.png` / `*.ai` / `*.eps` / `*.psd`) | The marks in `assets/logos/` (PNGs trimmed and recolored programmatically); PNG masters in `docs/sources/` |
| `docs/sources/RG QR Code.jpg` | `assets/qr/risegame-qr-code.jpg` |
| https://risegame.com/ and https://www.risegame.com/products | Verbatim marketing copy, testimonials, nav structure, product one-liners |
| Referenced in the brief but **not supplied**: `/workspace/risegame-brand-guidelines.md` §5 (full voice), `/workspace/risegame-logos/from-site/risegame-logo.svg`, licensed font files | Gaps flagged below |

**Scope:** RiseGame only. **GroundsPal is a separate mark**; do not mix it into RiseGame
chrome until a GroundsPal chapter exists.

## Products

| Product | Job | Access |
|---|---|---|
| Tryout Scheduler | Parents sign up for tryout slots | https://signups.risegame.com |
| Tryouts By RiseGame | Coaches score athletes on the field | App Store / Play |
| Draft | Teams from evaluation scores | League Draft app |
| Reports | Parent-readable evaluation breakdown | After tryouts |
| Elevate | Year-round athlete tracking | App Store / Play |
| GroundsPal | League ops, separate brand | https://groundspal.com |

Connected flow for league admins: **Scheduler → Tryouts → Draft**, then Reports / Elevate as
relevant. Never say "Core". Elevate is Elevate. Do not invent interconnection claims.

---

## CONTENT FUNDAMENTALS

**Voice.** Confident, calm, precise. Momentum without panic. Practical, plain-spoken, written
from inside youth sports rather than above it. Warm about how hard volunteer-run leagues are;
never salesy, never corporate.

**The five moves that make it sound like RiseGame**

1. **Upgrade, not disrupt.** Frame everything as upgrading the league, teams, coaches and players.
2. **Insider, not vendor.** "Our team comprises parents, coaches, and board members who have
   traveled the complex journey of youth athletics." The origin story belongs near the front of
   anything long-form.
3. **Pain-point first, feature second.** Name the mess, then show the fix. The canonical example
   is the Scheduler line: *"Create time slots, share a link with parents, and let the system handle
   the rest: no phone calls, no spreadsheets, no chaos."*
4. **Transparency for parents.** The peek-behind-the-curtain angle (what do the coaches actually
   think about my player?) is distinctive and no competitor says it out loud.
5. **Two audiences, two registers.** Admins and coaches get efficiency and fairness. Parents and
   players get visibility and development. Same voice, different proof points.

**Mechanics**

- Short sentences. Active verbs. One idea per line. Em-dash bullets.
- Tight beats thorough: when copy runs long, cut it.
- Headlines: short, present tense, product or job in the line. *"Simplify Your Tryouts With
  RiseGame."* *"Empower Youth Sports with RiseGame."*
- Second person for the reader ("your league", "your athlete"); first-person plural for RiseGame
  ("our team", "we recognize"). Never "I".
- **Title Case for marketing headlines** (as the live site does), sentence case for product-UI
  headings and labels, **UPPERCASE only** for nav, eyebrows, badges and tags. One exception: the
  Won, Lost and Tied result badges on My games are title case words, not caps (Steve, 2026-12-07).
- Say **evaluation scores**, not bare "scores".
- Name in type: **RiseGame**, one word, R and G capitalized.
- **No emoji.** Anywhere.
- No urgency language or styling: no countdowns, no "LAST CHANCE", no red alarms. The one red in
  the system is the loss color on My games rows, a scoped exception (see Results on My games).
- No fabricated traction, testimonials or roadmap-as-live. Testimonials are verbatim from
  risegame.com/testimonials only.
- CTAs: one job per button. The locked league-admin meeting CTA is `info@risegame.com`; demo
  video is https://risegame.com/tutorials/. App Store links only when the message is
  app-download specific.

**Error and empty copy.** Explain, do not scold: "Add the name on the roster." Empty states name
the mess and offer the fix, in the product's own voice.

---

## VISUAL FOUNDATIONS

**The system in one sentence:** high-contrast black / white / neon, flat and tech, with one
accent doing all the work.

**Color.** Black `#000000` field, ink `#161616` headlines on light, white `#FFFFFF` marks and
surfaces, paper `#F2F2F2` as the light page ground and chrome, mute `#666666` secondary text, and exactly one accent:
`#1DFE1B`. The logo trail `#78F951` lives **inside the mark files only**; it is never a second
button color. Retired / forbidden greens: HubSpot `#00FF03`, social `#7ED957`, site leftover
`#3EC96B`. Dark chrome adds `#0B0B0B` / `#161616` / `#242424` surfaces, `#2E2E2E` lines and
`#9A9A9A` muted type. Both chromes are legal: black with white type and neon accents, or white /
`#F2F2F2` with `#161616` type and neon buttons.

**Type.** Barlow Condensed 700 for every headline (line-height 1.02 to 1.08, no extra tracking);
Roboto for body, UI and buttons: 400 body, 500 links and buttons, 700 for nav, eyebrows, badges
and tags at 12px uppercase with 0.1em tracking. Two families, never a third. Fallbacks: Arial,
then system sans. Paper gets its own scale in pt (`print-h1` 20pt down to `print-h4` 10pt, body
8pt, small 7.5pt, labels 7pt), used only for printed pages such as the game report and never on
screens. Printed body text never goes below 8pt.

**Spacing and layout.** 4px base scale (4 → 128). Content max 1200px, prose max 720px. Marketing
sections run 96px vertical (48px tight); product UI works on 16 / 24px gutters, with 32px between sections and 16px inside cards. Controls are 32 /
40 / 48px tall; app rows and tab bars never go below the 44px tap minimum. Layout is a plain
top-to-bottom stack of full-width bands (dark band, light band, dark band) with the header fixed
in the marketing chrome and app tab bars pinned to the bottom. No sticky sidebars, no floating
action buttons.

**Corner radii.** 2px on web buttons (that is what the site ships). 2 to 8px across web product UI:
2px buttons and badges, 4px inputs and score tiles, 8px cards. Full radius is reserved for radio
dots, avatars and score chips. 15px exists only in legacy HubSpot email templates. Nothing is
pill-heavy unless asked.

The RiseGame app is rounder, on every screen (Steve and Aaron, 2026-12-07, from the approved comps):
12px (`radius-app-control`) on buttons, chips, option tiles, inputs, segmented tracks, toasts, icon
buttons and small boxes; 16px (`radius-app-card`) on cards, panels and dialogs; 20px
(`radius-app-sheet`) on a bottom sheet's top corners; 10px (`radius-app-inner`) on a segment inside
a track and on the date chip; 8px (`radius-app-tag`) on team and number tags; 6px
(`radius-app-badge`) on badges. Print, PDF and share images keep the web radii above.

**Cards.** White on the paper `#F2F2F2` page (or `#161616` on the `#000` dark page), 1px hairline border `#D6D6D6` (`#2E2E2E` on dark), 8px
radius, and a whisper of shadow at full strength: `0 1px 2px rgba(0,0,0,.06), 0 1px 1px rgba(0,0,0,.04)` (none on dark). Flat, not floating. Interactive
cards raise to `0 2px 8px rgba(0,0,0,.10)` and swap the border to ink (accent on dark). **No
colored left-border accents** (the one exception is the result bar on My games rows). **No gradient
fills. No skeuomorphism.** In the RiseGame app, cards take the 16px app radius.

**Shadows.** Near-black, low-spread, never colored, three steps only: card, raised, overlay
(`0 8px 24px rgba(0,0,0,.18)` for modals). Inner shadows are used only as hairline dividers.

**Backgrounds.** Solid fills. The only gradient in the whole system is the legibility scrim under
type on photography (`--scrim-bottom`, black 0 to 85%), protection, never decoration. No
repeating patterns, no textures, no hand-drawn illustration, no bluish-purple anything.

**Imagery.** Real youth sports and real leagues: parents on the sideline, kids on the field.
Natural daylight, warm-neutral, unstylized; no heavy grade, no grain, no duotone. Sport lives in
the photo, not in unique copy per sport. The brand pack shipped no photography, so kits use
labeled placeholder blocks (`docs/ui-kits/marketing-site/Photo.jsx`); swap in real photos before use.

**Transparency and blur.** Almost never. Transparency appears in the modal scrim (60% black) and
the photo scrim. There is no frosted glass and no backdrop blur.

**Animation.** Calm and short: 120ms press, 180ms hover and color swaps, 280ms bars and reveals,
all on `cubic-bezier(.2,0,.2,1)`. Fades and color transitions only. Nothing bounces, springs or
overshoots; the rocket rises, it does not wobble.

**Hover states.** The primary button inverts: neon fill → `#242424` fill with a white label.
Outline buttons fill with ink (white on dark). Ghost buttons go accent. Nav links go accent and
gain a 2px accent underline. Rows tint to `#F2F2F2` on hover (`#242424` on dark). Cards raise and darken
their border. Never opacity-fade a control on hover.

**Press states.** 1px downward nudge (`translateY(1px)`), no shrink, no color change beyond the
hover state.

**Focus.** 2px accent outline at 2px offset; the accent is the focus color everywhere.

**Selected states.** Accent, but never as a wash: a 2px accent border on a slot card, an accent
fill on the one chosen score, an accent underline on the active tab.

**Disabled.** 40% opacity, `not-allowed` cursor, no color substitution.

**Logo usage.** Rocket always points up. The trail stays neon green. Clear space on all four
sides is at least the width of the rocket fins. Do not stretch, rotate, shadow, put type inside
the R, replace the trail with a photo, or use the retired circular green R.

## HIERARCHY AND CALLS TO ACTION

Every product screen has one job. The layout, the type and the green all point at it. When a screen feels busy, count the green before changing anything else.

**One primary per screen.** The `rg-accent` fill goes on one button only: the screen's job ("Track Grant's game"). When the state changes the job, the primary moves with it. A game in progress makes "Resume Grant's game" the primary, and "Start a new game" steps down to secondary. Two actions competing for "start here" means the job isn't decided yet. One allowed exception: join requests on the coach Team page. Each request row has a filled `primary` Approve with an outlined `secondary` Decline beside it, so a list of requests shows one primary per row.

**Where green goes.** Accent appears only on:

- the one primary button (and the Approve button on each join request);
- the picked item: an accent border, fill or underline as Selected states describes, never a wash (a picked chip or sport button takes a 2px accent border);
- the active tab or nav item (a 2px bar);
- trend lines (see Trend lines);
- the Called strike and Swinging strike outline, and the In play fill, on the live pitch pad;
- the live field's ball line and ball dot (Steve, 2026-12-03); players, names and every other mark on the field stay white;
- share cards and report charts, on data marks only (hit dots, shooting rings, trend lines) and the logo's own trail (2026-12-02); the number, result and summary stay white or ink;
- a win on My games: the result bar and the filled Won badge (Steve, 2026-12-07; see Results on My games).

Nothing else gets green: not headlines, eyebrows, links, icons, card borders (section cards included), section labels or avatars. Approved by Aaron on 2026-11-27, replacing the earlier three-moment budget. Section card outlines came off the list on 2026-12-01 (Steve). The share card and report marks (2026-12-02), the live field's ball (2026-12-03) and the My games win (2026-12-07) were added after.

**The action ladder.**
- *Primary* is the `Button` `primary`: accent fill with a black label. One per screen.
- *Secondary* is the `Button` `secondary`: a 1px outline in white on dark or ink on light, with no fill. Use it for the second action in a group and for the action on a list row ("Start count", "View report", "Open").
- *Text link* is white or ink, weight 500, underlined. Use it for escapes and switches ("Switch", "See coach tools"). Links turn accent on hover only.
- Never add a second action color. If two buttons look equally important, demote one; don't recolor it.

**Button anatomy.** Labels are Roboto 500, sentence case and centered, with no trailing arrow on a primary. In the RiseGame app the primary label is Roboto 700 and the secondary outline is 1.5px, on the 12px app radius (the approved comps, 2026-12-07). On a phone, stack the primary and secondary full width with the primary on top. On a tablet or wider, put them side by side as equal halves, or at natural width on a page, primary first. `ActionGroup` does this for you: `layout="stack"` on phones, `"row"` on tablets.

**Type carries the hierarchy, not color.** The headline is all `text-inverse` (white) on dark or `text-heading` on light; never color part of it. Eyebrows are uppercase `text-inverse-muted` / `text-muted`, never accent. Supporting copy is muted body text. Size steps do the ranking: display or h1 for the screen's question, Roboto 500 at 16px for row titles, 14px muted for meta lines.

**Lists of tools and items.** Use `ToolList` with `ToolRow` children: one card holding rows, not a grid of separate boxes. Every second row takes the row tint (`surface-row-alt` paper on light, `surface-dark-row-alt` `#242424` on dark); the first row stays on the card fill. Each row has a 40px tile (`rg-paper` on light, `rg-dark-surface-3` on dark; 12px radius in the RiseGame app) with a 22px outline icon in ink (white on dark), a title and a muted meta line, then a labeled `secondary` small button on the right. Don't use icon-only buttons for actions that lack a universal glyph. If a row has no button, the whole row is the tap target and ends in a muted `chevron-right`.

**Sections.** Use `SectionCard`: an uppercase section header above one white card on the paper page (a dark card on dark). The header is ink `#161616` on light and white on dark, never mute, never accent, set in `section-label` (13px, one step above the 12px eyebrow). Sections are 32px apart (`section-gap`) and the header sits 10px above its card (`section-label-gap`), so there is always more space above a header than below it. Cards carry 16px of padding (`card-pad`). Each section card has a 1px gray hairline: `border-section` (#D6D6D6) on light, `border-dark` (#2E2E2E) on dark. In a list card, every second row takes the row tint: `surface-row-alt` paper on light, `surface-dark-row-alt` `#242424` on dark. Steve ruled on 2026-12-01 that the hairline replaces the 1px accent outline of option C (Aaron, 2026-11-27): there was too much green on the screen. The label sits above the card, never set into the top border. No dashed boxes, no accent borders. In the RiseGame app the card takes the 16px app radius (`radius-app-card`); printed cards keep 8px.

**Trend lines.** A green (`rg-accent`) line with a faint, flat green fill under it. The fill is one solid color at low opacity, never a gradient. Use it on season cards, Capture metric tiles and locked reports, where the free plan shows the trend as a preview of what upgrading unlocks. The line stays green on light too, where it is 1.3:1 on white, under the 3:1 minimum for graphics. Kept as decided; label the latest value in text so the line is never the only carrier of the number.

**Live pitch pad.** Called strike and Swinging strike take a 1px accent outline. Ball keeps the default border (`border-default` on light, `border-dark` on dark). In play keeps the accent fill.

**Join requests.** On the coach Team page each waiting family is one row: name and meta on the left, then an outlined `secondary` Decline and a filled `primary` Approve. Approve is the row's primary, the allowed exception to one primary per screen.

**Tab bars and nav.** On light, the bar is white (`surface-card`) with a 1px `border-default` (#D6D6D6) top border, so it separates from the paper page; icons and labels are `rg-ink` when active and `rg-mute` when not. On dark, the bar is dark chrome; they are `rg-white` when active and `rg-dark-mute` when not. The active item gets a 2px accent bar in both. Count badges on a tab are neutral, never accent. Color stays off the icon and label. `AppTabBar` follows this rule.

**Results on My games.** The one place the palette breaks, and the one allowed exception to "no urgency reds" (Steve, with Aaron and Kaycee, 2026-12-07). It matches web Tracker. Each finished game on My games is its own card with a 6px result bar down the left edge and a filled result badge under the score:

- Won: `result-win` (`rg-accent`) bar and badge, black label.
- Lost: `result-loss` #B3261E bar and badge with a white label on light; `result-loss-dark` #FF6B5B with a black label on dark.
- Tied: `result-tie` bar (`rg-mute` on light, `rg-dark-mute` on dark); the badge sits on `rg-line` with a black label (`rg-dark-surface` with a white label on dark).
- A game still going, set up or suspended gets a `border-default` bar and its state word in muted 12px bold where the badge goes, with no fill.

The badge is a title case word (Won, Lost, Tied), Roboto 700 at 12px, 6px radius, 4px by 8px padding. The word carries the result, never the color alone. The reds go nowhere else: not on other screens, errors, destructive actions or closed states, which keep the normal palette.

The row card: 16px radius, 1px `border-default` hairline, white (`surface-card`) fill, at least 84px tall, 8px between cards. Inside, 18px from the left edge, a 46 by 54px date chip with the 10px inner radius (`rg-line` fill on light, `rg-dark-surface` on dark) holds the weekday (12px, ink on light, muted on dark) over the day number (Barlow Condensed 700, 24px). Then the opponent ("vs Owls", Roboto 700 16px) over the muted 14px player line, the score (Barlow Condensed 700, 28px) over the badge, and the "..." icon button. The whole card opens the game. The game in progress sits above the months as its own card with the card shadow and a GAME IN PROGRESS eyebrow.

The Tracker home redesign (Nov 2026) is the worked example of these rules, in phone and tablet, with and without a game in progress. Where the pre-redesign Tracker screenshots in `docs/sources/` disagree with this section (green labels in fieldset borders, a green active tab label), this section wins.

## THE RISEGAME APP

Decisions for the RiseGame app (Flutter, iOS, Android and web) from the 2026-12-07 call with Aaron and Kaycee and the approved app polish comps. Aaron approved every comp except the Safe and Out figures. The shipped app is the reference for values.

**Tabs.** A parent sees Tracker, Reports, Capture, Account, in that order (`clipboard-list`, `file-chart-column`, `gauge`, `user-round`). Reports opens My games. A coach sees Tracker, Capture, Team, Account. Labels stay uppercase in the bar, as Tab bars and nav describes.

**Tracker home.** The athlete picker is a dropdown card under the header: the picked athlete's number in a square, the name, the sport as a muted line and a chevron. It opens the other athletes as a list over the screen. Adding an athlete lives under Account (the Athletes screen); the dropdown also ends with Add an athlete, and with no athletes the card itself is Add an athlete. Below it the sport buttons sit in one row of equal-width option tiles, each with its sport icon over the name; the picked one has the 2px accent border, never a fill. Tools opens from a stopwatch icon (`timer`), not a wrench.

**No light and dark toggle in the header.** Light, Dark or Match my device is the Screen colors setting on the Account tab.

**Fields and courts run full width** in every sport: the baseball and softball field, the basketball court and the volleyball court span the phone's full width, edge to edge, with pills and controls on or under them.

**Safe and Out are words only.** The call buttons after a ball in play show the words, with no stick figures (Steve, 2026-12-07).

**Shared controls** (from the comps, in the shipped app):

- Buttons: 48px tall, 12px radius. Primary is the accent fill with a black Roboto 700 label; secondary is a 1.5px ink outline (white on dark) with a Roboto 500 label; text buttons are underlined.
- Chips: 12px radius on the white card fill (`surface-card`), a 1px `border-default` hairline, Roboto 500 label. Picked: a 2px accent border and a 700 label, never a fill.
- Cards and option tiles: 16px radius, 1px hairline; section cards keep the gray hairline and the card shadow on light.
- Sheets: a 20px radius on the top corners, the overlay surface and the overlay shadow. Dialogs: 16px radius.
- Inputs, segmented tracks, toasts, icon buttons and the tool row's icon tile: 12px radius. A segment inside a track: 10px.
- Badges: 6px radius.

Print, PDF and share images keep their old corners (`radius-sm`, `radius-md`, `radius-card`).

---

## ICONOGRAPHY

**The brand pack contains no icon set**: no icon font, no SVG sprite, no PNG glyphs. The one
piece of proprietary iconography is the rocket / **R** mark itself, which is used as an app icon,
favicon, avatar and small-chrome glyph (`assets/logos/rocket-*.png`, `assets/logos/risegame-r-*.png`). The
live site does the same thing: testimonials use the R mark where an avatar would go.

**Substitution (flagged):** UI icons use **Lucide**, bundled through `lucide-react` and drawn
in `currentColor` (see `src/components/core/icons.js`). Lucide was chosen for
its thin, geometric, uniform-stroke outlines, which sit closest to the flat / minimal / tech
direction in the brief. **This is a substitution, not a brand decision**. If RiseGame has a real
icon set, replace the components in `icons.js` (and run `npm run build`) and the whole system follows.
Apps add glyphs the package does not ship with `registerIcons`.

Rules:

- Outline glyphs only, one weight, no filled variants, never two icon sets on one screen (apart from the two app exceptions below).
- Icons are ink or white by default; accent only when the icon *is* the accent moment (a product
  tile glyph, a confirmation tick).
- 16px inside small controls, 18 to 22px in rows and buttons, 26 to 28px for product tiles and empty
  states.
- Two approved exceptions to Lucide, in the RiseGame app only. Sport icons on the sport buttons, the athlete dropdown and the jersey number screen are web Tracker's own (risegame-whiteboard `src/components/home/SportIcon.tsx`): Tabler's baseball (with stitches for baseball, without for softball) and basketball, Lucide's volleyball, and Lucide's `circle-plus` for any other sport. The play icons (5 pitches, 5 hit types, 4 results) come from the approved comps' icon set and are drawn on its 32px grid. Both are outline strokes in the text color, never filled, so they sit with Lucide. Never add a third set.
- **No emoji as icons. No unicode dingbats.** Arrows are the Lucide `chevron-*` / `arrow-*`
  glyphs, not `→` or `»`.
- Common slugs in use: `calendar-days`, `clipboard-list`, `users`, `user-round`,
  `chart-no-axes-column`, `file-text`, `check`, `chevron-right`, `chevron-left`, `chevron-down`,
  `arrow-right`, `rocket`, `map-pin`, `clock`, `search`, `mail`, `phone`, `link`, `plus`,
  `pencil`, `trash-2`, `settings`, `download`, `upload`, `trending-up`, `x`, `ellipsis`, `timer`,
  `gauge`, `file-chart-column`.

---

## Font files

No licensed font binaries came with the pack. The package bundles **Barlow Condensed** and
**Roboto**, the same families the live site uses, from Fontsource (SIL Open Font License, latin
subset). `npm run build` copies them into `dist/fonts/` and writes `dist/styles/fonts.css`. To use
licensed files instead, change the font step in `scripts/build.mjs`.

---

## Pre-redesign Tracker, kept for layout reference only

`docs/sources/` holds eight screenshots of RiseGame Tracker as it shipped before the Nov 2026 redesign (`Screenshot 2026-09-05 at 11.29.48 AM.png` to `11.31.30 AM.png`: parent home light and dark, My games, Track a game, pitch entry, the safe-result and on-base dialogs, baserunning). Use them for layout and flow only. They are not ground truth for styling.

Where they disagree with this book, this book wins. Their green eyebrows set into the card border and green active tab labels fall outside where green goes; sections use `SectionCard` and tab bars use `AppTabBar` instead. Their square 2px corners and stick-figure Safe and Out are gone from the app too (see The RiseGame app). Their green is not the brand accent either: take every color from the tokens (`rg-accent` `#1DFE1B` is the UI accent, `rg-trail` stays inside the mark files).

---

## Index

**Root**
- `README.md`: install, imports and the component list.
- `tokens/tokens.json`: every color, type style, spacing step, size, radius, shadow, weight, duration and easing. `src/styles/tokens.css` carries the same values as CSS custom properties.
- `src/styles/base.css`: font import, element resets, `.rg-eyebrow` / `.rg-section-label` / `.rg-dark` helpers, and the two composite values (`--transition-control`, `--scrim-bottom`). `@risegame/design-system/styles.css` loads tokens and base together.
- `src/components/<group>/`: component sources; `src/index.d.ts` for props; `docs/components/<Name>.md` for usage rules.
- `docs/ui-kits/ds-bundle.js`: all 31 components on `window.RiseGameDesignSystem_66bdc7` for the UI kit pages, built by `npm run build` (not committed). `Logo`, `SiteHeader` and `Testimonial` resolve the marks from `assets/logos/` on their own.
- `docs/guidelines/`: one HTML card per foundation (color, type, spacing, radius, elevation, motion, brand marks).
- `docs/sources/design.md`: the internal design brief. `docs/handoff/elevate-redesign.md`: the Elevate redesign handoff.

**Assets**: `assets/logos/` (wordmarks, stacked lockups, R marks, rockets, black and white ink) and `assets/qr/`. Source material lives in `docs/sources/`: the logo pack masters (including the retired circular R), the pre-redesign Tracker screenshots and a risegame.com screenshot.

**Components** (each with usage rules in `docs/components/` and types in `src/index.d.ts`, `src/logo.d.ts` and `src/marketing.d.ts`)

- Core: **Button**, **IconButton**, **Icon**, **Badge**, **Tag**, **Card**, **Logo**
- Forms: **Field**, **Input**, **Select**, **Checkbox**, **Radio**, **Switch**
- Navigation: **SiteHeader**, **Tabs**, **AppTabBar**
- Feedback: **Dialog**, **Toast**, **EmptyState**, **ProgressBar**
- Patterns: **SectionHeading**, **ProductTile**, **Testimonial**, **StatTile**, **ActionGroup**, **SectionCard**, **ToolList**, **ToolRow**
- Evaluation: **ScoreScale**, **PlayerRow**, **SlotCard**

**Intentional additions.** No component library was supplied, so the primitives above are a
standard set sized to RiseGame's surfaces. Four entries go beyond a generic set and exist for a
named reason: **Icon** wraps the substituted glyph set behind one swappable seam; **Logo** makes
the supplied marks the only way to place the brand mark; **ScoreScale**, **PlayerRow** and
**SlotCard** encode the evaluation-score and time-slot patterns that every RiseGame product
repeats. If any of these already exist in the real codebase under different names, rename here to
match.

**UI kits** (`docs/ui-kits/<product>/`, each with its own `README.md` and `index.html`)

- `marketing-site/`: risegame.com Home and Products, verbatim copy.
- `tryout-scheduler/`: league-admin slot manager + the four-step parent signup flow.
- `tryouts-app/`: coach roster and on-field evaluation scoring, in an iOS frame.
- `draft-and-reports/`: live draft board and the parent-readable player report.
- `elevate/`: Elevate athlete, coach and family screens (see `docs/handoff/elevate-redesign.md`).

**Kit caveat.** Only the marketing site could be checked against a real source. The product
kits are built from locked copy, product jobs and these foundations. The *styling* is ground
truth, the *screen structure* is a proposal to verify against the shipped products.
