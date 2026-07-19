'use client'

import {useCallback, useRef, useState} from 'react'

interface RippleItem {
  id: number
  x: number
  y: number
}

interface RippleButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  className?: string
  disabled?: boolean
  'aria-label'?: string
}

const DEBOUNCE_MS = 700

export function RippleButton({
  children,
  onClick,
  href,
  className = '',
  disabled = false,
  'aria-label': ariaLabel,
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<RippleItem[]>([])
  const [isThrottled, setIsThrottled] = useState(false)
  const nextId = useRef(0)

  const triggerRipple = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (isThrottled || disabled) return

      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const id = nextId.current++

      setRipples((prev) => [...prev, { id, x, y }])
      setIsThrottled(true)

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id))
      }, 700)

      setTimeout(() => setIsThrottled(false), DEBOUNCE_MS)

      onClick?.()
    },
    [isThrottled, disabled, onClick]
  )

  const baseClasses = [
    'relative overflow-hidden inline-flex items-center justify-center gap-2',
    'px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200',
    'bg-accent text-bg-dark',
    'hover:brightness-110 hover:scale-[1.02]',
    'active:scale-[0.98]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
    disabled || isThrottled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {ripples.map(({ id, x, y }) => (
        <span
          key={id}
          className="absolute rounded-full bg-white/30 animate-[ripple_0.7s_ease-out_forwards] pointer-events-none"
          style={{
            left: x,
            top: y,
            transform: 'translate(-50%, -50%)',
            width: 10,
            height: 10,
          }}
        />
      ))}
      {children}
    </>
  )

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('//')
    return (
      <a
        href={href}
        className={baseClasses}
        aria-label={ariaLabel}
        onClick={triggerRipple}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={baseClasses}
      disabled={disabled || isThrottled}
      aria-label={ariaLabel}
      onClick={triggerRipple}
    >
      {content}
    </button>
  )
}
