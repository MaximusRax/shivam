import { ArrowDown, ArrowDownRight, Send } from 'lucide-react'
import { profile } from '../../data/profile'
import { ButtonLink } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { Tag } from '../ui/Tag'
import { HelixVisual } from '../visuals/HelixVisual'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32"
    >
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
        <div className="relative z-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <Tag tone="accent">Biology × Gaming</Tag>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
                Portfolio / 2026
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1
              id="hero-title"
              className="mt-7 max-w-[12ch] font-display text-[clamp(3rem,8.2vw,6.6rem)] font-semibold leading-[0.93] tracking-[-0.065em] text-text"
            >
              Between{' '}
              <span className="text-gradient block">Biology &</span>
              <span className="block">Beyond.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl font-display text-lg font-medium tracking-[-0.02em] text-text/90 md:text-xl">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted md:text-base">
              {profile.heroSupport}
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted/80">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={0.34}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#interests" size="lg">
                Explore My World
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.8} />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" size="lg">
                Connect With Me
                <Send className="h-4 w-4" strokeWidth={1.7} />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Currently exploring
              </div>
              <span className="hidden h-px w-10 bg-border-strong sm:block" aria-hidden="true" />
              <span className="max-w-[18rem] font-mono text-[9px] uppercase leading-5 tracking-[0.16em] text-muted/70">
                {profile.currentExploration}
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="relative">
          <HelixVisual />
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[8px] uppercase tracking-[0.24em] text-muted/70 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:flex"
      >
        Scroll to explore
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" strokeWidth={1.5} />
      </a>
    </section>
  )
}
