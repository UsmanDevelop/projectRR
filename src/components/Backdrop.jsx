import { useMemo } from 'react'
import { Balloon, Heart, Sparkle } from './Doodles'

const FALLING_HEARTS = [
  { left: '5%', size: 22, duration: 12, delay: 0, color: 'var(--pink-deep)', opacity: 0.35 },
  { left: '16%', size: 14, duration: 16, delay: -5, color: 'var(--coral)', opacity: 0.3 },
  { left: '29%', size: 46, duration: 14, delay: -9, color: 'var(--pink-deep)', opacity: 0.18 },
  { left: '43%', size: 12, duration: 18, delay: -2, color: 'var(--yellow)', opacity: 0.35 },
  { left: '58%', size: 20, duration: 13, delay: -7, color: 'var(--coral)', opacity: 0.28 },
  { left: '71%', size: 15, duration: 17, delay: -11, color: 'var(--pink-deep)', opacity: 0.32 },
  { left: '84%', size: 58, duration: 15, delay: -4, color: 'var(--pink-deep)', opacity: 0.16 },
  { left: '94%', size: 13, duration: 19, delay: -8, color: 'var(--coral)', opacity: 0.3 },
  { left: '66%', size: 38, duration: 20, delay: -13, color: 'var(--coral)', opacity: 0.15 },
]

function FallingHearts() {
  return (
    <div className="falling-hearts" aria-hidden="true">
      {FALLING_HEARTS.map((h, i) => (
        <Heart
          key={i}
          className="falling-heart"
          style={{
            left: h.left,
            '--size': `${h.size}px`,
            '--duration': `${h.duration}s`,
            '--delay': `${h.delay}s`,
            '--color': h.color,
            '--opacity': h.opacity,
          }}
        />
      ))}
    </div>
  )
}

const rand = (min, max) => Math.random() * (max - min) + min

function randomStar() {
  return {
    left: rand(2, 95),
    top: rand(3, 93),
    size: rand(14, 22),
    duration: rand(1.4, 3.0),
    delay: -rand(0, 2.4),
    rotate: rand(-25, 25),
    color: Math.random() < 0.72 ? 'var(--yellow)' : 'var(--coral)',
  }
}

const STAR_COUNT = 24

function TwinklingStars() {
  // Random layout, chosen once — each star stays in its spot and just twinkles
  const stars = useMemo(() => Array.from({ length: STAR_COUNT }, randomStar), [])

  return stars.map((s, i) => (
    <Sparkle
      key={i}
      className="twinkle-star"
      style={{
        left: `${s.left}%`,
        top: `${s.top}%`,
        '--size': `${s.size}px`,
        '--duration': `${s.duration}s`,
        '--delay': `${s.delay}s`,
        '--r': `${s.rotate}deg`,
        '--color': s.color,
      }}
    />
  ))
}

const BALLOONS = [
  { left: '8%', size: 30, duration: 16, delay: 0, color: 'var(--pink-deep)', opacity: 0.3, rotate: -6 },
  { left: '24%', size: 22, duration: 21, delay: -7, color: 'var(--coral)', opacity: 0.25, rotate: 5 },
  { left: '46%', size: 26, duration: 18, delay: -12, color: 'var(--yellow)', opacity: 0.22, rotate: -3 },
  { left: '67%', size: 34, duration: 23, delay: -4, color: 'var(--pink-deep)', opacity: 0.2, rotate: 8 },
  { left: '88%', size: 20, duration: 17, delay: -15, color: 'var(--coral)', opacity: 0.28, rotate: -10 },
]

function RisingBalloons() {
  return (
    <div className="rising-balloons" aria-hidden="true">
      {BALLOONS.map((b, i) => (
        <Balloon
          key={i}
          className="rising-balloon"
          style={{
            left: b.left,
            '--size': `${b.size}px`,
            '--duration': `${b.duration}s`,
            '--delay': `${b.delay}s`,
            '--color': b.color,
            '--opacity': b.opacity,
            '--r': `${b.rotate}deg`,
          }}
        />
      ))}
    </div>
  )
}

export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <FallingHearts />
      <TwinklingStars />
      <RisingBalloons />
    </div>
  )
}
