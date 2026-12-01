import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface TagProps {
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'cyan'
  className?: string
}

const tones = {
  neutral: 'border-border bg-surface/60 text-muted',
  accent: 'border-accent/25 bg-accent/8 text-accent',
  cyan: 'border-accent-2/25 bg-accent-2/8 text-accent-2',
}

export function Tag({ children, tone = 'neutral', className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
