// Decorative, original SVG illustration (no third-party imagery).
export default function ShakeArt() {
  return (
    <svg className="shake-art" viewBox="0 0 320 380" role="img" aria-label="Illustration of a berry protein shake">
      <defs>
        <linearGradient id="drink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2a7c3" />
          <stop offset="1" stopColor="#c2477a" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
          <stop offset=".5" stopColor="#ffffff" stopOpacity=".1" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".45" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="200" r="150" fill="#e7f2ea" />
      <rect x="182" y="20" width="10" height="150" rx="5" transform="rotate(12 187 95)" fill="#0f4d33" />
      <path d="M92 110h136l-16 240a14 14 0 0 1-14 13h-76a14 14 0 0 1-14-13z" fill="url(#drink)" />
      <path d="M92 110h136l-3 40H95z" fill="#fbd3e2" />
      <path d="M86 96h148l-22 268a16 16 0 0 1-16 15h-72a16 16 0 0 1-16-15z" fill="url(#glass)" stroke="#0f4d33" strokeOpacity=".25" strokeWidth="3" />
      <g fill="#3b2a5a">
        <circle cx="128" cy="98" r="13" />
        <circle cx="146" cy="90" r="11" />
        <circle cx="140" cy="106" r="10" />
      </g>
      <g fill="#e2465f">
        <path d="M176 82c12-6 26 2 24 16-2 12-14 20-22 20s-16-14-14-22c1-6 5-11 12-14z" />
      </g>
      <path d="M186 76c4-8 12-10 16-8-2 6-8 10-16 8z" fill="#2f8a4e" />
      <g fill="#ffffff" opacity=".7">
        <circle cx="120" cy="200" r="4" />
        <circle cx="190" cy="250" r="3" />
        <circle cx="150" cy="300" r="3.5" />
      </g>
    </svg>
  );
}
