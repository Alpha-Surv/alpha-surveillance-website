// Original hero artwork: terrain contours, a surveyed corridor and a drone scanning it.
export default function HeroArt() {
  const contours = Array.from({ length: 11 }, (_, i) => {
    const y = 80 + i * 62;
    return `M-40 ${y} C 180 ${y - 70}, 340 ${y + 60}, 560 ${y - 10} S 900 ${y - 90}, 1260 ${y + 20}`;
  });
  return (
    <svg className="hero-art" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ha-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a2a50" />
          <stop offset="1" stopColor="#051a33" />
        </linearGradient>
        <radialGradient id="ha-glow" cx="0.72" cy="0.38" r="0.5">
          <stop offset="0" stopColor="#3989df" stopOpacity="0.38" />
          <stop offset="1" stopColor="#3989df" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ha-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#79b8f0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#79b8f0" stopOpacity="0" />
        </linearGradient>
        <pattern id="ha-grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M60 0H0V60" fill="none" stroke="#9bcefa" strokeOpacity="0.07" />
        </pattern>
      </defs>
      <rect width="1200" height="760" fill="url(#ha-sky)" />
      <rect width="1200" height="760" fill="url(#ha-grid)" />
      <rect width="1200" height="760" fill="url(#ha-glow)" />

      <g fill="none" stroke="#79b8f0" strokeOpacity="0.16" strokeWidth="1.2">
        {contours.map((d, i) => <path key={i} d={d} />)}
      </g>

      {/* surveyed corridor */}
      <path className="ha-corridor" d="M120 700 C 380 560, 560 640, 760 470 S 1020 300, 1180 250" fill="none" stroke="#9bcefa" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="10 12" />
      <path d="M120 700 C 380 560, 560 640, 760 470 S 1020 300, 1180 250" fill="none" stroke="#3989df" strokeOpacity="0.25" strokeWidth="26" strokeLinecap="round" />
      {[[330, 590], [560, 600], [760, 470], [960, 360]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="5" fill="#9bcefa" />
          <circle cx={x} cy={y} r="14" fill="none" stroke="#9bcefa" strokeOpacity="0.5" />
        </g>
      ))}

      {/* scan beam */}
      <path d="M868 238 L760 470 L980 470 Z" fill="url(#ha-beam)" opacity="0.55" />

      {/* drone */}
      <g transform="translate(868 205)"><g className="ha-drone">
        <g stroke="#dcecfb" strokeWidth="5" strokeLinecap="round" opacity="0.95">
          <line x1="-14" y1="-14" x2="-62" y2="-52" />
          <line x1="14" y1="-14" x2="62" y2="-52" />
          <line x1="-14" y1="14" x2="-62" y2="52" />
          <line x1="14" y1="14" x2="62" y2="52" />
        </g>
        {[[-62, -52], [62, -52], [-62, 52], [62, 52]].map(([x, y]) => (
          <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
            <ellipse className="ha-rotor" rx="34" ry="7" fill="#9bcefa" fillOpacity="0.35" />
            <circle r="5" fill="#dcecfb" />
          </g>
        ))}
        <rect x="-26" y="-20" width="52" height="40" rx="14" fill="#eaf4ff" />
        <rect x="-16" y="-10" width="32" height="20" rx="8" fill="#0b294b" />
        <circle r="6" cy="0" fill="#79b8f0" />
      </g></g>

      {/* viewfinder corners, echoing the Alpha mark */}
      <g fill="none" stroke="#9bcefa" strokeWidth="2.5" strokeLinecap="square" opacity="0.85">
        <path d="M730 420 h-24 v24" transform="translate(54 -6)" />
        <path d="M1010 420 h24 v24" transform="translate(-58 -6)" />
        <path d="M730 540 h-24 v-24" transform="translate(54 8)" />
        <path d="M1010 540 h24 v-24" transform="translate(-58 8)" />
      </g>
      <text x="745" y="578" fill="#b9d3ec" fontSize="12" letterSpacing="2.4" fontFamily="DM Sans, sans-serif">CORRIDOR SURVEY</text>
    </svg>
  );
}
