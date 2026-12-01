import { cn } from '../../lib/cn'

interface InterestArtworkProps {
  variant: 'biology' | 'gaming'
  className?: string
}

export function InterestArtwork({ variant, className }: InterestArtworkProps) {
  if (variant === 'biology') {
    return <BiologyArtwork className={className} />
  }
  return <GamingArtwork className={className} />
}

function BiologyArtwork({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 260"
      fill="none"
      aria-hidden="true"
      className={cn('h-full w-full', className)}
    >
      <defs>
        <radialGradient id="bio-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bio-line" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--accent)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--accent-2)" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <rect width="480" height="260" fill="url(#bio-glow)" />
      <g stroke="var(--border)" strokeOpacity="0.75">
        <path d="M0 52h480M0 130h480M0 208h480" strokeDasharray="2 8" />
        <path d="M64 0v260M240 0v260M416 0v260" strokeDasharray="2 8" />
      </g>

      <g className="transition-transform duration-500 group-hover:-translate-y-1">
        <circle cx="240" cy="130" r="88" stroke="var(--accent)" strokeOpacity="0.2" strokeDasharray="3 8" />
        <circle cx="240" cy="130" r="63" stroke="var(--border-strong)" />
        <circle cx="240" cy="130" r="43" fill="var(--accent)" fillOpacity="0.045" stroke="var(--accent)" strokeOpacity="0.2" />

        <g stroke="url(#bio-line)" strokeWidth="1.2">
          <path d="M240 87 178 62M240 87l57-22M240 173l-65 24M240 173l67 20M177 62l-26 51M297 65l32 49M175 197l-23-53M307 193l27-49M151 113l-20 18M329 114l20 18" />
        </g>

        <g fill="var(--accent)">
          <circle cx="240" cy="87" r="4" />
          <circle cx="240" cy="173" r="4" />
          <circle cx="151" cy="113" r="3" />
          <circle cx="329" cy="114" r="3" />
        </g>
        <g fill="var(--accent-2)">
          <circle cx="177" cy="62" r="3" />
          <circle cx="297" cy="65" r="3" />
          <circle cx="175" cy="197" r="3" />
          <circle cx="307" cy="193" r="3" />
        </g>
        <g fill="var(--surface)" stroke="var(--border-strong)">
          <circle cx="152" cy="131" r="7" />
          <circle cx="328" cy="132" r="7" />
          <circle cx="240" cy="130" r="9" />
        </g>

        <path
          d="M222 104c18 10 18 16 0 26s-18 16 0 26M258 104c-18 10-18 16 0 26s18 16 0 26"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M228 111h24M226 120h28M226 129h28M228 138h24" stroke="var(--text)" strokeOpacity="0.25" />
      </g>

      <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="7" letterSpacing="1.4">
        <text x="24" y="32">CELL / GENOME</text>
        <text x="380" y="32">BIO / 01</text>
        <text x="24" y="242">LIFE SYSTEM</text>
      </g>
      <g stroke="var(--accent)" strokeOpacity="0.45">
        <path d="M24 44h20M24 44v20M456 216h-20M456 216v-20" />
      </g>
    </svg>
  )
}

function GamingArtwork({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 260"
      fill="none"
      aria-hidden="true"
      className={cn('h-full w-full', className)}
    >
      <defs>
        <radialGradient id="game-glow" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="game-line" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--accent-2)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <rect width="480" height="260" fill="url(#game-glow)" />
      <g stroke="var(--border)" strokeOpacity="0.75">
        <path d="M0 52h480M0 130h480M0 208h480" strokeDasharray="2 8" />
        <path d="M64 0v260M240 0v260M416 0v260" strokeDasharray="2 8" />
      </g>

      <g className="transition-transform duration-500 group-hover:-translate-y-1">
        <circle cx="240" cy="130" r="88" stroke="var(--accent-2)" strokeOpacity="0.18" strokeDasharray="2 9" />
        <circle cx="240" cy="130" r="62" stroke="var(--border-strong)" />
        <path d="M240 42v34M240 184v34M152 130h34M294 130h34" stroke="var(--accent-2)" strokeOpacity="0.55" strokeLinecap="round" />

        <g transform="translate(160 92)">
          <path
            d="M25 0h110c17 0 28 12 34 28l17 52c4 13-4 25-17 27-10 2-19-3-25-11l-15-20H31L16 96c-6 8-15 13-25 11-13-2-21-14-17-27L-9 28C-3 12 8 0 25 0Z"
            fill="var(--surface)"
            stroke="url(#game-line)"
            strokeWidth="1.5"
          />
          <path d="M39 37v24M27 49h24" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="117" cy="39" r="4" fill="var(--accent-2)" />
          <circle cx="130" cy="51" r="4" fill="var(--accent)" />
          <circle cx="104" cy="51" r="4" fill="var(--text)" fillOpacity="0.3" />
          <circle cx="117" cy="63" r="4" fill="var(--accent-2)" />
          <path d="M46 74h70" stroke="var(--border-strong)" strokeDasharray="2 5" />
        </g>

        <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="7" letterSpacing="1.2">
          <text x="177" y="77">PLAYER 01</text>
          <text x="294" y="77">ONLINE</text>
        </g>
        <g stroke="var(--accent)" strokeOpacity="0.5">
          <path d="M345 73v18M336 82h18" />
        </g>
      </g>

      <g fill="var(--muted)" fontFamily="var(--font-mono)" fontSize="7" letterSpacing="1.4">
        <text x="24" y="32">INPUT / PLAY</text>
        <text x="390" y="32">GAME / 02</text>
        <text x="24" y="242">DIGITAL WORLD</text>
      </g>
      <g stroke="var(--accent-2)" strokeOpacity="0.45">
        <path d="M24 44h20M24 44v20M456 216h-20M456 216v-20" />
      </g>
    </svg>
  )
}
