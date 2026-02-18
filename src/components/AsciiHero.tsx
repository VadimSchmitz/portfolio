import { useRef, useEffect } from 'react'

/*
 * Conway's Game of Life rendered as a colored ASCII field.
 *
 * - Cell age maps to color (young = warm amber → old = cool blue/green)
 * - Age also selects character weight: newborns are light, elders are dense
 * - Wrapping edges so patterns never die at borders
 * - Periodic gentle re-seeding in random patches to keep it alive forever
 * - Pure ASCII characters only
 */

const CHARS = ' .-~=+*#%@'

const PALETTE = [
  { r: 240, g: 180, b: 60  },  // newborn — bright amber
  { r: 240, g: 120, b: 80  },  // tangerine
  { r: 200, g: 95,  b: 100 },  // dusty rose
  { r: 165, g: 90,  b: 160 },  // mauve
  { r: 120, g: 110, b: 190 },  // periwinkle
  { r: 80,  g: 145, b: 180 },  // steel blue
  { r: 85,  g: 165, b: 130 },  // teal
  { r: 110, g: 185, b: 95  },  // green — ancient
]

type C3 = { r: number; g: number; b: number }

function lerpC(a: C3, b: C3, t: number): C3 {
  return { r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t }
}

function samplePalette(t: number): C3 {
  const ct = Math.max(0, Math.min(1, t))
  const idx = ct * (PALETTE.length - 1)
  const i = Math.floor(idx)
  return lerpC(PALETTE[i], PALETTE[Math.min(i + 1, PALETTE.length - 1)], idx - i)
}

export default function AsciiHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let animId: number

    const CELL_W = 10
    const CELL_H = 15
    const FONT = 12
    const MAX_AGE = 120       // age at which color fully cycles the palette
    const STEP_INTERVAL = 24  // frames between simulation steps (~2.5 steps/sec at 60fps)
    const RESEED_INTERVAL = 300 // frames between re-seeding patches
    const INITIAL_DENSITY = 0.15

    let cols = 0, rows = 0
    let grid: Uint8Array      // 0 = dead, 1 = alive
    let age: Uint16Array      // how many generations this cell has been alive
    let nextGrid: Uint8Array
    let nextAge: Uint16Array
    let frameCount = 0

    // Seed a region with random cells
    const seedRegion = (
      x0: number, y0: number, w: number, h: number, density: number
    ) => {
      for (let dy = 0; dy < h; dy++) {
        for (let dx = 0; dx < w; dx++) {
          const cx = (x0 + dx) % cols
          const cy = (y0 + dy) % rows
          if (Math.random() < density) {
            grid[cy * cols + cx] = 1
            age[cy * cols + cx] = 0
          }
        }
      }
    }

    // Place a known pattern at a position
    const placePattern = (pattern: number[][], px: number, py: number) => {
      for (let r = 0; r < pattern.length; r++) {
        for (let c = 0; c < pattern[r].length; c++) {
          if (pattern[r][c]) {
            const cx = (px + c) % cols
            const cy = (py + r) % rows
            grid[cy * cols + cx] = 1
            age[cy * cols + cx] = 0
          }
        }
      }
    }

    // Classic patterns for visual interest
    const GLIDER = [
      [0, 1, 0],
      [0, 0, 1],
      [1, 1, 1],
    ]
    const LWSS = [
      [0, 1, 0, 0, 1],
      [1, 0, 0, 0, 0],
      [1, 0, 0, 0, 1],
      [1, 1, 1, 1, 0],
    ]
    const R_PENTOMINO = [
      [0, 1, 1],
      [1, 1, 0],
      [0, 1, 0],
    ]
    const ACORN = [
      [0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [1, 1, 0, 0, 1, 1, 1],
    ]

    const initGrid = () => {
      const n = cols * rows
      grid = new Uint8Array(n)
      age = new Uint16Array(n)
      nextGrid = new Uint8Array(n)
      nextAge = new Uint16Array(n)

      // Random soup
      seedRegion(0, 0, cols, rows, INITIAL_DENSITY)

      // Scatter some classic patterns for extra structure
      const patterns = [R_PENTOMINO, ACORN, GLIDER, LWSS]
      for (let i = 0; i < 12; i++) {
        const p = patterns[i % patterns.length]
        const px = Math.floor(Math.random() * cols)
        const py = Math.floor(Math.random() * rows)
        placePattern(p, px, py)
      }
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.parentElement!.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = rect.width + 'px'
      canvas.style.height = rect.height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(rect.width / CELL_W)
      rows = Math.ceil(rect.height / CELL_H)
      initGrid()
    }

    const step = () => {
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // Count neighbors (wrapping)
          let neighbors = 0
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue
              const nx = (x + dx + cols) % cols
              const ny = (y + dy + rows) % rows
              neighbors += grid[ny * cols + nx]
            }
          }

          const idx = y * cols + x
          const alive = grid[idx]

          if (alive) {
            if (neighbors === 2 || neighbors === 3) {
              nextGrid[idx] = 1
              nextAge[idx] = Math.min(age[idx] + 1, MAX_AGE * 2)
            } else {
              nextGrid[idx] = 0
              nextAge[idx] = 0
            }
          } else {
            if (neighbors === 3) {
              nextGrid[idx] = 1
              nextAge[idx] = 0  // newborn
            } else {
              nextGrid[idx] = 0
              nextAge[idx] = 0
            }
          }
        }
      }

      // swap buffers
      const tmpG = grid; grid = nextGrid; nextGrid = tmpG
      const tmpA = age; age = nextAge; nextAge = tmpA
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.width / (window.devicePixelRatio || 1)
      const h = canvas.height / (window.devicePixelRatio || 1)

      // Step the simulation at controlled interval
      if (frameCount % STEP_INTERVAL === 0) {
        step()
      }

      // Periodic re-seeding: inject a small patch of random cells
      // and occasionally a classic pattern to keep things lively
      if (frameCount % RESEED_INTERVAL === 0 && frameCount > 0) {
        const patchW = Math.floor(cols * 0.15)
        const patchH = Math.floor(rows * 0.15)
        const px = Math.floor(Math.random() * (cols - patchW))
        const py = Math.floor(Math.random() * (rows - patchH))
        seedRegion(px, py, patchW, patchH, 0.2)

        // also drop a methuselah
        const methuselahs = [R_PENTOMINO, ACORN]
        const m = methuselahs[Math.floor(Math.random() * methuselahs.length)]
        placePattern(m, Math.floor(Math.random() * cols), Math.floor(Math.random() * rows))
      }

      // Render
      ctx.fillStyle = '#0e0e0e'
      ctx.fillRect(0, 0, w, h)
      ctx.font = `${FONT}px "JetBrains Mono", monospace`
      ctx.textBaseline = 'top'

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x
          if (!grid[idx]) continue

          const a = age[idx]
          const ageT = Math.min(a / MAX_AGE, 1)  // 0 = newborn, 1 = ancient

          // Character: young cells are faint, old cells are dense
          const ci = Math.min(
            Math.floor((0.3 + ageT * 0.7) * (CHARS.length - 1)),
            CHARS.length - 1
          )
          const ch = CHARS[ci]
          if (ch === ' ') continue

          // Color from age
          const c = samplePalette(ageT)
          const bright = 0.45 + ageT * 0.55
          const r = Math.floor(c.r * bright)
          const g = Math.floor(c.g * bright)
          const b = Math.floor(c.b * bright)

          ctx.fillStyle = `rgb(${r},${g},${b})`
          ctx.fillText(ch, x * CELL_W, y * CELL_H)
        }
      }

      frameCount++
      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} />
}
