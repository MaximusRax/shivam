import { Crosshair, Gamepad2, Headphones, Monitor, Play } from 'lucide-react'
import { gaming } from '../../data/gaming'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { Tag } from '../ui/Tag'
import { SetupArtwork } from '../visuals/SetupArtwork'

const stats = [
  { label: 'Platform', value: gaming.platform, icon: Monitor },
  { label: 'Favourite genre', value: gaming.genre, icon: Crosshair },
  { label: 'Playstyle', value: gaming.playstyle, icon: Headphones },
]

export function GamingCorner() {
  return (
    <section id="gaming" className="relative border-y border-border bg-surface/15 py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Play"
            title="The Gaming Corner."
            description={gaming.note}
          />
          <Reveal delay={0.16} className="shrink-0">
            <Tag tone="cyan">Player profile / placeholder</Tag>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal>
            <div className="hud-panel relative h-full overflow-hidden rounded-[1.75rem] border border-border bg-background/35 p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
                <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  <Gamepad2 className="h-3.5 w-3.5 text-accent-2" strokeWidth={1.6} />
                  Player profile
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Online
                </span>
              </div>

              <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    Gamer tag
                  </p>
                  <p className="mt-2 font-display text-[clamp(1.9rem,5vw,3rem)] font-semibold tracking-[-0.055em] text-text">
                    {gaming.tag}
                  </p>
                </div>
                <span className="rounded-full border border-accent-2/25 bg-accent-2/8 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-accent-2">
                  {gaming.playstyle}
                </span>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {stats.map((stat) => {
                  const Icon = stat.icon
                  return (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-border bg-surface/35 p-4 transition-colors duration-200 hover:border-accent-2/25"
                    >
                      <Icon className="h-4 w-4 text-muted" strokeWidth={1.5} />
                      <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                        {stat.label}
                      </p>
                      <p className="mt-1.5 text-sm text-text/85">{stat.value}</p>
                    </div>
                  )
                })}
              </div>

              <div className="mt-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    Favourite games
                  </p>
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted/60">
                    Edit in data
                  </span>
                </div>
                <div className="mt-3 divide-y divide-border rounded-xl border border-border bg-surface/25">
                  {gaming.favouriteGames.map((game, index) => (
                    <div
                      key={game}
                      className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-surface/45"
                    >
                      <span className="font-mono text-[9px] tracking-[0.16em] text-muted/60">
                        0{index + 1}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted transition-colors group-hover:border-accent-2/30 group-hover:text-accent-2">
                        <Play className="h-3 w-3 fill-current" strokeWidth={1.5} />
                      </span>
                      <span className="text-sm text-text/80">{game}</span>
                    </div>
                  ))}
                </div>
              </div>

              <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-accent-2/40" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-accent/40" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SetupArtwork setup={gaming.setup} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
