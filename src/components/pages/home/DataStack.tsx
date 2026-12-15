const grid = Array.from({ length: 9 }, (_, i) => i + 1)

export function DataStack() {
  return (
    <svg
      viewBox="-230 -185 460 370"
      aria-hidden="true"
      className="hidden w-full overflow-visible lg:block"
    >
      <defs>
        <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".38" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".45" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="field">
          <ellipse rx="275" ry="216" fill="url(#fade)" />
        </mask>
        <linearGradient id="cobalt" x2="1" y2="1">
          <stop stopColor="#92caff" />
          <stop offset="1" stopColor="#2456ef" />
        </linearGradient>
      </defs>
      <rect x="-280" y="-220" width="560" height="440" fill="url(#dots)" mask="url(#field)" />
      <g stroke="currentColor" className="text-primary" strokeWidth="1.2">
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            {[-1, 1].map((y) => (
              <g key={y} transform={`scale(1 ${y})`}>
                <path
                  d="M75 30l82 41v31l44 22 M105 20l85 42 M60 85l76 38"
                  fill="none"
                  opacity=".6"
                />
                <path d="M60 62l117 58 M94 0l122 61" strokeDasharray="3 5" />
                <circle cx="201" cy="124" r="4" fill="currentColor" />
                <circle cx="190" cy="62" r="4" fill="var(--background)" />
                <circle cx="136" cy="123" r="3" fill="currentColor" />
              </g>
            ))}
            <path d="M112 -56V85 M0 0V150" strokeDasharray="4 4" opacity=".65" />
          </g>
        ))}
      </g>
      {[
        ['#dbeaff', '#afcbff', '#739dfc'],
        ['url(#cobalt)', '#295af6', '#153bc2'],
        ['#f0f7ff', '#c6ddff', '#92b9ff'],
      ].map(([top, left, right], i) => (
        <g
          key={i}
          transform={`translate(0 ${78 - i * 68})`}
          stroke="#2458d8"
          strokeLinejoin="round"
        >
          <path d="M-112 0L0 56V74L-112 18Z" fill={left} />
          <path d="M112 0L0 56V74L112 18Z" fill={right} />
          <path d="M-112 0L0 -56L112 0L0 56Z" fill={top} />
          <g
            transform="matrix(11.2 5.6 -11.2 5.6 0 -56)"
            stroke={i === 1 ? 'white' : '#2458d8'}
            strokeWidth=".06"
            opacity=".42"
          >
            {grid.map((n) => (
              <path key={n} d={`M0 ${n}H10 M${n} 0V10`} />
            ))}
          </g>
          {[0, 1, 2].map((n) => (
            <circle
              key={n}
              cx={-99 + n * 9}
              cy={15 + n * 4.5}
              r="2"
              fill={i === 1 ? 'white' : '#2458d8'}
              stroke="none"
            />
          ))}
          <path d="M66 32l34 -17" stroke={i === 1 ? 'white' : '#2458d8'} strokeWidth="3" />
        </g>
      ))}
      {[26, 42, 58, 74].map((h, i) => (
        <g
          transform={`translate(${i * 28 - 42} ${-35 - i * 14})`}
          key={i}
          stroke="#194bd8"
          strokeLinejoin="round"
        >
          <path d={`M-20 0L0 10v-${h}l-20 -10Z`} fill="url(#cobalt)" />
          <path d={`M20 0L0 10v-${h}l20 -10Z`} fill="#214ee1" />
          <path d={`M-20 -${h}l20 -10 20 10 -20 10Z`} fill="#a3caff" />
        </g>
      ))}
    </svg>
  )
}
