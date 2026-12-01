import type { CSSProperties, PointerEvent } from 'react'
import { Dna, Gamepad2 } from 'lucide-react'
import { interests } from '../../data/interests'
import { cn } from '../../lib/cn'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Tag } from '../ui/Tag'
import { InterestArtwork } from '../visuals/InterestArtwork'

const interestIcons = {
  biology: Dna,
  gaming: Gamepad2,
}

export function Interests() {
  return (
    <section id="interests" className="section-space relative">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Interests"
            title="My Dual Universe."
            description="Two different languages for understanding the world: one written in cells, the other in code and play."
          />
          <Reveal delay={0.16} className="hidden shrink-0 lg:block">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Two worlds / one operating system
            </span>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {interests.map((interest, index) => {
            const Icon = interestIcons[interest.id]
            const isBiology = interest.id === 'biology'

            const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
              const bounds = event.currentTarget.getBoundingClientRect()
              event.currentTarget.style.setProperty(
                '--mouse-x',
                `${event.clientX - bounds.left}px`,
              )
              event.currentTarget.style.setProperty(
                '--mouse-y',
                `${event.clientY - bounds.top}px`,
              )
            }

            return (
              <Reveal key={interest.id} delay={index * 0.1}>
                <article
                  onPointerMove={handlePointerMove}
                  style={
                    {
                      '--mouse-x': '50%',
                      '--mouse-y': '50%',
                      '--card-glow': isBiology
                        ? 'var(--accent-glow)'
                        : 'var(--accent-2-glow)',
                    } as CSSProperties
                  }
                  className={cn(
                    'interactive-card group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-surface/30 p-6 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 md:p-8',
                    isBiology ? 'hover:border-accent/35' : 'hover:border-accent-2/35',
                  )}
                >
                  <div className="relative z-10 flex items-start justify-between gap-6">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex h-11 w-11 items-center justify-center rounded-xl border',
                          isBiology
                            ? 'border-accent/25 bg-accent/8 text-accent'
                            : 'border-accent-2/25 bg-accent-2/8 text-accent-2',
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                      </span>
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-muted">
                          {interest.kicker}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.04em] text-text">
                          {interest.title}
                        </h3>
                      </div>
                    </div>
                    <span className="font-mono text-[9px] tracking-[0.18em] text-muted/70">
                      {interest.index}
                    </span>
                  </div>

                  <p className="relative z-10 mt-6 max-w-md text-sm leading-7 text-muted">
                    {interest.description}
                  </p>

                  <ul className="relative z-10 mt-6 grid gap-2.5 sm:grid-cols-2">
                    {interest.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[12px] leading-5 text-text/75"
                      >
                        <span
                          className={cn(
                            'mt-2 h-1 w-1 shrink-0 rounded-full',
                            isBiology ? 'bg-accent' : 'bg-accent-2',
                          )}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="relative z-10 mt-8 flex items-center justify-between">
                    <Tag tone={isBiology ? 'accent' : 'cyan'}>
                      {isBiology ? 'Life science' : 'Digital worlds'}
                    </Tag>
                    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted/60">
                      {isBiology ? 'Sequence / 01' : 'Input / 02'}
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 h-[170px] overflow-hidden rounded-xl border border-border/70 bg-background/25 sm:h-[190px]">
                    <InterestArtwork variant={interest.visual} />
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
