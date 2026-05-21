const AGENDA = [
  { time: '08:30', title: 'Breakfast & arrivals', tag: 'All' },
  { time: '09:30', title: 'Welcome & opening remarks', desc: 'Why this room, this year — and what we want you to leave with.', tag: 'All' },
  { time: '10:00', title: 'Roadmap preview', desc: 'A first look at the product direction for the next 12 months.', tag: 'Plenary' },
  { time: '11:15', title: 'Tracks begin (parallel)', desc: 'Choose your room: Business, Tech, or Experimentation.', tag: 'Tracks' },
  { time: '13:00', title: 'Lunch with the product team', tag: 'All' },
  { time: '14:00', title: 'Deep dives & working sessions', desc: 'Small-group sessions led by partner architects and customer leaders.', tag: 'Tracks' },
  { time: '16:30', title: 'Partner-only enablement', desc: 'Closed-door updates: pricing, GTM motions, certifications.', tag: 'Partners' },
  { time: '18:00', title: 'Reception at the venue', desc: 'Drinks, dinner, and the night to keep talking.', tag: 'Evening' },
]

export default function Agenda() {
  return (
    <section className="section agenda" id="agenda">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">The day</div>
          <h2>One agenda. Three tracks. No filler.</h2>
        </div>
        {AGENDA.map((row) => (
          <div className="agenda-row" key={row.time + row.title}>
            <div className="agenda-time">{row.time}</div>
            <div>
              <div className="agenda-title">{row.title}</div>
              {row.desc && <div className="agenda-desc">{row.desc}</div>}
            </div>
            <div className="agenda-tag">{row.tag}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
