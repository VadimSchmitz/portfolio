export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} Vadim Schmitz</span>
        <span>Built with React & TypeScript</span>
      </div>
    </footer>
  )
}
