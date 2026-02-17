const projects = [
  {
    title: 'Lorenz Attractor Simulator',
    description: 'Interactive 3D simulation of chaotic systems. Tweak parameters in real-time and watch trajectories diverge beautifully.',
    tags: ['Three.js', 'WebGL', 'Math'],
    color: '#7c3aed',
  },
  {
    title: 'Fourier Series Visualizer',
    description: 'Draw any shape and decompose it into rotating circles. Watch Fourier transforms come alive with interactive animations.',
    tags: ['Canvas', 'TypeScript', 'DSP'],
    color: '#3b82f6',
  },
  {
    title: 'Fractal Explorer',
    description: 'GPU-accelerated Mandelbrot and Julia set explorer with smooth zooming and custom color palettes.',
    tags: ['WebGL', 'GLSL', 'React'],
    color: '#ec4899',
  },
  {
    title: 'Cloud Deploy Pipeline',
    description: 'Full CI/CD pipeline: GitHub Actions → Docker → ECR → ECS. Zero-downtime deployments with automated rollbacks.',
    tags: ['AWS', 'Docker', 'GitHub Actions'],
    color: '#f59e0b',
  },
]

function ProjectPreview({ color }: { color: string }) {
  return (
    <div className="project-preview" style={{
      background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="40" r="30" stroke={color} strokeWidth="1" opacity="0.3" />
        <circle cx="40" cy="40" r="20" stroke={color} strokeWidth="1" opacity="0.5" />
        <circle cx="40" cy="40" r="10" stroke={color} strokeWidth="1.5" opacity="0.7" />
        <circle cx="40" cy="40" r="3" fill={color} opacity="0.9" />
      </svg>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <div className="section-label">// projects</div>
          <h2 className="section-title">Things I've built</h2>
          <p className="section-subtitle">
            Interactive math visualizations, creative coding experiments, and cloud infrastructure.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>
              <ProjectPreview color={project.color} />
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span className="project-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
