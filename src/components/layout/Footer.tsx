import { ArrowUp } from 'lucide-react'
import { navItems } from '../../data/nav'
import { profile } from '../../data/profile'
import { activeSocials, instagram } from '../../data/socials'
import { Button } from '../ui/Button'
import { SocialLinks } from '../ui/SocialLinks'
import { Logo } from '../visuals/Logo'

const footerLinks = [
  ...navItems.filter((item) => item.id !== 'contact'),
  { id: 'social', label: 'Social' },
  ...navItems.filter((item) => item.id === 'contact'),
]
const currentYear = new Date().getFullYear()

export function Footer() {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="border-t border-border bg-surface/20">
      <div className="container-page py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:gap-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              {profile.tagline}
            </p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/70">
              Powered by Curiosity. Driven by Discovery.
            </p>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
              Explore
            </p>
            <div className="mt-4 flex flex-col items-start gap-2.5">
              {footerLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-sm text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
              Elsewhere
            </p>
            <a
              href={instagram.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex text-sm text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Instagram / {instagram.handle}
            </a>
            <SocialLinks items={activeSocials} className="mt-4" />
            <div className="mt-5">
              <Button variant="secondary" size="md" onClick={scrollToTop}>
                Back to top
                <ArrowUp className="h-4 w-4" strokeWidth={1.7} />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em]">
            Biology × Gaming / Portfolio
          </p>
        </div>
      </div>
    </footer>
  )
}
