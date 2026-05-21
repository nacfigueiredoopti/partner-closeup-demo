import { useFlag } from '../useFlag'

const PERSONAS = {
  business: {
    headline: 'For partner leaders.',
    body: 'If you carry a number, own a region, or sign the joint plans — this day is built around the conversations you need to have.',
    cta: 'Bring your account team',
  },
  developer: {
    headline: 'For developers and architects.',
    body: 'Time with the people who build the platform. No marketing slides — just code paths, edge cases, and the migrations you have queued up.',
    cta: 'Reserve a tech seat',
  },
  strategic: {
    headline: 'For strategic collaborators.',
    body: 'For agency principals, technology partners, and the people shaping the next quarter of co-investment together.',
    cta: 'Open a strategic seat',
  },
}

export default function Audience() {
  const { variables } = useFlag('personalized_audience_cta', {
    primary_persona: 'business',
  })

  const persona = PERSONAS[variables.primary_persona] || PERSONAS.business

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Who comes</div>
          <h2>Built for partners — sized for real conversation.</h2>
          <p style={{ marginTop: '0.85rem' }}>{persona.body}</p>
        </div>
        <div className="audience-grid">
          {Object.entries(PERSONAS).map(([key, p]) => (
            <div key={key} className="audience-card">
              <h3>{p.headline}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '2rem' }}>
          <a className="btn btn-secondary" href="#register">{persona.cta}</a>
        </div>
      </div>
    </section>
  )
}
