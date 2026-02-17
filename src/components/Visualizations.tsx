import FourierViz from './FourierViz'
import LorenzViz from './LorenzViz'

export default function Visualizations() {
  return (
    <section className="viz-section" id="visualizations">
      <div className="container">
        <div className="section-header">
          <div className="section-label">// visualizations</div>
          <h2 className="section-title">Math in motion</h2>
          <p className="section-subtitle">
            Interactive mathematical visualizations — drag, zoom, and explore.
          </p>
        </div>

        <div className="viz-grid">
          {/* 2D Fourier Epicycles */}
          <div className="viz-container">
            <div className="viz-header">
              <h3>Fourier Epicycles</h3>
              <span className="viz-label">2D · Canvas</span>
            </div>
            <div className="viz-body">
              <FourierViz />
            </div>
          </div>

          {/* 3D Lorenz Attractor */}
          <div className="viz-container">
            <div className="viz-header">
              <h3>Lorenz Attractor</h3>
              <span className="viz-label">3D · WebGL</span>
            </div>
            <div className="viz-body">
              <LorenzViz />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
