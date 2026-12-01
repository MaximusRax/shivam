import { Cpu, Dna, Gamepad2, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../../data/profile'
import type { TraitIcon } from '../../types'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { ProfilePortrait } from '../visuals/ProfilePortrait'

const traitIcons = {
  dna: Dna,
  gamepad: Gamepad2,
  sparkles: Sparkles,
  cpu: Cpu,
} satisfies Record<TraitIcon, typeof Dna>

export function About() {
  return (
    <section id="about" className="section-space relative">
      <div className="container-page">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="The Human Behind The Screen."
          description="Part biologist at heart, part player, always following the next question."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16">
          <Reveal>
            <ProfilePortrait portrait={profile.portrait} name={profile.name} />
          </Reveal>

          <div className="lg:pt-4">
            <Reveal delay={0.08}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
                  {profile.role}
                </span>
                <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
                <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-30" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  Currently exploring
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-7 space-y-5">
                {profile.bio.map((paragraph) => (
                  <p key={paragraph} className="text-[15px] leading-8 text-muted md:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-7 rounded-2xl border border-accent/15 bg-accent/[0.035] px-5 py-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                  Currently exploring
                </p>
                <p className="mt-2 text-sm leading-6 text-text/85">
                  {profile.currentExploration}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {profile.traits.map((trait) => {
                  const Icon = traitIcons[trait.icon]
                  return (
                    <div
                      key={trait.label}
                      className="group flex items-center gap-3 rounded-xl border border-border bg-surface/35 px-4 py-3.5 transition-colors duration-200 hover:border-accent/30 hover:bg-surface/55"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-background/50 text-muted transition-colors group-hover:text-accent">
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <span className="text-sm text-text/85">{trait.label}</span>
                    </div>
                  )
                })}
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  Biology × Gaming
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-accent-2" />
                  Open to conversation
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
