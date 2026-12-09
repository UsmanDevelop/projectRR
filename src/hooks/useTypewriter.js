import { useCallback, useEffect, useRef, useState } from 'react'

// Pause a little longer after punctuation, like a real typewriter
const HARD_STOP = /[.!?…]/
const SOFT_STOP = /[,;:—]/

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Types an array of text blocks out one character at a time.
 * Returns the partially typed blocks, whether typing finished, and a
 * `finish()` function that reveals everything immediately.
 */
export function useTypewriter(blocks, { speed = 14, startDelay = 600 } = {}) {
  const [typed, setTyped] = useState(() =>
    blocks.map((block) => (prefersReducedMotion() ? block : '')),
  )
  const [done, setDone] = useState(prefersReducedMotion)

  const timerRef = useRef(0)
  const cancelledRef = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    cancelledRef.current = false
    let block = 0
    let char = 0

    const schedule = (fn, delay) => {
      timerRef.current = window.setTimeout(fn, delay)
    }

    const tick = () => {
      if (cancelledRef.current) return
      if (block >= blocks.length) {
        setDone(true)
        return
      }

      const text = blocks[block]
      // Split into code points so multi-byte emoji are never cut in half
      const chars = Array.from(text)
      if (char >= chars.length) {
        // Finished a block — give it a beat, then start the next one
        schedule(() => {
          block += 1
          char = 0
          tick()
        }, 420)
        return
      }

      char += 1
      const shown = chars.slice(0, char).join('')
      const currentBlock = block
      setTyped((prev) => {
        const next = prev.slice()
        next[currentBlock] = shown
        return next
      })

      const ch = chars[char - 1]
      let delay = speed + Math.random() * 12
      if (HARD_STOP.test(ch)) delay = 280
      else if (SOFT_STOP.test(ch)) delay = 120
      schedule(tick, delay)
    }

    schedule(tick, startDelay)
    return () => {
      cancelledRef.current = true
      window.clearTimeout(timerRef.current)
    }
  }, [blocks, speed, startDelay])

  const finish = useCallback(() => {
    cancelledRef.current = true
    window.clearTimeout(timerRef.current)
    setTyped(blocks.map((block) => block))
    setDone(true)
  }, [blocks])

  return { typed, done, finish }
}
