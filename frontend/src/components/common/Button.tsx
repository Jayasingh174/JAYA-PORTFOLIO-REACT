import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: ButtonVariant
  className?: string
  external?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  download?: boolean | string
  onClick?: () => void
}

export function Button({
  children,
  href,
  variant = 'secondary',
  className,
  external = false,
  icon,
  iconPosition = 'left',
  download,
  onClick,
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-3 font-semibold text-white transition duration-200 hover:-translate-y-0.5'
  const variantClasses = {
    primary: 'bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_10px_35px_rgba(59,130,246,0.28)]',
    secondary: 'bg-white/5',
    ghost: 'bg-transparent',
  }

  const content = (
    <>
      {icon && iconPosition === 'left' ? <span className="mr-2 flex items-center">{icon}</span> : null}
      <span>{children}</span>
      {icon && iconPosition === 'right' ? <span className="ml-2 flex items-center">{icon}</span> : null}
    </>
  )

  if (href) {
    return (
      <motion.a
        whileHover={{ y: -2, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
        download={download}
        onClick={onClick}
        className={cn(baseClasses, variantClasses[variant], className)}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      onClick={onClick}
      className={cn(baseClasses, variantClasses[variant], className)}
    >
      {content}
    </motion.button>
  )
}
