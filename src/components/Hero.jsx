import { useEffect, useState } from 'react'
import { useFlag } from '../useFlag'

const EVENT_DATE = new Date('2026-09-22T09:00:00+02:00')

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, target.getTime() - now)
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

export default function Hero() {
  const { variables: heroVars } = useFlag('event_hero_layout', {
    headline_lead: 'A private gathering for the people who',
    headline_accent: 'build the future of digital experience.',
    subtext: 'One day. Three tracks. A room full of partners shaping what comes next.',
    primary_cta: 'Request your invite',
    secondary_cta: 'See the agenda',
    show_highlights: true,
  })

  const { enabled: countdownEnabled, variables: countdownVars } = useFlag('event_countdown', {
    label: 'Counting down to opening keynote',
  })

  const { d, h, m, s } = (() => {
    const c = useCountdown(EVENT_DATE)
    return { d: c.days, h: c.hours, m: c.minutes, s: c.seconds }
  })()

  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">Partner Close-up · 2026</div>
          <h1>
            {heroVars.headline_lead} <span>{heroVars.headline_accent}</span>
          </h1>
          <div className="hero-meta">
            <div>
              <strong>22 September 2026</strong>
              One full day, evening included
            </div>
            <div>
              <strong>Stockholm</strong>
              Hosted at a private venue downtown
            </div>
            <div>
              <strong>By invitation</strong>
              Partners and senior collaborators
            </div>
          </div>
          <div className="hero-actions">
            <a className="btn" href="#register">{heroVars.primary_cta}</a>
            <a className="btn btn-ghost" href="#agenda">{heroVars.secondary_cta}</a>
          </div>
          {countdownEnabled && (
            <>
              <div className="eyebrow" style={{ marginTop: '2rem' }}>{countdownVars.label}</div>
              <div className="countdown" aria-live="polite">
                {[
                  { label: 'days', value: d },
                  { label: 'hrs', value: h },
                  { label: 'min', value: m },
                  { label: 'sec', value: s },
                ].map((cell) => (
                  <div key={cell.label} className="countdown-cell">
                    <strong>{String(cell.value).padStart(2, '0')}</strong>
                    <span>{cell.label}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        {heroVars.show_highlights && (
          <aside className="hero-card">
            <h3>What to expect</h3>
            <p style={{ marginBottom: '0.75rem' }}>{heroVars.subtext}</p>
            <ul>
              <li>Roadmap preview from product leadership</li>
              <li>Three deep-dive tracks running in parallel</li>
              <li>Partner-only enablement sessions</li>
              <li>Curated evening at the venue</li>
            </ul>
          </aside>
        )}
      </div>
    </section>
  )
}
