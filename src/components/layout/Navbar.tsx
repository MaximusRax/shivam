import { motion, useScroll } from 'framer-motion'
import { Menu } from 'lucide-react'
import { useCallback, useState } from 'react'
import { navItems, sectionIds } from '../../data/nav'
import { instagram } from '../../data/socials'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { cn } from '../../lib/cn'
import { InstagramIcon } from '../ui/BrandIcons'
import { ThemeToggle } from '../ui/ThemeToggle'
import { Logo } from '../visuals/Logo'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useScrollSpy(sectionIds)
  const { scrollYProgress } = useScroll()

  useLockBodyScroll(mobileOpen)

  const closeMenu = useCallback(() => setMobileOpen(false), [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-[var(--nav-bg)] backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between md:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                    isActive ? 'text-text' : 'text-muted hover:text-text',
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-accent"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={instagram.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram profile"
              title="Instagram"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>
        <motion.div
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-accent via-accent-2 to-transparent"
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
        />
      </header>

      <div id="mobile-navigation">
        <MobileMenu open={mobileOpen} activeId={activeId} onClose={closeMenu} />
      </div>
    </>
  )
}
