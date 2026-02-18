import AsciiHero from './AsciiHero'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <AsciiHero />
      </div>
      <div className="hero-fg">
        <p className="hero-greeting">Hi, I'm</p>
        <h1>Vadim Schmitz</h1>
        <p className="hero-role">Software Developer</p>
        <p className="hero-sub">
          I work with industrial systems, automation, and infrastructure.
          Based in the Netherlands.
        </p>
        <div className="hero-cta">
          <a href="#experience" className="active">cv</a>
          <a href="#projects">projects</a>
          <a href="#contact">contact</a>
        </div>
      </div>
    </section>
  )
}
