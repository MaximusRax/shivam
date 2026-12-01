import { motion, useReducedMotion } from 'framer-motion'

const STEPS = 132
const TURNS = 3.35
const SPREAD = 78

const points = Array.from({ length: STEPS + 1 }, (_, index) => {
  const progress = index / STEPS
  const phase = progress * Math.PI * 2 * TURNS
  return {
    x1: 250 + Math.cos(phase) * SPREAD,
    x2: 250 - Math.cos(phase) * SPREAD,
    y: 64 + progress * 372,
  }
})

const strandOne = points
  .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x1.toFixed(2)} ${point.y.toFixed(2)}`)
  .join(' ')

const strandTwo = points
  .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x2.toFixed(2)} ${point.y.toFixed(2)}`)
  .join(' ')

const rungs = points.filter((_, index) => index % 10 === 0 && index > 0 && index < STEPS)

const nodes = rungs.filter((_, index) => index % 4 === 0)

export function HelixVisual() {
  const reduceMotion = useReducedMotion()
  const drawAnimation = reduceMotion
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration: 1.55, ease: 'easeInOut' as const },
      }

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <div className="helix-chamber absolute inset-0 overflow-hidden rounded-[2rem] border border-border bg-surface/35 backdrop-blur-sm">
        <div className="absolute inset-4 rounded-[1.4rem] border border-dashed border-border/70" />
        <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-2/40 to-transparent" />

        <div className="absolute left-5 top-5 z-10 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-accent" />
          Specimen / 001
        </div>
        <div className="absolute right-5 top-5 z-10 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          Live
        </div>

        <svg
          viewBox="0 0 500 500"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="helix-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.75" />
              <stop offset="100%" stopColor="var(--accent-2)" />
            </linearGradient>
            <linearGradient id="ring-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
              <stop offset="50%" stopColor="var(--accent-2)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="chamber-glow">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.09" />
              <stop offset="60%" stopColor="var(--accent-2)" stopOpacity="0.03" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="250" cy="250" r="206" fill="url(#chamber-glow)" />
          <circle
            cx="250"
            cy="250"
            r="178"
            fill="none"
            stroke="var(--border)"
            strokeDasharray="2 10"
          />
          <circle
            cx="250"
            cy="250"
            r="158"
            fill="none"
            stroke="var(--border)"
            strokeOpacity="0.7"
          />

          <g className="helix-ring">
            <circle
              cx="250"
              cy="250"
              r="190"
              fill="none"
              stroke="url(#ring-gradient)"
              strokeWidth="1.5"
              strokeDasharray="44 550"
              strokeLinecap="round"
              transform="rotate(-28 250 250)"
            />
            <circle
              cx="250"
              cy="250"
              r="190"
              fill="none"
              stroke="url(#ring-gradient)"
              strokeWidth="1.5"
              strokeDasharray="18 550"
              strokeLinecap="round"
              transform="rotate(128 250 250)"
            />
          </g>

          <g stroke="var(--border-strong)" strokeWidth="1">
            <path d="M250 34v24M250 442v24M34 250h24M442 250h24" />
            <path d="M56 56l14 14M430 430l14 14M444 56l-14 14M70 430l-14 14" strokeOpacity="0.55" />
          </g>

          <path
            d={strandOne}
            fill="none"
            stroke="var(--accent)"
            strokeOpacity="0.08"
            strokeWidth="14"
          />
          <path
            d={strandTwo}
            fill="none"
            stroke="var(--accent-2)"
            strokeOpacity="0.07"
            strokeWidth="14"
          />

          <g>
            {rungs.map((rung, index) => (
              <line
                key={`rung-${index}`}
                x1={rung.x1}
                y1={rung.y}
                x2={rung.x2}
                y2={rung.y}
                stroke="var(--text)"
                strokeOpacity={index % 4 === 0 ? 0.24 : 0.1}
                strokeWidth={index % 4 === 0 ? 1.2 : 0.8}
              />
            ))}
          </g>

          <motion.path
            {...drawAnimation}
            d={strandOne}
            fill="none"
            stroke="url(#helix-gradient)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <motion.path
            {...drawAnimation}
            d={strandTwo}
            fill="none"
            stroke="url(#helix-gradient)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          <g>
            {nodes.map((node, index) => (
              <g key={`node-${index}`}>
                <circle
                  cx={node.x1}
                  cy={node.y}
                  r="4.5"
                  fill="var(--accent)"
                  fillOpacity="0.12"
                />
                <circle cx={node.x1} cy={node.y} r="2" fill="var(--accent)" />
                <circle
                  cx={node.x2}
                  cy={node.y}
                  r="4.5"
                  fill="var(--accent-2)"
                  fillOpacity="0.12"
                />
                <circle cx={node.x2} cy={node.y} r="2" fill="var(--accent-2)" />
              </g>
            ))}
          </g>

          <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="8" letterSpacing="1.5">
            <text x="98" y="124">A</text>
            <text x="388" y="170">T</text>
            <text x="108" y="316">G</text>
            <text x="386" y="362">C</text>
          </g>
        </svg>

        <div className="absolute bottom-5 left-5 z-10 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
          A—T / G—C
        </div>
        <div className="absolute bottom-5 right-5 z-10 flex items-end gap-1" aria-hidden="true">
          {[6, 10, 14, 8].map((height, index) => (
            <span
              key={height}
              className="w-1 rounded-full bg-accent/40"
              style={{ height: `${height}px`, opacity: 0.35 + index * 0.12 }}
            />
          ))}
        </div>

        <div className="animate-float absolute left-[8%] top-[38%] rounded-full border border-accent/20 bg-background/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
          DNA
        </div>
        <div className="animate-float-delayed absolute bottom-[31%] right-[7%] rounded-full border border-accent-2/20 bg-background/70 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-accent-2 backdrop-blur-sm">
          PLAY
        </div>
      </div>

      <div className="absolute -bottom-5 left-1/2 h-10 w-2/3 -translate-x-1/2 rounded-full bg-accent/10 blur-2xl" />
    </div>
  )
}
