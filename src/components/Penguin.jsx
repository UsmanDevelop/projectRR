const GIFTS = [
  { box: '#f7c3d0', lid: '#f1adbf', ribbon: '#dc8ba2', bow: '#e79cb0' },
  { box: '#f8cdbc', lid: '#f2b8a2', ribbon: '#d9906f', bow: '#e5a488' },
  { box: '#f4c6df', lid: '#ecaed3', ribbon: '#d78cb9', bow: '#e6a0ca' },
]

export function PenguinCrying({ className = '', withGift = true }) {
  const gift = GIFTS[1]

  return (
    <svg
      className={`penguin penguin--crying ${className}`}
      viewBox="0 0 140 164"
      fill="none"
      role="img"
      aria-label="A little penguin crying"
    >
      {/* shadow + feet */}
      <ellipse cx="70" cy="153" rx="43" ry="7" fill="#3a2e2e" opacity=".1" />
      <ellipse cx="50" cy="143" rx="13" ry="6" fill="#f0a34b" />
      <ellipse cx="90" cy="143" rx="13" ry="6" fill="#f0a34b" />

      {/* flippers */}
      <ellipse cx="27" cy="99" rx="10" ry="25" fill="#3a2e2e" transform="rotate(16 27 99)" />
      <ellipse cx="113" cy="99" rx="10" ry="25" fill="#3a2e2e" transform="rotate(-16 113 99)" />

      {/* body + face */}
      <path
        d="M70 13c31 0 47 27 47 64 0 38-19 61-47 61S23 115 23 77c0-37 16-64 47-64Z"
        fill="#3a2e2e"
      />
      <path
        d="M70 35c20 0 33 20 33 47 0 30-14 47-33 47S37 112 37 82c0-27 13-47 33-47Z"
        fill="#fffaf0"
      />

      {/* sad eyes */}
      <path d="M50 69c3.5 4.5 9 4.5 12.5 0" stroke="#3a2e2e" strokeWidth="3.4" strokeLinecap="round" />
      <path
        d="M77.5 69c3.5 4.5 9 4.5 12.5 0"
        stroke="#3a2e2e"
        strokeWidth="3.4"
        strokeLinecap="round"
      />

      {/* blush + beak */}
      <ellipse cx="49" cy="81" rx="5.5" ry="3.4" fill="#f6b9c2" opacity=".75" />
      <ellipse cx="91" cy="81" rx="5.5" ry="3.4" fill="#f6b9c2" opacity=".75" />
      <path
        d="M64 78c2-1.6 10-1.6 12 0 1.4 1.2.6 2.8-.9 3.6L71 84.6c-.7.3-1.3.3-2 0l-4.1-3c-1.5-.8-2.3-2.4-.9-3.6Z"
        fill="#f0a34b"
      />

      {/* gift */}
      {withGift ? (
        <>
          <rect x="38" y="90" width="64" height="44" rx="7" fill={gift.box} />
          <rect x="34" y="83" width="72" height="17" rx="6" fill={gift.lid} />
          <rect x="65" y="83" width="10" height="51" fill={gift.ribbon} />
          <path
            d="M70 84c-8-1.5-13-7.5-11.5-11.5C59.9 68.6 66 70 70 76c4-6 10.1-7.4 11.5-3.5C83 76.5 78 82.5 70 84Z"
            fill={gift.bow}
          />
          <circle cx="70" cy="80.5" r="3.6" fill={gift.ribbon} />
        </>
      ) : null}

      {/* tears */}
      <path
        className="tear"
        d="M56 74c0 3.6-2.2 5.4-2.2 7a2.2 2.2 0 0 0 4.4 0c0-1.6-2.2-3.4-2.2-7Z"
        fill="#8ec5f0"
      />
      <path
        className="tear"
        d="M84 74c0 3.6-2.2 5.4-2.2 7a2.2 2.2 0 0 0 4.4 0c0-1.6-2.2-3.4-2.2-7Z"
        fill="#8ec5f0"
      />
    </svg>
  )
}

export default function Penguin({ variant = 0, className = '', withGift = true }) {
  const gift = GIFTS[variant % GIFTS.length]

  return (
    <svg
      className={`penguin ${className}`}
      viewBox="0 0 140 164"
      fill="none"
      role="img"
      aria-label="A little penguin holding a gift"
    >
      {/* shadow + feet */}
      <ellipse cx="70" cy="153" rx="43" ry="7" fill="#3a2e2e" opacity=".1" />
      <ellipse cx="50" cy="143" rx="13" ry="6" fill="#f0a34b" />
      <ellipse cx="90" cy="143" rx="13" ry="6" fill="#f0a34b" />

      {/* flippers */}
      <ellipse cx="27" cy="99" rx="10" ry="25" fill="#3a2e2e" transform="rotate(16 27 99)" />
      <ellipse cx="113" cy="99" rx="10" ry="25" fill="#3a2e2e" transform="rotate(-16 113 99)" />

      {/* body + face */}
      <path
        d="M70 13c31 0 47 27 47 64 0 38-19 61-47 61S23 115 23 77c0-37 16-64 47-64Z"
        fill="#3a2e2e"
      />
      <path
        d="M70 35c20 0 33 20 33 47 0 30-14 47-33 47S37 112 37 82c0-27 13-47 33-47Z"
        fill="#fffaf0"
      />

      {/* happy closed eyes */}
      <path d="M50 69c3.5-4 9-4 12.5 0" stroke="#3a2e2e" strokeWidth="3.4" strokeLinecap="round" />
      <path
        d="M77.5 69c3.5-4 9-4 12.5 0"
        stroke="#3a2e2e"
        strokeWidth="3.4"
        strokeLinecap="round"
      />

      {/* blush + beak */}
      <ellipse cx="49" cy="81" rx="5.5" ry="3.4" fill="#f6b9c2" opacity=".75" />
      <ellipse cx="91" cy="81" rx="5.5" ry="3.4" fill="#f6b9c2" opacity=".75" />
      <path
        d="M64 78c2-1.6 10-1.6 12 0 1.4 1.2.6 2.8-.9 3.6L71 84.6c-.7.3-1.3.3-2 0l-4.1-3c-1.5-.8-2.3-2.4-.9-3.6Z"
        fill="#f0a34b"
      />

      {/* gift */}
      {withGift ? (
        <>
          <rect x="38" y="90" width="64" height="44" rx="7" fill={gift.box} />
          <rect x="34" y="83" width="72" height="17" rx="6" fill={gift.lid} />
          <rect x="65" y="83" width="10" height="51" fill={gift.ribbon} />
          <path
            d="M70 84c-8-1.5-13-7.5-11.5-11.5C59.9 68.6 66 70 70 76c4-6 10.1-7.4 11.5-3.5C83 76.5 78 82.5 70 84Z"
            fill={gift.bow}
          />
          <circle cx="70" cy="80.5" r="3.6" fill={gift.ribbon} />
        </>
      ) : null}
    </svg>
  )
}
