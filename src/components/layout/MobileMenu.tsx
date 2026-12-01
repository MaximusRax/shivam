import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { navItems } from '../../data/nav'
import { instagram } from '../../data/socials'
import { cn } from '../../lib/cn'
import { ThemeToggle } from '../ui/ThemeToggle'
import { Logo } from '../visuals/Logo'

interface MobileMenuProps {
  open: boolean
  activeId: string
  onClose: () => void
}

export function MobileMenu({ open, activeId, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const panel = panelRef.current

    const getFocusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    const focusTimer = window.setTimeout(() => {
      const firstNavLink = panel?.querySelector<HTMLElement>('nav a[href]')
      const target = firstNavLink ?? getFocusable()[0]
      target?.focus()
    }, 40)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [onClose, open])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[70] lg:hidden"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-background/95 backdrop-blur-2xl" />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="relative flex h-full flex-col"
          >
            <div className="container-page flex h-16 items-center justify-between border-b border-border">
              <Logo />
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <nav
              aria-label="Mobile primary"
              className="flex-1 overflow-y-auto overscroll-contain"
            >
              <div className="container-page flex min-h-full flex-col justify-center py-8">
                <div className="space-y-1">
                  {navItems.map((item, index) => {
                    const isActive = activeId === item.id
                    return (
                      <motion.div
                        key={item.id}
                        initial={reduceMotion ? false : { opacity: 0, x: -18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 + index * 0.045, duration: 0.35 }}
                      >
                        <a
                          href={`#${item.id}`}
                          onClick={onClose}
                          aria-current={isActive ? 'page' : undefined}
                          className={cn(
                            'group flex items-center justify-between border-b border-border py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                            isActive ? 'text-text' : 'text-muted',
                          )}
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="font-mono text-[9px] tracking-[0.18em] text-muted">
                              0{index + 1}
                            </span>
                            <span className="font-display text-[clamp(2rem,9vw,3rem)] font-medium tracking-[-0.05em]">
                              {item.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            className={cn(
                              'h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                              isActive ? 'text-accent' : 'text-muted',
                            )}
                            strokeWidth={1.5}
                          />
                        </a>
                      </motion.div>
                    )
                  })}
                </div>

                <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                  >
                    Instagram / {instagram.handle}
                  </a>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/70">
                    Biology × Gaming
                  </span>
                </div>
              </div>
            </nav>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
