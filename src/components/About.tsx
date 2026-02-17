const techs = [
  'React', 'TypeScript', 'Node.js', 'Python',
  'Three.js', 'WebGL', 'Docker', 'AWS',
  'PostgreSQL', 'GitHub Actions', 'Terraform', 'Linux',
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-header">
          <div className="section-label">// about</div>
          <h2 className="section-title">A bit about me</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm a developer with a passion for building interactive web experiences
              and mathematical visualizations. I love taking complex concepts and making
              them tangible through code.
            </p>
            <p>
              Currently exploring cloud infrastructure with AWS — containerizing projects
              with Docker, setting up CI/CD pipelines with GitHub Actions, and deploying
              via ECR and ECS. The goal: push code, everything else is automated.
            </p>
            <p>
              When I'm not coding, I'm probably sketching out mathematical surfaces
              or experimenting with generative art algorithms.
            </p>

            <div className="tech-stack">
              {techs.map(t => (
                <span className="tech-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>

          <div className="about-visual">
            <div style={{
              width: 300,
              height: 300,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-card-hover) 100%)',
              border: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '6rem',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <span style={{ position: 'relative', zIndex: 1 }}>∑</span>
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'conic-gradient(from 0deg, transparent, rgba(124,58,237,0.1), transparent, rgba(59,130,246,0.1), transparent)',
                animation: 'spin 8s linear infinite',
              }} />
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
