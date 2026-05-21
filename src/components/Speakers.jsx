import { useFlag } from '../useFlag'

const SPEAKERS = [
  { name: 'Astrid Lindqvist', role: 'Chief Product Officer', initials: 'AL' },
  { name: 'Marcus Okafor', role: 'VP, Platform Engineering', initials: 'MO' },
  { name: 'Ines Caldeira', role: 'Director, Partner Strategy', initials: 'IC' },
  { name: 'Yuki Tanaka', role: 'Head of Experimentation', initials: 'YT' },
  { name: 'Dario Bellini', role: 'Principal Architect', initials: 'DB' },
  { name: 'Sophie Mercier', role: 'GM, EMEA', initials: 'SM' },
  { name: 'Reuben Asare', role: 'VP, Customer Success', initials: 'RA' },
  { name: 'Lena Holm', role: 'Director, Developer Relations', initials: 'LH' },
  { name: 'Cassian Pereira', role: 'Head of AI Products', initials: 'CP' },
  { name: 'Nora Eriksen', role: 'VP, Partner Programs', initials: 'NE' },
  { name: 'Tariq Bensalem', role: 'Staff Engineer', initials: 'TB' },
  { name: 'Maya Patel', role: 'Lead Solutions Engineer', initials: 'MP' },
]

export default function Speakers() {
  const { variables } = useFlag('speaker_grid_layout', {
    columns: 4,
    avatar_size: 110,
  })

  const cols = [3, 4, 6].includes(variables.columns) ? variables.columns : 4
  const size = `${variables.avatar_size}px`

  return (
    <section className="section" id="speakers">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Who's in the room</div>
          <h2>Twelve+ leaders across product, platform, and partner.</h2>
        </div>
        <div className={`speaker-grid cols-${cols}`} style={{ '--avatar-size': size }}>
          {SPEAKERS.map((s) => (
            <div key={s.name} className="speaker-card">
              <div className="avatar" aria-hidden="true">{s.initials}</div>
              <strong>{s.name}</strong>
              <span>{s.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
