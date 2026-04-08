export function TechBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />

      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Grid pattern */}
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.3"
              opacity="0.15"
            />
          </pattern>

          {/* Glow filter for nodes */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Animated dash for circuit lines */}
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" className="[stop-color:oklch(0.55_0.17_155)]" stopOpacity="0" />
            <stop offset="50%" className="[stop-color:oklch(0.55_0.17_155)]" stopOpacity="0.6" />
            <stop offset="100%" className="[stop-color:oklch(0.55_0.17_155)]" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGradV" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" className="[stop-color:oklch(0.55_0.17_155)]" stopOpacity="0" />
            <stop offset="50%" className="[stop-color:oklch(0.55_0.17_155)]" stopOpacity="0.6" />
            <stop offset="100%" className="[stop-color:oklch(0.55_0.17_155)]" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Base grid */}
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Circuit lines - horizontal */}
        {[
          { x1: '5%', y1: '20%', x2: '35%', y2: '20%' },
          { x1: '60%', y1: '15%', x2: '95%', y2: '15%' },
          { x1: '10%', y1: '45%', x2: '45%', y2: '45%' },
          { x1: '55%', y1: '50%', x2: '90%', y2: '50%' },
          { x1: '15%', y1: '75%', x2: '50%', y2: '75%' },
          { x1: '65%', y1: '80%', x2: '92%', y2: '80%' },
        ].map((line, i) => (
          <line
            key={`h-${i}`}
            {...line}
            stroke="url(#lineGrad)"
            strokeWidth="1"
            opacity="0.4"
          >
            <animate
              attributeName="opacity"
              values="0.1;0.5;0.1"
              dur={`${3 + i * 0.7}s`}
              repeatCount="indefinite"
            />
          </line>
        ))}

        {/* Circuit lines - vertical */}
        {[
          { x1: '20%', y1: '5%', x2: '20%', y2: '40%' },
          { x1: '50%', y1: '10%', x2: '50%', y2: '55%' },
          { x1: '80%', y1: '8%', x2: '80%', y2: '45%' },
          { x1: '35%', y1: '50%', x2: '35%', y2: '90%' },
          { x1: '70%', y1: '55%', x2: '70%', y2: '95%' },
        ].map((line, i) => (
          <line
            key={`v-${i}`}
            {...line}
            stroke="url(#lineGradV)"
            strokeWidth="1"
            opacity="0.4"
          >
            <animate
              attributeName="opacity"
              values="0.1;0.4;0.1"
              dur={`${4 + i * 0.5}s`}
              repeatCount="indefinite"
            />
          </line>
        ))}

        {/* Circuit path connectors (L-shaped) */}
        {[
          'M 35% 20% L 45% 20% L 45% 45%',
          'M 90% 50% L 90% 30% L 80% 30%',
          'M 50% 55% L 50% 75% L 55% 75%',
          'M 20% 40% L 20% 60% L 35% 60%',
        ].map((d, i) => (
          <path
            key={`c-${i}`}
            d={d}
            fill="none"
            className="stroke-primary"
            strokeWidth="1"
            opacity="0.2"
          >
            <animate
              attributeName="opacity"
              values="0.05;0.25;0.05"
              dur={`${5 + i}s`}
              repeatCount="indefinite"
            />
          </path>
        ))}

        {/* Network nodes - large */}
        {[
          { cx: '20%', cy: '20%' },
          { cx: '50%', cy: '15%' },
          { cx: '80%', cy: '15%' },
          { cx: '35%', cy: '45%' },
          { cx: '70%', cy: '50%' },
          { cx: '20%', cy: '75%' },
          { cx: '50%', cy: '75%' },
          { cx: '85%', cy: '80%' },
        ].map((node, i) => (
          <g key={`n-${i}`} filter="url(#glow)">
            {/* Outer ring */}
            <circle
              {...node}
              r="6"
              fill="none"
              className="stroke-primary"
              strokeWidth="1"
              opacity="0.3"
            >
              <animate
                attributeName="r"
                values="4;7;4"
                dur={`${2 + i * 0.4}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.1;0.4;0.1"
                dur={`${2 + i * 0.4}s`}
                repeatCount="indefinite"
              />
            </circle>
            {/* Inner dot */}
            <circle
              {...node}
              r="2.5"
              className="fill-primary"
              opacity="0.5"
            >
              <animate
                attributeName="opacity"
                values="0.2;0.7;0.2"
                dur={`${2 + i * 0.4}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}

        {/* Small dots at intersections */}
        {[
          { cx: '45%', cy: '20%' },
          { cx: '90%', cy: '30%' },
          { cx: '35%', cy: '60%' },
          { cx: '55%', cy: '75%' },
          { cx: '10%', cy: '45%' },
          { cx: '45%', cy: '45%' },
          { cx: '90%', cy: '50%' },
          { cx: '65%', cy: '80%' },
          { cx: '15%', cy: '75%' },
          { cx: '50%', cy: '55%' },
        ].map((dot, i) => (
          <circle
            key={`d-${i}`}
            {...dot}
            r="1.5"
            className="fill-primary"
            opacity="0.3"
          >
            <animate
              attributeName="opacity"
              values="0.1;0.5;0.1"
              dur={`${3 + i * 0.3}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
    </div>
  );
}
