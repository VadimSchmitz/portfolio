import { useRef, useEffect } from 'react'

/**
 * 2D Fourier epicycles drawing on a Canvas.
 * Decomposes a pre-defined path into circular orbits and animates them.
 */
export default function FourierViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    let animId: number
    let time = 0

    // Generate a heart-like path for decomposition
    const N = 128
    const path: { x: number; y: number }[] = []
    for (let i = 0; i < N; i++) {
      const t = (i / N) * Math.PI * 2
      // Heart parametric curve
      const x = 16 * Math.sin(t) ** 3
      const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
      path.push({ x: x * 5, y: y * 5 })
    }

    // Compute DFT
    type Coeff = { freq: number; amp: number; phase: number; re: number; im: number }
    const dft: Coeff[] = []
    for (let k = 0; k < N; k++) {
      let re = 0, im = 0
      for (let n = 0; n < N; n++) {
        const angle = (2 * Math.PI * k * n) / N
        re += path[n].x * Math.cos(angle) + path[n].y * Math.sin(angle)
        im += -path[n].x * Math.sin(angle) + path[n].y * Math.cos(angle)
      }
      re /= N
      im /= N
      const amp = Math.sqrt(re * re + im * im)
      const phase = Math.atan2(im, re)
      dft.push({ freq: k, amp, phase, re, im })
    }
    dft.sort((a, b) => b.amp - a.amp)

    const trailPoints: { x: number; y: number }[] = []
    const maxTrail = N

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.width / window.devicePixelRatio
      const h = canvas.height / window.devicePixelRatio

      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2
      let x = cx
      let y = cy

      // Draw epicycles
      const numCircles = Math.min(40, dft.length)
      for (let i = 0; i < numCircles; i++) {
        const { freq, amp, phase } = dft[i]
        const angle = freq * time + phase

        // Circle
        ctx.beginPath()
        ctx.arc(x, y, amp, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(124, 58, 237, ${0.15 + 0.1 * (1 - i / numCircles)})`
        ctx.lineWidth = 1
        ctx.stroke()

        // Radius line
        const nx = x + amp * Math.cos(angle)
        const ny = y + amp * Math.sin(angle)
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(nx, ny)
        ctx.strokeStyle = `rgba(167, 139, 250, ${0.3 + 0.3 * (1 - i / numCircles)})`
        ctx.lineWidth = 1
        ctx.stroke()

        // Small dot at joint
        ctx.beginPath()
        ctx.arc(nx, ny, 2, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(167, 139, 250, 0.6)'
        ctx.fill()

        x = nx
        y = ny
      }

      // Add to trail
      trailPoints.unshift({ x, y })
      if (trailPoints.length > maxTrail) trailPoints.pop()

      // Draw trail
      if (trailPoints.length > 1) {
        ctx.beginPath()
        ctx.moveTo(trailPoints[0].x, trailPoints[0].y)
        for (let i = 1; i < trailPoints.length; i++) {
          ctx.lineTo(trailPoints[i].x, trailPoints[i].y)
        }
        ctx.strokeStyle = 'rgba(124, 58, 237, 0.8)'
        ctx.lineWidth = 2
        ctx.shadowColor = 'rgba(124, 58, 237, 0.5)'
        ctx.shadowBlur = 10
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      // Glow at tip
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fillStyle = '#a78bfa'
      ctx.shadowColor = '#7c3aed'
      ctx.shadowBlur = 15
      ctx.fill()
      ctx.shadowBlur = 0

      time += (2 * Math.PI) / N / 2
      if (time > 2 * Math.PI) {
        time = 0
        trailPoints.length = 0
      }

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
}
