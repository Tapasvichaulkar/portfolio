export default function AvatarIllustration() {
  return (
    <div
      style={{
        width: 'clamp(200px, 28vw, 300px)',
        height: 'clamp(240px, 33vw, 360px)',
        borderRadius: '130px 130px 90px 90px',
        background: 'linear-gradient(160deg, #fdf2f8 0%, #fce7f3 100%)',
        border: '2px solid #fbcfe8',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
    >
      <svg
        width="100%"
        height="90%"
        viewBox="0 0 280 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: 'absolute', bottom: 0 }}
        aria-hidden="true"
      >
        {/* Body glow */}
        <ellipse cx="140" cy="340" rx="90" ry="60" fill="#f9a8d4" opacity="0.3" />

        {/* Head base */}
        <circle cx="140" cy="130" r="62" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="2" />
        <circle cx="140" cy="125" r="48" fill="#fda4af" opacity="0.4" />
        <ellipse cx="140" cy="118" rx="30" ry="34" fill="#be185d" opacity="0.15" />
        <circle cx="140" cy="112" r="22" fill="#9d174d" opacity="0.2" />

        {/* Eyes */}
        <ellipse cx="128" cy="110" rx="5" ry="6" fill="#1c1c1c" opacity="0.7" />
        <ellipse cx="152" cy="110" rx="5" ry="6" fill="#1c1c1c" opacity="0.7" />
        <circle cx="130" cy="108" r="2" fill="#fff" opacity="0.8" />
        <circle cx="154" cy="108" r="2" fill="#fff" opacity="0.8" />

        {/* Smile */}
        <path
          d="M130 126 Q140 133 150 126"
          stroke="#9d174d"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />

        {/* Body */}
        <rect x="90" y="190" width="100" height="130" rx="20" fill="#fce7f3" stroke="#fbcfe8" strokeWidth="1.5" />
        <rect x="100" y="195" width="80" height="110" rx="16" fill="#fdf2f8" />

        {/* Laptop screen dots */}
        <circle cx="120" cy="215" r="4" fill="#ec4899" opacity="0.6" />
        <circle cx="140" cy="215" r="4" fill="#ec4899" opacity="0.4" />
        <circle cx="160" cy="215" r="4" fill="#ec4899" opacity="0.2" />

        {/* Code lines */}
        <rect x="105" y="230" width="70" height="4" rx="2" fill="#fbcfe8" />
        <rect x="105" y="240" width="50" height="4" rx="2" fill="#fbcfe8" />
        <rect x="105" y="250" width="60" height="4" rx="2" fill="#fbcfe8" />
        <rect x="105" y="260" width="40" height="4" rx="2" fill="#fbcfe8" opacity="0.6" />

        {/* Arms */}
        <path d="M60 190 Q50 175 65 165 Q75 160 80 175" stroke="#fbcfe8" strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M220 190 Q230 175 215 165 Q205 160 200 175" stroke="#fbcfe8" strokeWidth="12" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  )
}
