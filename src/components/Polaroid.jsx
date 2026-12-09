import { useId } from 'react'

export default function Polaroid({ src, caption = '', rotate = -3, className = '', delay = null }) {
  const gid = useId().replace(/:/g, '')
  const style = { '--rot': `${rotate}deg` }
  if (delay !== null) style['--in-delay'] = `${delay}s`

  return (
    <figure className={`polaroid ${className}`} style={style}>
      <span className="tape" aria-hidden="true" />
      <div className="polaroid-frame">
        {src ? (
          <img src={src} alt={caption || 'A photo memory'} />
        ) : (
          <div className="polaroid-ph">
            <svg className="ph-art" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id={`sky${gid}`} x1="0" y1="0" x2=".8" y2="1">
                  <stop offset="0" stopColor="#fceadd" />
                  <stop offset="1" stopColor="#f1c8ba" />
                </linearGradient>
              </defs>
              <rect width="120" height="120" fill={`url(#sky${gid})`} />
              <circle cx="84" cy="33" r="13" fill="#fff6e6" opacity=".9" />
              <path d="M-4 94c18-18 32-18 47-5s27 10 44-6 24-13 37-3v44H-4Z" fill="#f2bfae" />
              <path d="M-4 106c16-10 33-10 50 0s33 8 50-3 22-8 22-8v29H-4Z" fill="#e9ad9a" />
            </svg>
            <span className="ph-hint">your photo</span>
          </div>
        )}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
