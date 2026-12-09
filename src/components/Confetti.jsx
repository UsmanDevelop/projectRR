import { useMemo } from 'react'

const COLORS = ['#e07a5f', '#f2c14e', '#f3b6c5', '#9db6a4', '#c9b6e4', '#e8a87c']

// Small seeded PRNG so the confetti is random-looking but stable across renders
function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export default function Confetti({ count = 48 }) {
  const pieces = useMemo(() => {
    const rand = seededRandom(97)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: rand() * 100,
      delay: -(rand() * 9),
      duration: 6.5 + rand() * 6,
      drift: (rand() - 0.5) * 180,
      spin: 360 + rand() * 540,
      size: 6 + rand() * 8,
      color: COLORS[i % COLORS.length],
      round: rand() > 0.62,
    }))
  }, [count])

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`confetti-piece${p.round ? ' is-round' : ''}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.round ? p.size : p.size * 1.7}px`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            '--drift': `${p.drift}px`,
            '--spin': `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  )
}
