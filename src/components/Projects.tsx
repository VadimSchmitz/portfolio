const projects = [
  {
    name: 'Lorem Ipsum Project',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
    tech: 'lorem · ipsum · dolor · sit · amet',
    link: '#',
  },
]

export default function Projects() {
  return (
    <section className="sec" id="projects">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">03</span>
          <span className="sec-title">Projects</span>
        </div>
        <p className="proj-intro">
          Side projects and things I'm building to learn. This section will
          grow — I have more in the pipeline.
        </p>
        <div className="proj-grid">
          {projects.map((p) => (
            <a
              className="proj-card"
              key={p.name}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="proj-meta">{p.tech}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
