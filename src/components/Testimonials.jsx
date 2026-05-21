import { useFlag } from '../useFlag'

const QUOTES = [
  {
    quote: 'It is the one day a year where I leave with both a deck for my CEO and a private channel of people to ask the awkward questions.',
    author: 'Regional Partner Director · 2025 attendee',
  },
  {
    quote: 'Smaller than I expected, and that turned out to be the point. Every conversation was with someone I actually needed to talk to.',
    author: 'Agency Principal · 2024 attendee',
  },
  {
    quote: 'The tech track alone justified the flight. I came back with three things we shipped the following month.',
    author: 'Staff Engineer · 2025 attendee',
  },
]

export default function Testimonials() {
  const { enabled, variables } = useFlag('partner_testimonials', {
    variant: 'cards',
    featured_index: 0,
  })

  if (!enabled) return null

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">From last year's room</div>
          <h2>What partners said when they got home.</h2>
        </div>
        <div className="testimonial-row">
          {QUOTES.map((q, i) => (
            <div key={q.author} className={`testimonial-card ${i === variables.featured_index ? 'featured' : ''}`}>
              <p>"{q.quote}"</p>
              <div className="quote-author">— {q.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
