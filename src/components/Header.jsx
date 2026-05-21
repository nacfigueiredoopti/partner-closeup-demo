export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#top">
          <span className="brand-dot" aria-hidden="true" />
          <span>Partner Close-up</span>
        </a>
        <nav className="nav">
          <a href="#overview">Overview</a>
          <a href="#agenda">Agenda</a>
          <a href="#tracks">Tracks</a>
          <a href="#speakers">Speakers</a>
          <a href="#venue">Venue</a>
        </nav>
        <a className="btn btn-ghost" href="#register">Request invite</a>
      </div>
    </header>
  )
}
