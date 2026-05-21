# Partner Close-up — Demo

A private-partner-event landing page demo, built with React + Vite, instrumented end-to-end with Optimizely Feature Experimentation flags.

## Run locally

```sh
npm install
npm run dev
```

## Optimizely flags

Add a `.env` with your SDK key:

```sh
VITE_OPTIMIZELY_SDK_KEY=your-sdk-key-here
```

The page reads from these flag keys (create them in Optimizely with the variables below):

| Flag key | Variables | Component |
|---|---|---|
| `dark_mode_default` | `theme` (string: `dark`\|`light`) | Root theme |
| `registration_status` | `status` (`open`\|`waitlist`\|`closed`), `message` (string), `cta_label` (string) | Top banner |
| `event_hero_layout` | `headline_lead`, `headline_accent`, `subtext`, `primary_cta`, `secondary_cta` (strings), `show_highlights` (bool) | Hero |
| `event_countdown` | `label` (string) — enabled flag toggles visibility | Hero countdown |
| `agenda_track_emphasis` | `featured_track` (`business`\|`tech`\|`experimentation`) | Tracks |
| `personalized_audience_cta` | `primary_persona` (`business`\|`developer`\|`strategic`) | Audience |
| `speaker_grid_layout` | `columns` (3\|4\|6), `avatar_size` (number) | Speakers |
| `venue_showcase_variant` | `layout` (`split`\|`stacked`) | Venue |
| `partner_testimonials` | `variant` (string), `featured_index` (0\|1\|2) — enabled flag toggles visibility | Testimonials |
| `ai_partner_assistant` | `label`, `greeting` (strings) — enabled flag toggles visibility | Floating widget |

If the SDK is not initialised (or the flag is off), every component falls back to the defaults defined in its `useFlag(..., { ... })` call.
