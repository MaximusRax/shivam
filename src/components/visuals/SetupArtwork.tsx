import { useState } from 'react'
import type { GamingProfile } from '../../types'

export function SetupArtwork({ setup }: { setup: GamingProfile['setup'] }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(setup.src) && !imageFailed

  return (
    <div className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-border bg-surface/40">
      {showImage ? (
        <img
          src={setup.src ?? undefined}
          alt={setup.alt}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
      ) : (
        <SetupPlaceholder />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-background/10" />

      <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-border bg-background/55 px-2.5 py-1 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
          Setup / Placeholder
        </span>
      </div>
      <div className="absolute right-5 top-5 font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
        Station 01
      </div>

      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
            Play space
          </span>
          <p className="mt-1 font-display text-sm font-medium text-text">
            Where the digital world begins
          </p>
        </div>
        <div className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-2/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-text/20" />
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-accent/40" aria-hidden="true" />
    </div>
  )
}

function SetupPlaceholder() {
  return (
    <svg viewBox="0 0 800 600" fill="none" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="setup-room-glow" cx="50%" cy="36%" r="55%">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.18" />
          <stop offset="55%" stopColor="var(--accent)" stopOpacity="0.05" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="setup-screen" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--accent-2)" stopOpacity="0.2" />
          <stop offset="0.55" stopColor="var(--accent)" stopOpacity="0.1" />
          <stop offset="1" stopColor="var(--background)" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="setup-desk" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="var(--surface)" />
          <stop offset="0.5" stopColor="var(--surface-raised)" />
          <stop offset="1" stopColor="var(--surface)" />
        </linearGradient>
      </defs>

      <rect width="800" height="600" fill="url(#setup-room-glow)" />
      <g stroke="var(--border)" strokeOpacity="0.45">
        <path d="M0 120h800M0 300h800M0 480h800" strokeDasharray="2 12" />
        <path d="M120 0v600M400 0v600M680 0v600" strokeDasharray="2 12" />
      </g>

      <g className="transition-transform duration-700 group-hover:-translate-y-1">
        <path d="M96 438h608" stroke="var(--border-strong)" strokeWidth="2" />
        <path d="M130 438v96M670 438v96" stroke="var(--border)" strokeWidth="2" />
        <path d="M130 534h-26M670 534h26" stroke="var(--border)" strokeWidth="2" />

        <rect x="252" y="132" width="296" height="190" rx="10" fill="var(--surface)" stroke="var(--border-strong)" />
        <rect x="264" y="144" width="272" height="164" rx="5" fill="url(#setup-screen)" stroke="var(--accent-2)" strokeOpacity="0.2" />
        <path d="M400 322v38M342 360h116" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />

        <g opacity="0.9">
          <circle cx="400" cy="226" r="54" stroke="var(--accent-2)" strokeOpacity="0.25" strokeDasharray="2 7" />
          <circle cx="400" cy="226" r="35" stroke="var(--accent)" strokeOpacity="0.18" />
          <path d="M400 184v84M358 226h84" stroke="var(--accent-2)" strokeOpacity="0.3" strokeLinecap="round" />
          <path
            d="M380 208c14 8 14 13 0 22s-14 13 0 22M420 208c-14 8-14 13 0 22s14 13 0 22"
            stroke="var(--accent)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>

        <rect x="292" y="404" width="216" height="34" rx="8" fill="var(--surface-raised)" stroke="var(--border-strong)" />
        <g stroke="var(--border-strong)" strokeOpacity="0.8">
          <path d="M306 412h188M306 420h188M306 428h188" strokeDasharray="3 5" />
        </g>
        <rect x="532" y="404" width="44" height="34" rx="12" fill="var(--surface-raised)" stroke="var(--border-strong)" />
        <path d="M554 410v22" stroke="var(--border-strong)" />

        <path d="M196 438v-58M182 380h28" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />
        <path d="M190 380c0-28 26-28 26 0" stroke="var(--accent-2)" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />

        <path d="M590 438v-84M580 354h20" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />
        <rect x="574" y="306" width="32" height="48" rx="8" fill="var(--surface-raised)" stroke="var(--accent-2)" strokeOpacity="0.35" />
      </g>

      <g stroke="var(--accent-2)" strokeOpacity="0.4">
        <path d="M28 54h24M28 54v24M772 562h-24M772 562v-24" />
      </g>
    </svg>
  )
}
