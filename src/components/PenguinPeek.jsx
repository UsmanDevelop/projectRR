export default function PenguinPeek({ className = '' }) {
  return (
    <svg
      className={`penguin-peek ${className}`}
      viewBox="0 0 220 232"
      fill="none"
      role="img"
      aria-label="A penguin popping out of a birthday gift"
    >
      <ellipse cx="110" cy="222" rx="82" ry="9" fill="#3a2e2e" opacity=".1" />

      {/* penguin */}
      <path
        d="M110 18c33 0 50 30 50 70 0 43-18 66-50 66s-50-23-50-66c0-40 17-70 50-70Z"
        fill="#3a2e2e"
      />
      <path
        d="M110 40c21 0 34 21 34 51 0 33-14 50-34 50s-34-17-34-50c0-30 13-51 34-51Z"
        fill="#fffaf0"
      />
      <path d="M91 78c3.5-4 9-4 12.5 0" stroke="#3a2e2e" strokeWidth="3.4" strokeLinecap="round" />
      <path
        d="M116.5 78c3.5-4 9-4 12.5 0"
        stroke="#3a2e2e"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <ellipse cx="90" cy="90" rx="5.5" ry="3.4" fill="#f6b9c2" opacity=".75" />
      <ellipse cx="130" cy="90" rx="5.5" ry="3.4" fill="#f6b9c2" opacity=".75" />
      <path
        d="M104 87c2-1.6 10-1.6 12 0 1.4 1.2.6 2.8-.9 3.6L111 93.6c-.7.3-1.3.3-2 0l-4.1-3c-1.5-.8-2.3-2.4-.9-3.6Z"
        fill="#f0a34b"
      />

      {/* gift box */}
      <rect x="34" y="146" width="152" height="72" rx="12" fill="#f5bccb" />
      <rect x="26" y="132" width="168" height="26" rx="9" fill="#efa9bd" />
      <rect x="100" y="132" width="20" height="86" fill="#dd8ba2" />
      <rect x="34" y="176" width="152" height="18" fill="#dd8ba2" />
      <path
        d="M110 180c-13-2-21-11-19-17 2-6 12-4 19 5 7-9 17-11 19-5 2 6-6 15-19 17Z"
        fill="#e79cb0"
      />
      <circle cx="110" cy="175" r="5.5" fill="#dd8ba2" />

      {/* little flippers resting on the rim */}
      <ellipse cx="52" cy="137" rx="10" ry="6.5" fill="#3a2e2e" transform="rotate(-18 52 137)" />
      <ellipse
        cx="168"
        cy="137"
        rx="10"
        ry="6.5"
        fill="#3a2e2e"
        transform="rotate(18 168 137)"
      />
    </svg>
  )
}
