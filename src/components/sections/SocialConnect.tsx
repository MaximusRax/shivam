import { ArrowUpRight } from 'lucide-react'
import { instagram, socials } from '../../data/socials'
import { InstagramIcon } from '../ui/BrandIcons'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialLinks } from '../ui/SocialLinks'
import { Tag } from '../ui/Tag'

export function SocialConnect() {
  const secondarySocials = socials.filter(
    (social) => social.id !== 'instagram' && social.url.trim().length > 0,
  )

  return (
    <section id="social" className="section-space relative">
      <div className="container-page">
        <SectionHeading
          index="05"
          eyebrow="Social"
          title="Find Me Beyond This Website."
          description="The experiments continue in the feed. Follow along for science, games, and the occasional detour."
        />

        <Reveal delay={0.12}>
          <div className="relative mt-14 overflow-hidden rounded-[2rem] border border-border bg-surface/30 p-6 md:p-10 lg:p-12">
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent-2/10 blur-[90px]" aria-hidden="true" />
            <div className="absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-accent/10 blur-[90px]" aria-hidden="true" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-2/50 to-transparent" aria-hidden="true" />

            <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent-2/25 bg-accent-2/8 text-accent-2 shadow-[0_0_40px_-14px_var(--accent-2-glow)]">
                  <InstagramIcon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                      Instagram
                    </p>
                    <Tag tone="cyan">Profile placeholder</Tag>
                  </div>
                  <p className="mt-2 break-words font-display text-[clamp(1.45rem,5.5vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-text">
                    @{instagram.handle}
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                    Follow the latest experiments, game moments, and everyday curiosity.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-4 sm:flex-row sm:items-center md:flex-col md:items-end">
                <ButtonLink
                  href={instagram.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  size="lg"
                >
                  Follow Me
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                </ButtonLink>
                {secondarySocials.length > 0 ? (
                  <SocialLinks items={secondarySocials} variant="pills" />
                ) : (
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted/60">
                    More links coming soon
                  </span>
                )}
              </div>
            </div>

            <div className="relative z-10 mt-8 grid gap-3 border-t border-border pt-6 sm:grid-cols-3">
              {[
                ['01', 'Science', 'Notes from the living world'],
                ['02', 'Games', 'Worlds worth getting lost in'],
                ['03', 'Curiosity', 'The thread connecting both'],
              ].map(([index, title, text]) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-muted/60">
                    {index}
                  </span>
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent-2">
                      {title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
