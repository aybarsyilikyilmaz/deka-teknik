'use client'

import type { ReactNode } from 'react'

interface SmoothScrollButtonProps {
  targetId: string
  className?: string
  children: ReactNode
}

export default function SmoothScrollButton({
  targetId,
  className,
  children,
}: SmoothScrollButtonProps) {
  function handleClick() {
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  )
}
