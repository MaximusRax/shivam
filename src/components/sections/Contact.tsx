import { ArrowUpRight, Mail, MapPin, MessageSquare } from 'lucide-react'
import { profile } from '../../data/profile'
import { activeSocials, instagram } from '../../data/socials'
import { InstagramIcon } from '../ui/BrandIcons'
import { ContactForm } from '../forms/ContactForm'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialLinks } from '../ui/SocialLinks'
import { Tag } from '../ui/Tag'

export function Contact() {
  return (
    <section id="contact" className="section-space relative">
      <div className="container-page">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's Connect."
          description="Whether it's science, gaming, technology, or just an interesting conversation — I'm always open to connecting."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.12fr_0.88fr]">
          <Reveal className="min-w-0">
            <div className="rounded-[1.75rem] border border-border bg-surface/30 p-6 md:p-8">
              <div className="mb-7 flex items-center justify-between gap-4 border-b border-border pb-5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    Send a message
                  </p>
                  <p className="mt-1.5 text-sm text-text/80">
                    A few details and a thought are enough to start.
                  </p>
                </div>
                <MessageSquare className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} />
              </div>
              <ContactForm />
            </div>
          </Reveal>

          <div className="flex min-w-0 flex-col gap-5">
            <Reveal delay={0.08}>
              <div className="rounded-[1.75rem] border border-border bg-surface/30 p-6 md:p-8">
                <Tag tone="accent">Open channel</Tag>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.04em] text-text">
                  Direct lines.
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Prefer a simpler route? Reach out directly or find me on Instagram.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group flex items-center gap-3 rounded-xl border border-border bg-background/35 p-4 transition-colors hover:border-accent/30 hover:bg-background/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface/50 text-muted transition-colors group-hover:text-accent">
                      <Mail className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                        Email
                      </span>
                      <span className="mt-1 block truncate text-sm text-text/85">
                        {profile.email}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} />
                  </a>

                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3 rounded-xl border border-border bg-background/35 p-4 transition-colors hover:border-accent-2/30 hover:bg-background/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface/50 text-muted transition-colors group-hover:text-accent-2">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                        Instagram
                      </span>
                      <span className="mt-1 block truncate text-sm text-text/85">
                        @{instagram.handle}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} />
                  </a>

                  <div className="flex items-center gap-3 rounded-xl border border-border bg-background/35 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface/50 text-muted">
                      <MapPin className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                        Based in
                      </span>
                      <span className="mt-1 block text-sm text-text/85">{profile.location}</span>
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                    Find me elsewhere
                  </p>
                  <SocialLinks items={activeSocials} className="mt-3" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-[1.75rem] border border-accent/15 bg-accent/[0.035] p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                  Good conversation starts with
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Science', 'Games', 'Technology', 'Curiosity'].map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-border bg-background/30 px-3 py-1.5 text-xs text-text/75"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
