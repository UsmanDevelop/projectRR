export function Heart({ className = '', style }) {
  return (
    <svg
      className={`doodle doodle--heart ${className}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      <path
        d="M12 20.6C9.3 18.5 3 13.9 3 8.9 3 5.9 5.3 3.6 8.2 3.6c1.6 0 3 .8 3.8 2.1.8-1.3 2.2-2.1 3.8-2.1 2.9 0 5.2 2.3 5.2 5.3 0 5-6.3 9.6-9 11.7Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Balloon({ className = '', style }) {
  return (
    <svg
      className={`doodle doodle--balloon ${className}`}
      viewBox="0 0 40 64"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      <path
        d="M20 2c9.4 0 16 7.3 16 16.5C36 29 28.6 36.6 20 40c-8.6-3.4-16-11-16-21.5C4 9.3 10.6 2 20 2Z"
        fill="currentColor"
      />
      <path d="M20 40l-2.7 4.6h5.4L20 40Z" fill="currentColor" opacity=".85" />
      <path
        d="M20 45c0 6 5 8 3.4 13.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <ellipse
        cx="14"
        cy="11"
        rx="3.4"
        ry="5"
        fill="#fff"
        opacity=".5"
        transform="rotate(-18 14 11)"
      />
    </svg>
  )
}

export function Sparkle({ className = '', style }) {
  return (
    <svg
      className={`doodle doodle--sparkle ${className}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={style}
    >
      <path
        d="M12 2c.6 5.2 3.2 7.8 8.4 8.4-5.2.6-7.8 3.2-8.4 8.4-.6-5.2-3.2-7.8-8.4-8.4C8.8 9.8 11.4 7.2 12 2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Squiggle({ className = '' }) {
  return (
    <svg
      className={`doodle doodle--squiggle ${className}`}
      viewBox="0 0 120 12"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 8C14 1 26 1 38 7s24 6 36-1 24-5 44 1"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}
