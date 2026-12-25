import { useState } from 'react';

type EyeMode = 'ambient' | 'listening' | 'deep-focus';

const MODE_LABELS: Record<EyeMode, { label: string; caption: string; speedScale: number }> = {
  ambient: {
    label: 'Ambient',
    caption: 'Spatial standby · Ready for Ctrl+Alt+V',
    speedScale: 1,
  },
  listening: {
    label: 'Voice Live',
    caption: '60 ms jitter-fenced stream · EN / HI / Hinglish',
    speedScale: 0.45,
  },
  'deep-focus': {
    label: 'Deep Focus',
    caption: 'Dual-layer reasoning · Personal Intelligence Suite',
    speedScale: 0.28,
  },
};

export function SharinganEye() {
  const [mode, setMode] = useState<EyeMode>('ambient');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x: nx, y: ny });
  }

  function handlePointerLeave() {
    setTilt({ x: 0, y: 0 });
  }

  const outerDuration = `${26 * MODE_LABELS[mode].speedScale}s`;
  const innerDuration = `${16 * MODE_LABELS[mode].speedScale}s`;

  return (
    <div className="eye-stage">
      <div className="eye-backdrop-glow" aria-hidden="true" />
      <div
        className="eye-interactive-wrap"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        }}
      >
        <svg
          viewBox="0 0 400 400"
          width="100%"
          height="100%"
          role="img"
          aria-label="ITACHI AI animated Sharingan-inspired mechanical iris"
        >
          <defs>
            <radialGradient id="irisGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1b070d" />
              <stop offset="46%" stopColor="#3b0714" />
              <stop offset="76%" stopColor="#be123c" />
              <stop offset="94%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#4c0519" />
            </radialGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fb7185" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#e11d48" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
            </radialGradient>
            <filter id="crimsonSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer mechanical calibration ring */}
          <g className="eye-ring-spin-slow" style={{ animationDuration: outerDuration }}>
            <circle
              cx="200"
              cy="200"
              r="182"
              fill="none"
              stroke="rgba(225, 29, 72, 0.28)"
              strokeWidth="1.5"
              strokeDasharray="10 8 2 8"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="200"
                y1="12"
                x2="200"
                y2="24"
                stroke="#fb7185"
                strokeWidth="2"
                strokeOpacity="0.65"
                transform={`rotate(${deg} 200 200)`}
              />
            ))}
          </g>

          {/* Dark obsidian housing */}
          <circle cx="200" cy="200" r="158" fill="#07080c" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />

          {/* Crimson Iris Field */}
          <circle
            cx="200"
            cy="200"
            r="134"
            fill="url(#irisGradient)"
            stroke="#e11d48"
            strokeWidth="2.5"
            filter="url(#crimsonSoftGlow)"
          />

          {/* Mechanical Aperture Blades (subtle 9-leaf homage) */}
          <g opacity={mode === 'deep-focus' ? 0.52 : 0.26} stroke="#07080c" strokeWidth="1.6">
            {Array.from({ length: 9 }).map((_, idx) => (
              <path
                key={idx}
                d="M200 66 L248 164 L200 176 Z"
                fill="rgba(7, 8, 12, 0.34)"
                transform={`rotate(${idx * 40} 200 200)`}
              />
            ))}
          </g>

          {/* Rotating Tomoe Ring */}
          <g className="eye-ring-spin-reverse" style={{ animationDuration: innerDuration }}>
            <circle
              cx="200"
              cy="200"
              r="86"
              fill="none"
              stroke="rgba(10, 10, 14, 0.85)"
              strokeWidth="2.5"
            />
            {[0, 120, 240].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 200 200)`}>
                <circle cx="200" cy="114" r="13.5" fill="#07080c" />
                <path
                  d="M200 100.5 C215 100.5, 224 114, 214 127 C216 117, 210 112, 200 112 Z"
                  fill="#07080c"
                />
                <circle cx="200" cy="114" r="4" fill="#fb7185" opacity={mode === 'ambient' ? 0.45 : 0.9} />
              </g>
            ))}
          </g>

          {/* Deep-focus secondary geometric ring */}
          {mode === 'deep-focus' && (
            <g className="eye-ring-spin-slow" style={{ animationDuration: '9s' }}>
              <polygon
                points="200,136 255,232 145,232"
                fill="none"
                stroke="rgba(251, 113, 133, 0.55)"
                strokeWidth="1.5"
              />
              <polygon
                points="200,264 255,168 145,168"
                fill="none"
                stroke="rgba(251, 113, 133, 0.55)"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Central Pupil & Glow */}
          <circle cx="200" cy="200" r="44" fill="url(#coreGlow)" />
          <circle cx="200" cy="200" r="28" fill="#050608" stroke="#fb7185" strokeWidth="1.5" strokeOpacity="0.65" />
          <circle
            cx="200"
            cy="200"
            r={mode === 'listening' ? 11 : 7}
            fill="#f43f5e"
            style={{ transition: 'r 220ms ease' }}
          />
          <circle cx="190" cy="190" r="3" fill="#ffffff" opacity="0.55" />
        </svg>
      </div>

      <div className="eye-state-pills" role="group" aria-label="Eye state preview">
        {(Object.keys(MODE_LABELS) as EyeMode[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`eye-state-btn ${mode === key ? 'active' : ''}`}
            onClick={() => setMode(key)}
          >
            {MODE_LABELS[key].label}
          </button>
        ))}
      </div>
      <div
        className="mono"
        style={{
          marginTop: 10,
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          textAlign: 'center',
        }}
      >
        {MODE_LABELS[mode].caption}
      </div>
    </div>
  );
}
