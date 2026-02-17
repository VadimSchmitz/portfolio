export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge fade-in">
            <span className="dot" />
            Available for work
          </div>
          <h1 className="fade-in fade-in-delay-1">
            I build things<br />
            with <span className="gradient-text">math & code</span>
          </h1>
          <p className="fade-in fade-in-delay-2">
            Developer exploring the intersection of mathematics, visualization,
            and software engineering. Currently diving deep into cloud infrastructure
            and interactive experiences.
          </p>
          <div className="hero-buttons fade-in fade-in-delay-3">
            <a href="#projects" className="btn btn-primary">
              View Projects →
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
