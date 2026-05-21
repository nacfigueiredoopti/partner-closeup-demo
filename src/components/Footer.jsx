export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} Partner Close-up · A private partner event</div>
        <div>
          <a href="mailto:partners@example.com">partners@example.com</a>
        </div>
      </div>
    </footer>
  )
}
