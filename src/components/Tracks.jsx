import { useFlag } from '../useFlag'

const TRACKS = [
  {
    key: 'business',
    icon: '◆',
    title: 'Business',
    summary: 'For partner leaders driving revenue, pipeline, and renewals.',
    points: ['Joint-account planning', 'New pricing and packaging', 'Co-marketing motions that closed'],
  },
  {
    key: 'tech',
    icon: '◈',
    title: 'Tech',
    summary: 'For the architects and engineers building on top of the platform.',
    points: ['Platform internals', 'Integration patterns', 'Migration playbooks from real customers'],
  },
  {
    key: 'experimentation',
    icon: '◇',
    title: 'Experimentation',
    summary: 'For the program leads making testing work at scale.',
    points: ['Program maturity benchmarks', 'AI-assisted ideation', 'Statistical pitfalls to avoid'],
  },
]

export default function Tracks() {
  const { variables } = useFlag('agenda_track_emphasis', {
    featured_track: 'experimentation',
  })

  const featured = variables.featured_track

  return (
    <section className="section" id="tracks">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Three parallel tracks</div>
          <h2>Pick the room that maps to your work.</h2>
          <p style={{ marginTop: '0.85rem' }}>
            You can move between tracks during the day — most attendees split their time across two.
          </p>
        </div>
        <div className="tracks-grid">
          {TRACKS.map((t) => (
            <div key={t.key} className={`track-card ${t.key === featured ? 'featured' : ''}`}>
              <div className="track-icon">{t.icon}</div>
              <h3>{t.title}</h3>
              <p>{t.summary}</p>
              <ul>
                {t.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
