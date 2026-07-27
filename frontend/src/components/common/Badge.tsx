import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type BadgeProps = {
  children: ReactNode
  className?: string
  tone?: 'default' | 'success' | 'accent'
}

export function Badge({ children, className, tone = 'default' }: BadgeProps) {
  const toneClasses = {
    default: 'border-white/10 bg-white/5 text-slate-300',
    success: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300',
    accent: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-200',
  }

  return (
    <span className={cn('inline-flex rounded-full border px-3 py-2 text-sm font-semibold', toneClasses[tone], className)}>
      {children}
    </span>
  )
}
