import { Loader2, Send } from 'lucide-react'
import { useState, type ChangeEvent, type FormEvent } from 'react'
import { profile } from '../../data/profile'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'

type FieldName = 'name' | 'email' | 'message'
type FormValues = Record<FieldName, string>
type FormErrors = Partial<Record<FieldName, string>>
type Status = {
  type: 'idle' | 'sending' | 'success' | 'error'
  message: string
}

const initialValues: FormValues = {
  name: '',
  email: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.'
  }

  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Please add a little more detail (at least 10 characters).'
  }

  return errors
}

const fieldClasses =
  'mt-2 w-full rounded-xl border border-border bg-background/45 px-4 py-3 text-sm text-text outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-muted/50 hover:border-border-strong focus:border-accent focus:bg-background/70 focus:ring-2 focus:ring-accent/15'

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>({ type: 'idle', message: '' })
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as FieldName
    setValues((current) => ({ ...current, [field]: event.target.value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' })
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Please check the highlighted fields and try again.',
      })
      const firstInvalid = (['name', 'email', 'message'] as FieldName[]).find(
        (field) => nextErrors[field],
      )
      if (firstInvalid) {
        window.requestAnimationFrame(() => {
          document.getElementById(`contact-${firstInvalid}`)?.focus()
        })
      }
      return
    }

    setStatus({ type: 'sending', message: 'Preparing your message…' })

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        })

        if (!response.ok) {
          throw new Error('The contact endpoint returned an error.')
        }

        setValues(initialValues)
        setStatus({
          type: 'success',
          message: 'Message sent. Thank you for reaching out.',
        })
        return
      }

      const subject = encodeURIComponent(`Portfolio message from ${values.name}`)
      const body = encodeURIComponent(
        `${values.message}\n\n— ${values.name}\n${values.email}`,
      )

      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setValues(initialValues)
      setStatus({
        type: 'success',
        message: 'Your email app should open with the message ready to send.',
      })
    } catch {
      setStatus({
        type: 'error',
        message: 'Something went wrong. Please try again or use the direct email link.',
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={cn(fieldClasses, errors.name && 'border-red-500/60 focus:border-red-500 dark:border-red-400/60 dark:focus:border-red-400')}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={cn(fieldClasses, errors.email && 'border-red-500/60 focus:border-red-500 dark:border-red-400/60 dark:focus:border-red-400')}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          placeholder="Tell me what you are thinking about…"
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={cn(
            fieldClasses,
            'resize-y',
            errors.message && 'border-red-500/60 focus:border-red-500 dark:border-red-400/60 dark:focus:border-red-400',
          )}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-5 text-muted/70">
          {endpoint
            ? 'Messages are sent directly from this form.'
            : 'This opens your email app with the message ready to send.'}
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={status.type === 'sending'}
          className="w-full sm:w-auto"
        >
          {status.type === 'sending' ? (
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} />
          ) : (
            <Send className="h-4 w-4" strokeWidth={1.7} />
          )}
          {status.type === 'sending' ? 'Sending…' : 'Send Message'}
        </Button>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={cn(
          'min-h-5 text-xs leading-5',
          status.type === 'success' && 'text-accent',
          status.type === 'error' && 'text-red-600 dark:text-red-400',
          status.type === 'sending' && 'text-muted',
        )}
      >
        {status.message}
      </div>
    </form>
  )
}
