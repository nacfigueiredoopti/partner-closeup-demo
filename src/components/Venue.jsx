import { useFlag } from '../useFlag'

export default function Venue() {
  const { variables } = useFlag('venue_showcase_variant', {
    layout: 'split',
  })

  const stacked = variables.layout === 'stacked'

  return (
    <section className="section" id="venue">
      <div className="container">
        <div className="section-header">
          <div className="eyebrow">Where</div>
          <h2>A venue chosen for the room — not the size of it.</h2>
        </div>
        <div className={`venue ${stacked ? 'stacked' : ''}`}>
          <div className="venue-image" role="img" aria-label="Venue photograph placeholder" />
          <div>
            <h3 style={{ marginBottom: '0.6rem' }}>Berns — Stockholm</h3>
            <p style={{ marginBottom: '1rem' }}>
              A historic building in the centre of Stockholm, restored as a private event space.
              Close to most international flights and an easy walk from the main hotels.
            </p>
            <p style={{ marginBottom: '1.25rem' }}>
              We've taken over the whole venue for the day — sessions in the main hall, deep dives
              in the side rooms, and the reception spills into the courtyard once the agenda wraps.
            </p>
            <a className="btn btn-ghost" href="#">Open directions</a>
          </div>
        </div>
      </div>
    </section>
  )
}
