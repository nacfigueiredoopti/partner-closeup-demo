const BENEFITS = [
  {
    icon: 'R',
    title: 'Roadmap, first',
    body: 'See what product leadership is shipping next — before it goes to market — and weigh in on the direction.',
  },
  {
    icon: 'C',
    title: 'Real conversations',
    body: 'Small format, senior room. No keynote theatre — just direct exchange with the people building and selling alongside you.',
  },
  {
    icon: 'A',
    title: 'Action you can take',
    body: 'Leave with concrete plays, partner-only enablement, and named contacts for every track you cover.',
  },
]

export default function Overview() {
  return (
    <section className="section" id="overview">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Why come</div>
          <h2>A day built around the partner room — not the stage.</h2>
        </div>
        <div className="benefits-grid">
          {BENEFITS.map((b) => (
            <div key={b.title} className="benefit-card">
              <div className="icon" aria-hidden="true">{b.icon}</div>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
