# Button

The one CTA control: one job per button, accent reserved for the single most important action on a view.

    <Button variant="primary" size="lg" iconRight="chevron-right">Request a Demo</Button>
    <Button variant="secondary">See Tutorials</Button>

Notes
- primary = #1DFE1B fill, black label; hover flips to #242424 + white. Only one primary per view. The one exception is join requests: each request row has a primary Approve beside a secondary Decline (Aaron, 2026-11-27).
- secondary / ghost take onDark on black chrome.
- Radius is 2px on the web and in web products. No shadows or gradients on buttons.
- In the RiseGame app (approved comps, Steve and Aaron, 2026-12-07): 12px radius (`radius-app-control`), 48px tall, the primary label in Roboto 700 and the secondary outline at 1.5px. The React component keeps the web values.
- League-admin CTAs point at mailto:info@risegame.com or a product URL, not the App Store.
- Hover colors apply only where the device has hover (`(hover: hover)`). A tap on a phone leaves the resting colors.
