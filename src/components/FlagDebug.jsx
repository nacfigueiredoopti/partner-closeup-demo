import { useState } from 'react'
import { useFlag } from '../useFlag'

const FLAG_KEYS = [
  'dark_mode_default',
  'registration_status',
  'event_hero_layout',
  'event_countdown',
  'agenda_track_emphasis',
  'personalized_audience_cta',
  'speaker_grid_layout',
  'venue_showcase_variant',
  'partner_testimonials',
  'ai_partner_assistant',
]

function FlagRow({ flagKey }) {
  const { enabled, clientReady, variationKey, variables } = useFlag(flagKey)
  return (
    <div className="flag-debug-row">
      <div>
        <strong>{flagKey}</strong>
        <span className={`pill ${enabled ? 'on' : 'off'}`}>{enabled ? 'on' : 'off'}</span>
      </div>
      <div className="flag-debug-meta">
        variation: <code>{variationKey || '—'}</code> · ready: <code>{String(clientReady)}</code>
      </div>
      {Object.keys(variables).length > 0 && (
        <pre className="flag-debug-vars">{JSON.stringify(variables, null, 2)}</pre>
      )}
    </div>
  )
}

export default function FlagDebug() {
  const [open, setOpen] = useState(false)
  const sdkKey = import.meta.env.VITE_OPTIMIZELY_SDK_KEY
  const sdkConfigured = !!sdkKey && sdkKey !== 'placeholder-no-sdk-key-set'

  return (
    <div className="flag-debug">
      <button className="flag-pill" onClick={() => setOpen((v) => !v)}>
        flags {sdkConfigured ? '●' : '○'} {open ? '×' : '⇣'}
      </button>
      {open && (
        <div className="flag-debug-panel">
          <div className="flag-debug-header">
            <strong>Optimizely flag state</strong>
            <span>SDK: {sdkConfigured ? 'configured' : 'no key'}</span>
          </div>
          {FLAG_KEYS.map((k) => <FlagRow key={k} flagKey={k} />)}
          <p className="flag-debug-hint">
            If everything shows <code>off</code> with empty variations, the flags exist but no delivery rule is targeting this user. In Optimizely → Flags → each flag → Environment → add a delivery rule.
          </p>
        </div>
      )}
    </div>
  )
}
