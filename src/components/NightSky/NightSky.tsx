import { useEffect, useRef } from 'react'
import styles from './NightSky.module.css'

const MAX_STARS = 320
const MIN_STARS = 130
/** One star for roughly this many square pixels of window. */
const AREA_PER_STAR = 4500
const DRIFTING_STARS = 12
/** About 30 drawings a second: smooth for slow movement, and easy on the battery. */
const FRAME_GAP_MS = 32

type Star = {
  /** Position as a fraction of the window, so stars stay put when it is resized. */
  x: number
  y: number
  radius: number
  brightness: number
  /** How long one twinkle takes, in seconds. */
  twinkleSeconds: number
  /** Where in its twinkle the star starts, so they do not all pulse together. */
  twinkleOffset: number
  /** Sideways speed in pixels per second. Most stars do not move. */
  drift: number
}

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min)
}

function createStars(): Star[] {
  return Array.from({ length: MAX_STARS }, (_, index) => {
    // Multiplying two random numbers gives many small stars and only a few large ones.
    const size = Math.random() * Math.random()
    return {
      x: Math.random(),
      y: Math.random(),
      radius: 0.5 + size * 1.1,
      brightness: 0.35 + size * 0.5,
      twinkleSeconds: randomBetween(4, 10),
      twinkleOffset: randomBetween(0, Math.PI * 2),
      drift: index < DRIFTING_STARS ? randomBetween(2, 5) : 0,
    }
  })
}

/** Decorative night sky that sits behind the whole page. */
export function NightSky() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const stars = createStars()
    const starColour = getComputedStyle(canvas).getPropertyValue('--color-star')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let frame = 0
    let lastDrawn = 0

    function draw(time: number) {
      const seconds = time / 1000
      const count = Math.min(MAX_STARS, Math.max(MIN_STARS, (width * height) / AREA_PER_STAR))

      context!.clearRect(0, 0, width, height)
      context!.fillStyle = starColour
      for (const star of stars.slice(0, count)) {
        const wave = Math.sin((seconds / star.twinkleSeconds) * Math.PI * 2 + star.twinkleOffset)
        // Fades between 40% and 100% of the star's brightness, so it never vanishes.
        context!.globalAlpha = star.brightness * (0.7 + 0.3 * wave)
        // The remainder (%) brings a drifting star back in from the left edge.
        const x = (star.x * width + star.drift * seconds) % width
        context!.beginPath()
        context!.arc(x, star.y * height, star.radius, 0, Math.PI * 2)
        context!.fill()
      }
    }

    // Browsers stop calling this while the tab is hidden, which pauses the animation.
    function animate(time: number) {
      if (time - lastDrawn >= FRAME_GAP_MS) {
        lastDrawn = time
        draw(time)
      }
      frame = requestAnimationFrame(animate)
    }

    function start() {
      cancelAnimationFrame(frame)
      if (reducedMotion.matches) draw(0)
      else frame = requestAnimationFrame(animate)
    }

    function resize() {
      // Extra pixels on high-resolution screens keep the stars sharp.
      const pixelRatio = Math.min(window.devicePixelRatio, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas!.width = width * pixelRatio
      canvas!.height = height * pixelRatio
      context!.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      // Resizing clears the canvas, so draw straight away to avoid a blank flash.
      draw(reducedMotion.matches ? 0 : performance.now())
    }

    resize()
    start()
    window.addEventListener('resize', resize)
    reducedMotion.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      reducedMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    // aria-hidden: screen readers skip this, because it is only decoration.
    <div className={styles.sky} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.stars} />
      <svg className={styles.moon} viewBox="0 0 100 100">
        <path d="M62 8A44 44 0 1 0 92 66A36 36 0 1 1 62 8Z" />
      </svg>
    </div>
  )
}
