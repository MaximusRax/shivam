import { cn } from './cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'md' | 'lg' | 'icon'

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-contrast shadow-[0_0_34px_-10px_var(--accent-glow)] hover:-translate-y-0.5 hover:brightness-105',
  secondary:
    'border border-border-strong bg-surface/55 text-text backdrop-blur-sm hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface',
  ghost: 'text-muted hover:bg-surface/80 hover:text-text',
}

const sizes: Record<ButtonSize, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-sm md:h-13 md:px-7 md:text-[15px]',
  icon: 'h-11 w-11 p-0',
}

export function buttonStyles({
  variant = 'primary',
  size = 'md',
  className,
}: ButtonStyleOptions = {}) {
  return cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform,filter] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    sizes[size],
    className,
  )
}
