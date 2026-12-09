// Generated from tokens/tokens.json by scripts/build.mjs
export const tokens = {
 "name": "RiseGame",
 "version": 1,
 "color": {
  "themes": [
   {
    "id": "light",
    "name": "Default"
   }
  ],
  "tokens": [
   {
    "name": "rg-black",
    "value": "#000000",
    "usage": "The black field: marketing bands, dark chrome page ground, label colour on the accent. Locked Sep 5 2026."
   },
   {
    "name": "rg-ink",
    "value": "#161616",
    "usage": "Headlines and body copy on `rg-white` and `rg-paper` (17.9:1 on white). Card fill on dark chrome."
   },
   {
    "name": "rg-ink-2",
    "value": "#242424",
    "usage": "Primary button hover fill (white label on it). Raised surface on dark chrome."
   },
   {
    "name": "rg-white",
    "value": "#ffffff",
    "usage": "Marks, light surfaces, and text on `rg-black` (21:1)."
   },
   {
    "name": "rg-paper",
    "value": "#f2f2f2",
    "usage": "Light page ground, header bands and app chrome, alternate list rows inside cards, row hover on light."
   },
   {
    "name": "rg-line",
    "value": "#e2e2e2",
    "usage": "Hairline card and divider border on light surfaces. Decorative only, not a control border."
   },
   {
    "name": "rg-card-line",
    "value": "#d6d6d6",
    "usage": "Card hairline on the paper page. Decorative only, not a control border."
   },
   {
    "name": "rg-mute",
    "value": "#666666",
    "usage": "Secondary text on `rg-white` (5.7:1) and `rg-paper` (5.2:1)."
   },
   {
    "name": "rg-accent",
    "value": "#1dfe1b",
    "usage": "The single UI accent: primary button fill, focus ring, selected state, active tab, trend lines, top of the score scale. Black text on it (15.6:1). Never as text on white: 1.3:1 fails."
   },
   {
    "name": "rg-trail",
    "value": "#78f951",
    "usage": "Logo trail pixels. Marks only, never a UI fill or a second button colour."
   },
   {
    "name": "rg-dark-surface",
    "value": "#0b0b0b",
    "usage": "Dark chrome page surface under cards."
   },
   {
    "name": "rg-dark-surface-2",
    "value": "#161616",
    "usage": "Card fill on dark chrome."
   },
   {
    "name": "rg-dark-surface-3",
    "value": "#242424",
    "usage": "Raised fill on dark chrome; row hover inside dark cards."
   },
   {
    "name": "rg-dark-line",
    "value": "#2e2e2e",
    "usage": "Hairline border on dark chrome."
   },
   {
    "name": "rg-dark-mute",
    "value": "#9a9a9a",
    "usage": "Secondary text on `rg-black` (7.6:1) and `rg-dark-surface-2` (6.6:1)."
   },
   {
    "name": "text-body",
    "value": "{rg-ink}",
    "usage": "Body copy on light surfaces."
   },
   {
    "name": "text-heading",
    "value": "{rg-ink}",
    "usage": "Headings on light surfaces."
   },
   {
    "name": "text-muted",
    "value": "{rg-mute}",
    "usage": "Captions, meta lines, hints on light surfaces."
   },
   {
    "name": "text-inverse",
    "value": "{rg-white}",
    "usage": "All text on `surface-dark` and dark cards."
   },
   {
    "name": "text-inverse-muted",
    "value": "{rg-dark-mute}",
    "usage": "Secondary text on dark chrome."
   },
   {
    "name": "text-link",
    "value": "{rg-ink}",
    "usage": "Links on light surfaces: ink, weight 500."
   },
   {
    "name": "text-link-hover",
    "value": "{rg-accent}",
    "usage": "Link hover. On light surfaces this pair is 1.3:1 (source rule, kept exact); on dark it is 15.6:1."
   },
   {
    "name": "text-on-accent",
    "value": "{rg-black}",
    "usage": "Labels on `surface-accent` (primary buttons, selected score)."
   },
   {
    "name": "surface-page",
    "value": "{rg-paper}",
    "usage": "Light page ground: paper. Cards sit on it in white."
   },
   {
    "name": "surface-chrome",
    "value": "{rg-paper}",
    "usage": "Light header bands and app chrome (paper). The light tab bar is the exception: white `surface-card`, so it separates from the page."
   },
   {
    "name": "surface-card",
    "value": "{rg-white}",
    "usage": "Cards on the paper page."
   },
   {
    "name": "surface-card-alt",
    "value": "{rg-paper}",
    "usage": "Alternate card fill on light pages."
   },
   {
    "name": "surface-row-alt",
    "value": "{rg-paper}",
    "usage": "Every second row inside a light card. The first row stays on the card fill."
   },
   {
    "name": "surface-dark",
    "value": "{rg-black}",
    "usage": "Dark bands and dark chrome page ground."
   },
   {
    "name": "surface-dark-card",
    "value": "{rg-dark-surface-2}",
    "usage": "Cards on dark chrome."
   },
   {
    "name": "surface-dark-row-alt",
    "value": "{rg-dark-surface-3}",
    "usage": "Every second row inside a dark card (#242424 on the #161616 card)."
   },
   {
    "name": "surface-accent",
    "value": "{rg-accent}",
    "usage": "The one primary action per view; selected score chip."
   },
   {
    "name": "border-default",
    "value": "{rg-card-line}",
    "usage": "Card and divider hairline on light (#D6D6D6, visible on the paper page)."
   },
   {
    "name": "border-strong",
    "value": "{rg-ink}",
    "usage": "Outline buttons, inputs, interactive card hover border on light."
   },
   {
    "name": "border-dark",
    "value": "{rg-dark-line}",
    "usage": "Card and divider hairline on dark."
   },
   {
    "name": "border-section",
    "value": "{rg-card-line}",
    "usage": "1px gray hairline on every section card (`SectionCard`) on light (#D6D6D6). On dark, section cards use `border-dark` (#2E2E2E). Steve, 2026-12-01: too much green on the screen, so this replaces the accent outline of option C (2026-11-27)."
   },
   {
    "name": "focus-ring",
    "value": "{rg-accent}",
    "usage": "2px focus outline at 2px offset, everywhere. On white it is 1.3:1, so `shadow-focus` adds a black inner ring."
   },
   {
    "name": "score-high",
    "value": "{rg-accent}",
    "usage": "Top of the evaluation scale only. Never urgency colours."
   },
   {
    "name": "score-mid",
    "value": "{rg-ink}",
    "usage": "Middle of the evaluation scale."
   },
   {
    "name": "score-low",
    "value": "{rg-mute}",
    "usage": "Low end of the evaluation scale. Neutral by design, never red."
   },
   {
    "name": "score-empty",
    "value": "{rg-line}",
    "usage": "Unscored slot in the scale."
   },
   {
    "name": "status-open",
    "value": "{rg-accent}",
    "usage": "Open slots and signups. Always paired with a word (\"Open\", \"3 spots left\")."
   },
   {
    "name": "status-neutral",
    "value": "{rg-mute}",
    "usage": "Neutral status text."
   },
   {
    "name": "status-closed",
    "value": "{rg-ink}",
    "usage": "Closed or full. Paired with a word."
   },
   {
    "name": "result-win",
    "value": "{rg-accent}",
    "usage": "The RiseGame app's My games rows only: the 6px result bar and the filled Won badge (black label) for a win, on light and dark. Steve, 2026-12-07."
   },
   {
    "name": "result-loss",
    "value": "#b3261e",
    "usage": "The RiseGame app's My games rows only, on light: the 6px result bar and the filled Lost badge (white label) for a loss. Web Tracker's loss red. The one allowed red in the system, a scoped exception to \"no urgency reds\" (Steve, 2026-12-07). Never on any other screen, state or control."
   },
   {
    "name": "result-loss-dark",
    "value": "#ff6b5b",
    "usage": "`result-loss` on dark: the bar and the Lost badge (black label). Web Tracker's dark loss red. Same scope: My games rows only (Steve, 2026-12-07)."
   },
   {
    "name": "result-tie",
    "value": "{rg-mute}",
    "usage": "The result bar for a tie on light (`rg-dark-mute` on dark). The Tied badge sits on `rg-line` with a black label on light, `rg-dark-surface` with a white label on dark. A game not finished gets a `border-default` bar and no badge."
   },
   {
    "name": "scrim-flat",
    "value": "rgba(0,0,0,.6)",
    "usage": "Modal backdrop behind `Dialog`."
   }
  ]
 },
 "type": {
  "fonts": [],
  "families": {
   "display": "\"Barlow Condensed\", \"Arial Narrow\", system-ui, sans-serif",
   "body": "\"Roboto\", Arial, system-ui, sans-serif",
   "mono": "ui-monospace, \"SFMono-Regular\", Menlo, monospace"
  },
  "groups": [
   {
    "name": "Display",
    "family": "display",
    "styles": [
     {
      "name": "display-1",
      "fontSize": "72px",
      "lineHeight": 1.02,
      "fontWeight": 700,
      "sample": "Empower Youth Sports",
      "usage": "Marketing hero headline. Title Case."
     },
     {
      "name": "display-2",
      "fontSize": "56px",
      "lineHeight": 1.02,
      "fontWeight": 700,
      "sample": "Simplify Your Tryouts",
      "usage": "Secondary hero, app splash."
     },
     {
      "name": "h1",
      "fontSize": "44px",
      "lineHeight": 1.08,
      "fontWeight": 700,
      "sample": "Track a game",
      "usage": "Page title."
     },
     {
      "name": "h2",
      "fontSize": "34px",
      "lineHeight": 1.08,
      "fontWeight": 700,
      "sample": "Team Scorebook games",
      "usage": "Section heading."
     },
     {
      "name": "h3",
      "fontSize": "26px",
      "lineHeight": 1.08,
      "fontWeight": 700,
      "sample": "Grant's turn",
      "usage": "Card and dialog title."
     },
     {
      "name": "h4",
      "fontSize": "20px",
      "lineHeight": 1.08,
      "fontWeight": 700,
      "sample": "Practice scoring a game",
      "usage": "Small heading, button-sized display labels."
     }
    ]
   },
   {
    "name": "Body",
    "family": "body",
    "styles": [
     {
      "name": "body-lg",
      "fontSize": "18px",
      "lineHeight": 1.55,
      "fontWeight": 400,
      "sample": "Score every at-bat, pitch and play.",
      "usage": "Lead paragraphs."
     },
     {
      "name": "body",
      "fontSize": "16px",
      "lineHeight": 1.55,
      "fontWeight": 400,
      "sample": "Create time slots, share a link with parents, and let the system handle the rest.",
      "usage": "Default body and UI text."
     },
     {
      "name": "body-medium",
      "fontSize": "16px",
      "lineHeight": 1.35,
      "fontWeight": 500,
      "sample": "Start game",
      "usage": "Buttons and links."
     },
     {
      "name": "body-sm",
      "fontSize": "14px",
      "lineHeight": 1.55,
      "fontWeight": 400,
      "sample": "Mon Oct 12 · Won 3–0 · Final",
      "usage": "Meta lines, hints."
     },
     {
      "name": "caption",
      "fontSize": "12px",
      "lineHeight": 1.35,
      "fontWeight": 400,
      "sample": "Saved as safe. Fix it later",
      "usage": "Captions and fine print."
     },
     {
      "name": "eyebrow",
      "fontSize": "12px",
      "lineHeight": 1.35,
      "fontWeight": 700,
      "letterSpacing": "0.1em",
      "sample": "GAME DAY",
      "usage": "Nav, eyebrows, badges, tags. Always uppercase (use `.rg-eyebrow`)."
     },
     {
      "name": "section-label",
      "fontSize": "13px",
      "lineHeight": 1.35,
      "fontWeight": 700,
      "letterSpacing": "0.1em",
      "sample": "RECENT GAMES",
      "usage": "Section header above a product card. Uppercase, ink on light and white on dark (use `.rg-section-label`)."
     }
    ]
   },
   {
    "name": "Print display",
    "family": "display",
    "styles": [
     {
      "name": "print-h1",
      "fontSize": "20pt",
      "lineHeight": 1.08,
      "fontWeight": 700,
      "sample": "Jordan Rivera",
      "usage": "Player name on a printed report. Stands in for `h1`. Print only, never on screens."
     },
     {
      "name": "print-h2",
      "fontSize": "15pt",
      "lineHeight": 1.08,
      "fontWeight": 700,
      "sample": ".412",
      "usage": "Key numbers on a printed report. Stands in for `h2`. Print only, never on screens."
     },
     {
      "name": "print-h3",
      "fontSize": "12pt",
      "lineHeight": 1.08,
      "fontWeight": 700,
      "sample": "At the plate",
      "usage": "Card titles and stat tile numbers on paper. Stands in for `h3`. Print only, never on screens."
     },
     {
      "name": "print-h4",
      "fontSize": "10pt",
      "lineHeight": 1.08,
      "fontWeight": 700,
      "sample": "Inning 3",
      "usage": "At-bat inning, codes and chart titles on paper. Stands in for `h4`. Print only, never on screens."
     }
    ]
   },
   {
    "name": "Print body",
    "family": "body",
    "styles": [
     {
      "name": "print-body",
      "fontSize": "8pt",
      "lineHeight": 1.4,
      "fontWeight": 400,
      "sample": "Lined out to center on a 2-1 count.",
      "usage": "Body text on paper, table cells and meta lines included. Stands in for `body` and `body-sm`. Never below 8pt. Print only, never on screens."
     },
     {
      "name": "print-body-medium",
      "fontSize": "8pt",
      "lineHeight": 1.3,
      "fontWeight": 500,
      "sample": "2 for 4, 1 RBI",
      "usage": "Emphasized body text on paper. Stands in for `body-medium`. Print only, never on screens."
     },
     {
      "name": "print-small",
      "fontSize": "7.5pt",
      "lineHeight": 1.3,
      "fontWeight": 400,
      "sample": "Printed Dec 1, 2026",
      "usage": "Captions on paper. Stands in for `caption`. Print only, never on screens."
     },
     {
      "name": "print-label",
      "fontSize": "7pt",
      "lineHeight": 1.3,
      "fontWeight": 700,
      "letterSpacing": "0.1em",
      "sample": "AT THE PLATE",
      "usage": "Eyebrows and section labels on paper. Uppercase. Stands in for `eyebrow` and `section-label`. Print only, never on screens."
     }
    ]
   }
  ]
 },
 "spacing": {
  "tokens": [
   {
    "name": "space-1",
    "value": "4px",
    "usage": "Icon to label gap, tight inline gaps."
   },
   {
    "name": "space-2",
    "value": "8px",
    "usage": "Gap between related controls."
   },
   {
    "name": "space-3",
    "value": "12px",
    "usage": "Row padding, chip gaps."
   },
   {
    "name": "space-4",
    "value": "16px",
    "usage": "Card padding on product screens (`card-pad`), product UI gutter on phones."
   },
   {
    "name": "space-5",
    "value": "24px",
    "usage": "Default gutter (`gutter`), card padding on desktop."
   },
   {
    "name": "space-6",
    "value": "32px",
    "usage": "Gap between sections on a product screen (`section-gap`); gap between groups inside a marketing section."
   },
   {
    "name": "space-7",
    "value": "48px",
    "usage": "Tight marketing section padding (`section-y-tight`)."
   },
   {
    "name": "space-8",
    "value": "64px",
    "usage": "Large gaps between marketing blocks."
   },
   {
    "name": "space-9",
    "value": "96px",
    "usage": "Marketing section vertical padding (`section-y`)."
   },
   {
    "name": "space-10",
    "value": "128px",
    "usage": "Hero padding."
   },
   {
    "name": "section-gap",
    "value": "{space-6}",
    "usage": "Space above each section on a product screen: 32px. Always larger than `section-label-gap`."
   },
   {
    "name": "section-label-gap",
    "value": "10px",
    "usage": "Space between a section header and its card."
   },
   {
    "name": "card-pad",
    "value": "{space-4}",
    "usage": "Padding inside a product card and between its content: 16px."
   },
   {
    "name": "gutter",
    "value": "24px",
    "usage": "Default horizontal gutter; equals `space-5`."
   },
   {
    "name": "section-y",
    "value": "96px",
    "usage": "Marketing band vertical padding; equals `space-9`."
   },
   {
    "name": "section-y-tight",
    "value": "48px",
    "usage": "Tight marketing band padding; equals `space-7`."
   }
  ]
 },
 "size": {
  "tokens": [
   {
    "name": "container-max",
    "value": "1200px",
    "usage": "Max content width."
   },
   {
    "name": "container-narrow",
    "value": "720px",
    "usage": "Max prose width."
   },
   {
    "name": "control-h-sm",
    "value": "32px",
    "usage": "Small control height."
   },
   {
    "name": "control-h",
    "value": "40px",
    "usage": "Default control height."
   },
   {
    "name": "control-h-lg",
    "value": "48px",
    "usage": "Large control height."
   },
   {
    "name": "tap-min",
    "value": "44px",
    "usage": "Minimum height for app rows and tab bars."
   }
  ]
 },
 "radius": {
  "tokens": [
   {
    "name": "radius-web-button",
    "value": "2px",
    "usage": "risegame.com buttons."
   },
   {
    "name": "radius-sm",
    "value": "2px",
    "usage": "Buttons and badges."
   },
   {
    "name": "radius-md",
    "value": "4px",
    "usage": "Inputs and score tiles."
   },
   {
    "name": "radius-lg",
    "value": "8px",
    "usage": "Cards, dialogs."
   },
   {
    "name": "radius-card",
    "value": "8px",
    "usage": "Cards; equals `radius-lg`."
   },
   {
    "name": "radius-app-control",
    "value": "12px",
    "usage": "RiseGame app: buttons, chips, option tiles, inputs, segmented tracks, toasts, icon buttons and small boxes such as the tool row tile. From the approved comps (Steve and Aaron, 2026-12-07). Web products keep `radius-sm` and `radius-md`."
   },
   {
    "name": "radius-app-card",
    "value": "16px",
    "usage": "RiseGame app: cards and panels (section cards, My games rows, option cards, dialogs). Print, PDF and share images keep `radius-card` (8px)."
   },
   {
    "name": "radius-app-sheet",
    "value": "20px",
    "usage": "RiseGame app: a bottom sheet's top corners."
   },
   {
    "name": "radius-app-inner",
    "value": "10px",
    "usage": "RiseGame app: a segment inside a segmented track, and the My games date chip."
   },
   {
    "name": "radius-app-tag",
    "value": "8px",
    "usage": "RiseGame app: team abbreviations and jersey number tags on the basketball and volleyball live screens."
   },
   {
    "name": "radius-app-badge",
    "value": "6px",
    "usage": "RiseGame app: badges and the Won, Lost and Tied result badges."
   },
   {
    "name": "radius-full",
    "value": "999px",
    "usage": "Radio dots, avatars and score chips only."
   },
   {
    "name": "radius-email",
    "value": "15px",
    "usage": "Legacy HubSpot email templates only."
   }
  ]
 },
 "shadow": {
  "tokens": [
   {
    "name": "shadow-none",
    "value": "none",
    "usage": "Flat by default."
   },
   {
    "name": "shadow-card",
    "value": "0 1px 2px rgba(0,0,0,.06), 0 1px 1px rgba(0,0,0,.04)",
    "usage": "Resting card. Full strength on the paper page."
   },
   {
    "name": "shadow-raised",
    "value": "0 2px 8px rgba(0,0,0,.10)",
    "usage": "Interactive card on hover."
   },
   {
    "name": "shadow-overlay",
    "value": "0 8px 24px rgba(0,0,0,.18)",
    "usage": "Dialogs and toasts."
   },
   {
    "name": "shadow-inset-line",
    "value": "inset 0 -1px 0 #e2e2e2",
    "usage": "Hairline divider under rows (`border-default`)."
   },
   {
    "name": "shadow-focus",
    "value": "0 0 0 2px #000000, 0 0 0 4px #1dfe1b",
    "usage": "Focus ring as a shadow: black inner ring, accent outer."
   },
   {
    "name": "shadow-focus-dark",
    "value": "0 0 0 2px #000000, 0 0 0 4px #1dfe1b",
    "usage": "Focus ring on dark chrome."
   }
  ]
 },
 "fontWeight": {
  "tokens": [
   {
    "name": "weight-regular",
    "value": "400",
    "usage": "Body text."
   },
   {
    "name": "weight-medium",
    "value": "500",
    "usage": "Links and buttons."
   },
   {
    "name": "weight-bold",
    "value": "700",
    "usage": "Headlines, nav, eyebrows, badges, tags."
   },
   {
    "name": "weight-black",
    "value": "900",
    "usage": "Loaded, rarely used."
   }
  ]
 },
 "fontSize": {
  "tokens": [
   {
    "name": "size-display-1",
    "value": "72px",
    "usage": "Hero headline."
   },
   {
    "name": "size-display-2",
    "value": "56px",
    "usage": "Secondary hero."
   },
   {
    "name": "size-h1",
    "value": "44px",
    "usage": "Page title."
   },
   {
    "name": "size-h2",
    "value": "34px",
    "usage": "Section heading."
   },
   {
    "name": "size-h3",
    "value": "26px",
    "usage": "Card title."
   },
   {
    "name": "size-h4",
    "value": "20px",
    "usage": "Small heading."
   },
   {
    "name": "size-body-lg",
    "value": "18px",
    "usage": "Lead paragraph."
   },
   {
    "name": "size-body",
    "value": "16px",
    "usage": "Body."
   },
   {
    "name": "size-body-sm",
    "value": "14px",
    "usage": "Meta and hints."
   },
   {
    "name": "size-caption",
    "value": "12px",
    "usage": "Captions."
   },
   {
    "name": "size-eyebrow",
    "value": "12px",
    "usage": "Eyebrows, nav, badges."
   },
   {
    "name": "size-section-label",
    "value": "13px",
    "usage": "Section headers above cards: one step above the eyebrow."
   }
  ]
 },
 "lineHeight": {
  "tokens": [
   {
    "name": "leading-display",
    "value": "1.02",
    "usage": "Display headlines."
   },
   {
    "name": "leading-heading",
    "value": "1.08",
    "usage": "h1 to h4."
   },
   {
    "name": "leading-body",
    "value": "1.55",
    "usage": "Body copy."
   },
   {
    "name": "leading-tight",
    "value": "1.35",
    "usage": "Controls and captions."
   }
  ]
 },
 "letterSpacing": {
  "tokens": [
   {
    "name": "tracking-eyebrow",
    "value": "0.1em",
    "usage": "Uppercase eyebrows, nav, badges, tags."
   },
   {
    "name": "tracking-display",
    "value": "0",
    "usage": "Headlines: no extra tracking."
   },
   {
    "name": "tracking-tight",
    "value": "-0.01em",
    "usage": "Large numerals."
   }
  ]
 },
 "duration": {
  "tokens": [
   {
    "name": "dur-fast",
    "value": "120ms",
    "usage": "Press."
   },
   {
    "name": "dur",
    "value": "180ms",
    "usage": "Hover and colour swaps."
   },
   {
    "name": "dur-slow",
    "value": "280ms",
    "usage": "Progress bars and reveals."
   }
  ]
 },
 "easing": {
  "tokens": [
   {
    "name": "ease",
    "value": "cubic-bezier(.2,0,.2,1)",
    "usage": "Default curve. Calm, no overshoot."
   },
   {
    "name": "ease-out",
    "value": "cubic-bezier(0,0,.2,1)",
    "usage": "Entering elements."
   }
  ]
 }
};
export const cssVars = {
 "--rg-black": "#000000",
 "--rg-ink": "#161616",
 "--rg-ink-2": "#242424",
 "--rg-white": "#ffffff",
 "--rg-paper": "#f2f2f2",
 "--rg-line": "#e2e2e2",
 "--rg-card-line": "#d6d6d6",
 "--rg-mute": "#666666",
 "--rg-accent": "#1dfe1b",
 "--rg-trail": "#78f951",
 "--rg-dark-surface": "#0b0b0b",
 "--rg-dark-surface-2": "#161616",
 "--rg-dark-surface-3": "#242424",
 "--rg-dark-line": "#2e2e2e",
 "--rg-dark-mute": "#9a9a9a",
 "--text-body": "var(--rg-ink)",
 "--text-heading": "var(--rg-ink)",
 "--text-muted": "var(--rg-mute)",
 "--text-inverse": "var(--rg-white)",
 "--text-inverse-muted": "var(--rg-dark-mute)",
 "--text-link": "var(--rg-ink)",
 "--text-link-hover": "var(--rg-accent)",
 "--text-on-accent": "var(--rg-black)",
 "--surface-page": "var(--rg-paper)",
 "--surface-chrome": "var(--rg-paper)",
 "--surface-card": "var(--rg-white)",
 "--surface-card-alt": "var(--rg-paper)",
 "--surface-row-alt": "var(--rg-paper)",
 "--surface-dark": "var(--rg-black)",
 "--surface-dark-card": "var(--rg-dark-surface-2)",
 "--surface-dark-row-alt": "var(--rg-dark-surface-3)",
 "--surface-accent": "var(--rg-accent)",
 "--border-default": "var(--rg-card-line)",
 "--border-strong": "var(--rg-ink)",
 "--border-dark": "var(--rg-dark-line)",
 "--border-section": "var(--rg-card-line)",
 "--focus-ring": "var(--rg-accent)",
 "--score-high": "var(--rg-accent)",
 "--score-mid": "var(--rg-ink)",
 "--score-low": "var(--rg-mute)",
 "--score-empty": "var(--rg-line)",
 "--status-open": "var(--rg-accent)",
 "--status-neutral": "var(--rg-mute)",
 "--status-closed": "var(--rg-ink)",
 "--result-win": "var(--rg-accent)",
 "--result-loss": "#b3261e",
 "--result-loss-dark": "#ff6b5b",
 "--result-tie": "var(--rg-mute)",
 "--scrim-flat": "rgba(0,0,0,.6)",
 "--space-1": "4px",
 "--space-2": "8px",
 "--space-3": "12px",
 "--space-4": "16px",
 "--space-5": "24px",
 "--space-6": "32px",
 "--space-7": "48px",
 "--space-8": "64px",
 "--space-9": "96px",
 "--space-10": "128px",
 "--section-gap": "var(--space-6)",
 "--section-label-gap": "10px",
 "--card-pad": "var(--space-4)",
 "--gutter": "24px",
 "--section-y": "96px",
 "--section-y-tight": "48px",
 "--container-max": "1200px",
 "--container-narrow": "720px",
 "--control-h-sm": "32px",
 "--control-h": "40px",
 "--control-h-lg": "48px",
 "--tap-min": "44px",
 "--radius-web-button": "2px",
 "--radius-sm": "2px",
 "--radius-md": "4px",
 "--radius-lg": "8px",
 "--radius-card": "8px",
 "--radius-app-control": "12px",
 "--radius-app-card": "16px",
 "--radius-app-sheet": "20px",
 "--radius-app-inner": "10px",
 "--radius-app-tag": "8px",
 "--radius-app-badge": "6px",
 "--radius-full": "999px",
 "--radius-email": "15px",
 "--shadow-none": "none",
 "--shadow-card": "0 1px 2px rgba(0,0,0,.06), 0 1px 1px rgba(0,0,0,.04)",
 "--shadow-raised": "0 2px 8px rgba(0,0,0,.10)",
 "--shadow-overlay": "0 8px 24px rgba(0,0,0,.18)",
 "--shadow-inset-line": "inset 0 -1px 0 #e2e2e2",
 "--shadow-focus": "0 0 0 2px #000000, 0 0 0 4px #1dfe1b",
 "--shadow-focus-dark": "0 0 0 2px #000000, 0 0 0 4px #1dfe1b",
 "--weight-regular": "400",
 "--weight-medium": "500",
 "--weight-bold": "700",
 "--weight-black": "900",
 "--size-display-1": "72px",
 "--size-display-2": "56px",
 "--size-h1": "44px",
 "--size-h2": "34px",
 "--size-h3": "26px",
 "--size-h4": "20px",
 "--size-body-lg": "18px",
 "--size-body": "16px",
 "--size-body-sm": "14px",
 "--size-caption": "12px",
 "--size-eyebrow": "12px",
 "--size-section-label": "13px",
 "--leading-display": "1.02",
 "--leading-heading": "1.08",
 "--leading-body": "1.55",
 "--leading-tight": "1.35",
 "--tracking-eyebrow": "0.1em",
 "--tracking-display": "0",
 "--tracking-tight": "-0.01em",
 "--dur-fast": "120ms",
 "--dur": "180ms",
 "--dur-slow": "280ms",
 "--ease": "cubic-bezier(.2,0,.2,1)",
 "--ease-out": "cubic-bezier(0,0,.2,1)",
 "--font-display": "\"Barlow Condensed\", \"Arial Narrow\", system-ui, sans-serif",
 "--font-body": "\"Roboto\", Arial, system-ui, sans-serif",
 "--font-mono": "ui-monospace, \"SFMono-Regular\", Menlo, monospace"
};
export default tokens;
