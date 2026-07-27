import { motion } from 'framer-motion'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { navLinks } from '../../data/portfolio'
import { Button } from '../common/Button'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-4 z-30 mb-8">
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between rounded-full border border-white/10 bg-slate-950/70 px-5 py-3 shadow-[0_20px_50px_rgba(2,6,23,0.45)] backdrop-blur-xl"
      >
        <a href="#hero" className="text-lg font-semibold tracking-tight text-white">
          Jaya Singh
        </a>
        <div className="hidden items-center gap-5 text-sm text-slate-400 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Button href="/Jaya-Singh-Resume.pdf" download variant="primary" className="hidden px-4 py-2 text-sm md:inline-flex">
            Download Resume
          </Button>
          <button
            type="button"
            aria-label="Open navigation menu"
            className="inline-flex rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 md:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </motion.nav>
      <MobileMenu isOpen={open} onClose={() => setOpen(false)} />
    </header>
  )
}
