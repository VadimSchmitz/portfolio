import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Visualizations from './components/Visualizations'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return (
    <>
      {/* Ambient background effects */}
      <div className="grid-bg" />
      <div className="glow-orb glow-orb-1" />
      <div className="glow-orb glow-orb-2" />

      {/* Cursor glow follow */}
      <div
        style={{
          position: 'fixed',
          left: mousePos.x - 150,
          top: mousePos.y - 150,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
          transition: 'left 0.3s ease-out, top 0.3s ease-out',
        }}
      />

      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Visualizations />
      <Contact />
      <Footer />
    </>
  )
}

export default App
