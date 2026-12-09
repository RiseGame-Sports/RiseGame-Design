# Card

The default container: 8px radius, 1px hairline border (#D6D6D6 on light, #2E2E2E on dark), whisper-thin shadow. Flat, not floating.

    <Card interactive>
      <h4>Tryout Scheduler</h4>
      <p>Create time slots, share a link with parents.</p>
    </Card>

Notes
- Cards are white on the paper #F2F2F2 page; the shadow is the `shadow-card` token at full strength.
- dark tone for black chrome; hover border goes accent there, ink on light.
- No colored left-border accents, no gradient fills. The one exception is the 6px result bar on My games rows in the RiseGame app (see Results on My games in the brand book).
- In the RiseGame app cards, panels and option tiles take the 16px app radius (`radius-app-card`); print, PDF and share images keep 8px.
- Section cards use `SectionCard`, which keeps the same gray hairline (`border-section` on light, `border-dark` on dark).
