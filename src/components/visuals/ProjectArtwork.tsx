import type { ProjectVisual } from '../../types'
import { cn } from '../../lib/cn'

interface ProjectArtworkProps {
  variant: ProjectVisual
  className?: string
}

export function ProjectArtwork({ variant, className }: ProjectArtworkProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative h-full w-full overflow-hidden bg-surface/45',
        className,
      )}
    >
      <div className="absolute inset-0 opacity-70 transition-transform duration-700 ease-out group-hover:scale-[1.035]">
        {variant === 'molecule' ? <MoleculeVisual /> : null}
        {variant === 'hud' ? <HudVisual /> : null}
        {variant === 'wave' ? <WaveVisual /> : null}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent" />
    </div>
  )
}

function MoleculeVisual() {
  return (
    <svg viewBox="0 0 600 400" fill="none" className="h-full w-full">
      <defs>
        <radialGradient id="project-bio-glow" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="project-bio-line" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--accent)" stopOpacity="0.65" />
          <stop offset="1" stopColor="var(--accent-2)" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#project-bio-glow)" />
      <g stroke="var(--border)" strokeOpacity="0.65">
        <path d="M0 80h600M0 200h600M0 320h600" strokeDasharray="2 10" />
        <path d="M100 0v400M300 0v400M500 0v400" strokeDasharray="2 10" />
      </g>
      <g className="transition-transform duration-700 group-hover:scale-[1.025]">
        <circle cx="300" cy="200" r="128" stroke="var(--accent)" strokeOpacity="0.16" strokeDasharray="2 9" />
        <circle cx="300" cy="200" r="94" stroke="var(--border-strong)" />
        <circle cx="300" cy="200" r="62" fill="var(--accent)" fillOpacity="0.04" stroke="var(--accent)" strokeOpacity="0.25" />
        <g stroke="url(#project-bio-line)" strokeWidth="1.2">
          <path d="M300 138 213 96M300 138l80-45M300 262l-78 48M300 262l88 41M213 96l-31 61M380 93l42 59M222 310l-34-74M388 303l38-71M182 157l-28 24M422 152l31 24" />
        </g>
        <g fill="var(--accent)">
          <circle cx="300" cy="138" r="4.5" />
          <circle cx="300" cy="262" r="4.5" />
          <circle cx="182" cy="157" r="3.5" />
          <circle cx="422" cy="152" r="3.5" />
        </g>
        <g fill="var(--accent-2)">
          <circle cx="213" cy="96" r="3.5" />
          <circle cx="380" cy="93" r="3.5" />
          <circle cx="222" cy="310" r="3.5" />
          <circle cx="388" cy="303" r="3.5" />
        </g>
        <g fill="var(--surface)" stroke="var(--border-strong)">
          <circle cx="182" cy="181" r="8" />
          <circle cx="422" cy="176" r="8" />
          <circle cx="300" cy="200" r="10" />
        </g>
        <path
          d="M276 165c22 13 22 20 0 35s-22 20 0 35M324 165c-22 13-22 20 0 35s22 20 0 35"
          stroke="var(--accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path d="M283 174h34M280 185h40M280 196h40M283 207h34" stroke="var(--text)" strokeOpacity="0.24" />
      </g>
    </svg>
  )
}

function HudVisual() {
  return (
    <svg viewBox="0 0 600 400" fill="none" className="h-full w-full">
      <defs>
        <radialGradient id="project-hud-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="project-hud-line" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--accent-2)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#project-hud-glow)" />
      <g stroke="var(--border)" strokeOpacity="0.65">
        <path d="M0 80h600M0 200h600M0 320h600" strokeDasharray="2 10" />
        <path d="M100 0v400M300 0v400M500 0v400" strokeDasharray="2 10" />
      </g>
      <g className="transition-transform duration-700 group-hover:scale-[1.025]">
        <circle cx="300" cy="200" r="128" stroke="var(--accent-2)" strokeOpacity="0.18" strokeDasharray="2 9" />
        <circle cx="300" cy="200" r="96" stroke="var(--border-strong)" />
        <path d="M300 70v46M300 284v46M170 200h46M384 200h46" stroke="var(--accent-2)" strokeOpacity="0.55" strokeLinecap="round" />
        <path d="M220 264 380 136" stroke="var(--accent-2)" strokeOpacity="0.16" />
        <path d="M380 264 220 136" stroke="var(--accent)" strokeOpacity="0.12" />
        <g fill="var(--surface)" stroke="url(#project-hud-line)" strokeWidth="1.5">
          <path d="M252 172h96c16 0 26 12 31 27l13 43c3 11-4 21-15 23-9 1-17-3-22-10l-12-17h-66l-13 17c-5 7-13 11-22 10-11-2-18-12-15-23l13-43c5-15 15-27 31-27Z" />
        </g>
        <path d="M268 197v20M258 207h20" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="342" cy="198" r="3.5" fill="var(--accent-2)" />
        <circle cx="354" cy="210" r="3.5" fill="var(--accent)" />
        <circle cx="330" cy="210" r="3.5" fill="var(--text)" fillOpacity="0.3" />
        <circle cx="342" cy="222" r="3.5" fill="var(--accent-2)" />
        <path d="M276 230h54" stroke="var(--border-strong)" strokeDasharray="2 5" />
      </g>
      <g stroke="var(--accent-2)" strokeOpacity="0.5">
        <path d="M32 54h24M32 54v24M568 346h-24M568 346v-24" />
      </g>
    </svg>
  )
}

function WaveVisual() {
  return (
    <svg viewBox="0 0 600 400" fill="none" className="h-full w-full">
      <defs>
        <radialGradient id="project-wave-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.1" />
          <stop offset="55%" stopColor="var(--accent-2)" stopOpacity="0.08" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="project-wave-line" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="var(--accent)" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="var(--accent-2)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#project-wave-glow)" />
      <g stroke="var(--border)" strokeOpacity="0.55">
        <path d="M0 80h600M0 200h600M0 320h600" strokeDasharray="2 10" />
        <path d="M100 0v400M300 0v400M500 0v400" strokeDasharray="2 10" />
      </g>
      <g className="transition-transform duration-700 group-hover:scale-[1.03]">
        <circle cx="300" cy="200" r="118" stroke="var(--border-strong)" />
        <circle cx="300" cy="200" r="84" stroke="var(--accent)" strokeOpacity="0.16" strokeDasharray="2 8" />
        <path d="M64 254c58-86 104-86 162 0s104 86 162 0 104-86 148 0" stroke="url(#project-wave-line)" strokeWidth="1.6" />
        <path d="M64 286c58-70 104-70 162 0s104 70 162 0 104-70 148 0" stroke="url(#project-wave-line)" strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M64 222c58-102 104-102 162 0s104 102 162 0 104-102 148 0" stroke="url(#project-wave-line)" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M64 318c58-54 104-54 162 0s104 54 162 0 104-54 148 0" stroke="url(#project-wave-line)" strokeOpacity="0.22" strokeWidth="1" />
        <g fill="var(--surface)" stroke="var(--accent)" strokeOpacity="0.55">
          <circle cx="226" cy="254" r="4" />
          <circle cx="388" cy="254" r="4" />
          <circle cx="300" cy="200" r="6" />
        </g>
        <path d="M300 160v80M260 200h80" stroke="var(--text)" strokeOpacity="0.18" />
      </g>
      <g stroke="var(--accent)" strokeOpacity="0.45">
        <path d="M32 54h24M32 54v24M568 346h-24M568 346v-24" />
      </g>
    </svg>
  )
}
