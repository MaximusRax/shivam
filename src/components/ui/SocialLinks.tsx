import type { ComponentType, SVGProps } from 'react'
import type { SocialIcon, SocialLink } from '../../types'
import { cn } from '../../lib/cn'
import {
  DiscordIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from './BrandIcons'

const iconMap = {
  instagram: InstagramIcon,
  github: GithubIcon,
  discord: DiscordIcon,
  linkedin: LinkedinIcon,
} satisfies Record<SocialIcon, ComponentType<SVGProps<SVGSVGElement>>>

interface SocialLinksProps {
  items: SocialLink[]
  variant?: 'icons' | 'pills'
  className?: string
}

export function SocialLinks({
  items,
  variant = 'icons',
  className,
}: SocialLinksProps) {
  if (items.length === 0) return null

  return (
    <div className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {items.map((social) => {
        const Icon = iconMap[social.id]
        return (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${social.label}${social.handle ? ` — ${social.handle}` : ''}`}
            title={social.label}
            className={cn(
              'group inline-flex items-center justify-center border border-border bg-surface/45 text-muted transition-all duration-200 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              variant === 'icons'
                ? 'h-10 w-10 rounded-full'
                : 'h-10 gap-2 rounded-full px-4',
            )}
          >
            <Icon className="h-4 w-4" />
            {variant === 'pills' ? (
              <span className="text-xs font-medium">{social.label}</span>
            ) : null}
          </a>
        )
      })}
    </div>
  )
}
