import type { ReactNode } from 'react'

type SectionTitleProps = {
  eyebrow: string
  title: string
  description?: string
  actions?: ReactNode
}

export function SectionTitle({ eyebrow, title, description, actions }: SectionTitleProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
        {description ? <p className="mt-4 text-base leading-7 text-slate-400">{description}</p> : null}
      </div>
      {actions ? <div>{actions}</div> : null}
    </div>
  )
}
