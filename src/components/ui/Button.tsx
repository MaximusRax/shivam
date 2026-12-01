import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import {
  buttonStyles,
  type ButtonStyleOptions,
} from '../../lib/buttonStyles'

interface ButtonProps
  extends ComponentPropsWithoutRef<'button'>,
    ButtonStyleOptions {
  children: ReactNode
}

export function Button({
  children,
  className,
  variant,
  size,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
    </button>
  )
}

interface ButtonLinkProps
  extends ComponentPropsWithoutRef<'a'>,
    ButtonStyleOptions {
  children: ReactNode
}

export function ButtonLink({
  children,
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </a>
  )
}
