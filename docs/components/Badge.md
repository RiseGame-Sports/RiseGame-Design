# Badge

Title Case status chip for slot availability, product labels, "Open" / "Full" / "Scored".

    <Badge tone="accent" icon="check">Scored</Badge>
    <Badge tone="neutral">3 spots left</Badge>

Notes
- Roboto 700, 12px, Title Case, no extra tracking: same treatment as nav.
- Accent tone means "good / open". Never red urgency styling for a closed state; use ink or neutral.
- In the RiseGame app badges take the 6px app radius (`radius-app-badge`).
- One scoped exception, the My games result badge (Steve, 2026-12-07): a filled Title Case word, Won (`result-win`, black label), Lost (`result-loss` with a white label on light, `result-loss-dark` with a black label on dark) or Tied (`rg-line` with a black label). Roboto 700 12px, 6px radius, 4px by 8px padding. It is not a `Badge` tone; see Results on My games in the brand book. Nowhere else uses red.
