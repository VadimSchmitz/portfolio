const experiences = [
  {
    role: 'Automation Engineer',
    company: 'Damen Naval',
    date: 'Jan 2025 – Jul 2025',
    location: 'Vlissingen, Netherlands · Hybrid',
    bullets: [
      'Developed tailored automation solutions for the ASWF naval project as part of a multidisciplinary team, meeting all customer requirements and project constraints.',
      'Contributed to the internal AI research team, identifying organizational AI use cases and developing customized solutions to enhance operational efficiency.',
    ],
    tech: ['python', 'automation', 'ai / ml research'],
  },
  {
    role: 'Control Systems Engineer',
    company: 'Progmatic',
    date: 'Dec 2023 – Nov 2024',
    location: 'Steenbergen, Netherlands · Hybrid',
    bullets: [
      'Established end-to-end expertise in industrial automation, from hands-on field configuration of hardware and software to remote system support.',
      'Led key innovation initiatives in OT security (penetration testing), software testing and simulation strategies, and deploying modern data monitoring stacks (Docker, Grafana).',
      'Drove the standardization of PLC/HMI software to significantly improve system maintainability and reduce configuration times.',
    ],
    tech: ['docker', 'grafana', 'ot security', 'plc / scada / hmi'],
  },
  {
    role: 'Internship: WPF Application Developer',
    company: 'Progression IT Business Solutions B.V.',
    date: 'Jul 2023 – Dec 2023',
    location: 'Terneuzen, Netherlands · On-site',
    bullets: [
      'Analyzed the feasibility of migrating a single-tenant, single-threaded WPF desktop application to a scalable, multi-tenant Software as a Service (SaaS) architecture.',
    ],
    tech: ['c#', '.net / wpf', 'cloud architecture'],
  },
  {
    role: 'Internship: Junior Full-Stack Web Developer',
    company: 'Ibuildings — a Dawn Technology company',
    date: 'Jan 2022 – Jun 2022',
    location: 'Vlissingen, Netherlands · On-site',
    bullets: [
      'Architected and implemented a complete CI/CD pipeline from scratch using GitHub Actions and Docker, significantly accelerating the development lifecycle and improving deployment reliability.',
    ],
    tech: ['docker', 'github actions', 'ci / cd'],
  },
]

export default function Experience() {
  return (
    <section className="sec" id="experience">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">02</span>
          <span className="sec-title">Experience</span>
        </div>
        <div className="exp-list">
          {experiences.map((e) => (
            <div className="exp-card" key={e.role}>
              <div className="exp-header">
                <div>
                  <h3>{e.role}</h3>
                  <span className="exp-company">{e.company}</span>
                </div>
                <div className="exp-meta">
                  <span className="exp-date">{e.date}</span>
                  <span className="exp-location">{e.location}</span>
                </div>
              </div>
              <ul className="exp-bullets">
                {e.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="exp-tech">
                {e.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
