import { ArrowUpRight } from 'lucide-react'
import { socialLinks } from '../../data/portfolio'

export function Footer() {
  return (
    <footer className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-7 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-4">
        {socialLinks.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="transition hover:text-white">
            {link.label}
          </a>
        ))}
        <a href="#hero" className="inline-flex items-center gap-1 transition hover:text-white">
          Back to top <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
      <p>© {new Date().getFullYear()} Jaya Singh. Designed for modern AI teams.</p>
    </footer>
  )
}
