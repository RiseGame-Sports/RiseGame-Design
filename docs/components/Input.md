# Input

Single-line text field. 4px radius (12px, `radius-app-control`, in the RiseGame app), hairline border, accent border on focus.

    <Input placeholder="Parent email" icon="mail" />

Notes
- Focus is a 1px accent border, not a glow. Invalid is a 2px ink border plus a Field error line.
- onDark switches the fill to #161616 with a #2E2E2E border.
