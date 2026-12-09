import { useEffect, useRef, useState } from 'react'

// How close (px) the cursor may get before the button bolts
const TRIGGER = 70
// A random landing spot must leave at least this much room from the cursor
const SAFE_DISTANCE = 160
// Breathing room from the window edges so it never parks half off-screen
const EDGE = 16

function distanceToRect(px, py, rect) {
  const dx = Math.max(rect.left - px, 0, px - rect.right)
  const dy = Math.max(rect.top - py, 0, py - rect.bottom)
  return Math.hypot(dx, dy)
}

function intersects(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
}

/**
 * A button that teleports to a random spot on the page whenever the pointer
 * gets close, never landing on top of another button.
 */
export default function DodgeButton({ children, style, ...props }) {
  const ref = useRef(null)
  const baseRef = useRef(null)
  const offsetRef = useRef({ x: 0, y: 0 })
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const measure = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      // The live rect already includes the applied offset — subtract it
      baseRef.current = {
        left: rect.left - offsetRef.current.x,
        top: rect.top - offsetRef.current.y,
        width: rect.width,
        height: rect.height,
      }
    }

    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, true)

    // The stage animates in on mount — re-measure once it has settled so the
    // dodge starts from the button's true resting position.
    const stage = ref.current?.closest('.stage')
    const onAnimationEnd = (event) => {
      if (event.target === stage) measure()
    }
    stage?.addEventListener('animationend', onAnimationEnd)
    const settle = setTimeout(measure, 700)

    let frame = 0
    const onPointerMove = (event) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const base = baseRef.current
        if (!base) return

        const cur = offsetRef.current
        const currentRect = {
          left: base.left + cur.x,
          top: base.top + cur.y,
          right: base.left + cur.x + base.width,
          bottom: base.top + cur.y + base.height,
        }
        if (distanceToRect(event.clientX, event.clientY, currentRect) > TRIGGER) return

        // Random parking spots are measured against the button's un-offset box
        const minX = EDGE - base.left
        const maxX = Math.max(minX, window.innerWidth - EDGE - base.left - base.width)
        const minY = EDGE - base.top
        const maxY = Math.max(minY, window.innerHeight - EDGE - base.top - base.height)

        // Don't teleport on top of another button (e.g. the Yes button)
        const screen = ref.current?.closest('.screen')
        const avoid = screen
          ? [...screen.querySelectorAll('button')]
              .filter((el) => el !== ref.current)
              .map((el) => el.getBoundingClientRect())
          : []

        let best = null
        let bestScore = -Infinity
        for (let i = 0; i < 40; i += 1) {
          const x = minX + Math.random() * (maxX - minX)
          const y = minY + Math.random() * (maxY - minY)
          const candidate = {
            left: base.left + x,
            top: base.top + y,
            right: base.left + x + base.width,
            bottom: base.top + y + base.height,
          }
          if (avoid.some((rect) => intersects(candidate, rect))) continue
          const score = distanceToRect(event.clientX, event.clientY, candidate)
          if (score > bestScore) {
            bestScore = score
            best = { x, y }
          }
          if (score >= SAFE_DISTANCE) break
        }

        if (best && bestScore > TRIGGER) {
          offsetRef.current = best
          setOffset(best)
        }
      })
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      clearTimeout(settle)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure, true)
      stage?.removeEventListener('animationend', onAnimationEnd)
    }
  }, [])

  return (
    <button
      ref={ref}
      type="button"
      {...props}
      style={{ ...style, transform: `translate(${offset.x}px, ${offset.y}px)` }}
    >
      {children}
    </button>
  )
}

