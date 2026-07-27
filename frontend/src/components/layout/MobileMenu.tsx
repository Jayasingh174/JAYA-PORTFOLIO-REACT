import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { navLinks } from '../../data/portfolio'

type MobileMenuProps = {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 bg-slate-950/90 backdrop-blur-xl md:hidden"
        >
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            className="mx-4 mt-4 rounded-[28px] border border-white/10 bg-slate-900/90 p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-lg font-semibold text-white">Navigate</span>
              <button type="button" aria-label="Close navigation menu" onClick={onClose} className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={onClose} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
