export default function CtaStrip() {
  return (
    <div className="cta-strip" id="register">
      <div>
        <h3>Ready to join the room?</h3>
        <p style={{ color: '#04161a', opacity: 0.85, marginTop: '0.35rem' }}>
          Drop your details and we'll get back within 48 hours with next steps.
        </p>
      </div>
      <a className="btn" href="mailto:partners@example.com?subject=Partner%20Close-up%20invite">
        Request invite
      </a>
    </div>
  )
}
