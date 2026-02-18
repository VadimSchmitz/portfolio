export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <div className="sec-head">
          <span className="sec-num">01</span>
          <span className="sec-title">About</span>
        </div>
        <div className="about-cols">
          <div className="about-text">
            <p>
              I'm a developer who ended up in industrial environments—naval
              projects, factory floors, OT networks. Most of my work has been
              in the space where software meets physical systems, which means I
              spend a lot of time figuring out how things actually work before
              writing any code.
            </p>
            <p>
              I write mostly C# and Python, but I've touched a fair bit of
              everything depending on what the problem needed. I like
              containerizing things, setting up monitoring, and generally making
              systems less painful to work with. I'm not a specialist in one
              narrow thing—I'm the person who connects the dots between
              different domains.
            </p>
            <p>
              Right now I'm digging deeper into <strong>OT security</strong> and
              playing with how AI tooling can fit into real workflows (not just
              demos). I learn best by building, which is why this site exists.
            </p>
          </div>
          <div className="about-aside">
            <h4>languages & frameworks</h4>
            <div className="tag-row">
              <span className="tag t1">c# / .net</span>
              <span className="tag t1">python</span>
              <span className="tag t2">sql</span>
              <span className="tag t2">typescript</span>
            </div>
            <h4>infrastructure & tools</h4>
            <div className="tag-row">
              <span className="tag t4">docker</span>
              <span className="tag t4">github actions</span>
              <span className="tag t3">grafana</span>
              <span className="tag t3">linux</span>
            </div>
            <h4>domains</h4>
            <div className="tag-row">
              <span className="tag t3">plc / scada / hmi</span>
              <span className="tag t1">ot security</span>
              <span className="tag t4">pen testing</span>
              <span className="tag t4">organizational ai</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
