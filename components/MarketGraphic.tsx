export function MarketGraphic() {
  return (
    <div className="market-graphic" aria-hidden="true">
      <div className="market-graphic__caption">
        <span>Global market access</span>
        <span>Structured around you</span>
      </div>
      <svg viewBox="0 0 720 620" role="presentation">
        <defs>
          <linearGradient id="market-line" x1="70" y1="0" x2="650" y2="0">
            <stop offset="0" stopColor="#92703d" />
            <stop offset=".45" stopColor="#e3c17d" />
            <stop offset="1" stopColor="#a87b36" />
          </linearGradient>
          <radialGradient id="market-glow" cx="50%" cy="45%" r="55%">
            <stop offset="0" stopColor="#d8b56d" stopOpacity=".22" />
            <stop offset="1" stopColor="#d8b56d" stopOpacity="0" />
          </radialGradient>
          <clipPath id="market-circle">
            <circle cx="360" cy="295" r="224" />
          </clipPath>
        </defs>
        <circle cx="360" cy="295" r="275" fill="url(#market-glow)" />
        <circle cx="360" cy="295" r="224" className="market-graphic__rim" />
        <g clipPath="url(#market-circle)" className="market-graphic__grid">
          {[110, 172, 234, 296, 358, 420, 482].map((y) => (
            <line key={`h-${y}`} x1="85" y1={y} x2="635" y2={y} />
          ))}
          {[120, 200, 280, 360, 440, 520, 600].map((x) => (
            <line key={`v-${x}`} x1={x} y1="60" x2={x} y2="530" />
          ))}
          <ellipse cx="360" cy="295" rx="160" ry="224" />
          <ellipse cx="360" cy="295" rx="80" ry="224" />
          <path d="M102 390 C158 366 174 408 221 366 S303 274 342 303 397 379 438 325 501 211 615 244" className="market-graphic__line" />
          <path d="M102 390 C158 366 174 408 221 366 S303 274 342 303 397 379 438 325 501 211 615 244 L615 520 L102 520 Z" className="market-graphic__area" />
        </g>
        <g className="market-graphic__nodes">
          <circle cx="221" cy="366" r="6" />
          <circle cx="342" cy="303" r="6" />
          <circle cx="438" cy="325" r="6" />
          <circle cx="558" cy="229" r="6" />
        </g>
        <g className="market-graphic__labels">
          <text x="80" y="575">CURRENCIES</text>
          <text x="292" y="575">COMMODITIES</text>
          <text x="532" y="575">INDICES</text>
        </g>
      </svg>
      <div className="market-graphic__seal">
        <span>FSC</span>
        <small>Mauritius</small>
      </div>
    </div>
  );
}
