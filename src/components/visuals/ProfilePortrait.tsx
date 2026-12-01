import { useState } from 'react'
import { Dna } from 'lucide-react'
import type { PortraitConfig } from '../../types'

interface ProfilePortraitProps {
  portrait: PortraitConfig
  name: string
}

export function ProfilePortrait({ portrait, name }: ProfilePortraitProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(portrait.src) && !imageFailed

  return (
    <figure className="group relative">
      <div className="portrait-frame relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-surface/50">
        {showImage ? (
          <img
            src={portrait.src ?? undefined}
            alt={portrait.alt}
            width={800}
            height={1000}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            style={{ objectPosition: portrait.position }}
          />
        ) : (
          <div className="portrait-placeholder absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-6 text-center">
            <div className="absolute inset-6 rounded-[1.4rem] border border-dashed border-border/80" />
            <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-accent/25 bg-background/50 text-accent shadow-[0_0_40px_-12px_var(--accent-glow)]">
              <Dna className="h-7 w-7" strokeWidth={1.4} />
            </div>
            <span className="font-display text-6xl font-semibold tracking-[-0.08em] text-text/90">
              {portrait.initials}
            </span>
            <span className="mt-4 font-mono text-[9px] uppercase tracking-[0.26em] text-muted">
              Portrait placeholder
            </span>
            <span className="mt-2 max-w-[15rem] text-xs leading-5 text-muted/80">
              Add your photo to <span className="font-mono text-[10px]">/public/images</span> and update the portrait source.
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-background/10" />
        <div className="portrait-scanline pointer-events-none absolute inset-0" />

        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-border bg-background/55 px-2.5 py-1 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
            Subject / 001
          </span>
        </div>

        <div className="absolute right-5 top-5 font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
          Portrait
        </div>

        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
              Identity
            </span>
            <p className="mt-1 font-display text-sm font-medium text-text">{name}</p>
          </div>
          <div className="flex gap-1" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent-2/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-text/20" />
          </div>
        </div>

        <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-accent/40" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-accent-2/40" aria-hidden="true" />
      </div>
      <figcaption className="sr-only">Portrait of {name}</figcaption>
    </figure>
  )
}
