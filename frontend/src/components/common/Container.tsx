import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ContainerProps = {
  children: ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  return <div className={cn('mx-auto flex max-w-7xl flex-col px-4 pb-12 pt-4 sm:px-6 lg:px-8', className)}>{children}</div>
}
