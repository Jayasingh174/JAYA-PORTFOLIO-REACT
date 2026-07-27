import { motion } from 'framer-motion'

export function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#060b16]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="rounded-full border border-cyan-400/20 bg-white/5 px-6 py-3 text-sm font-medium uppercase tracking-[0.3em] text-cyan-200"
      >
        Loading portfolio…
      </motion.div>
    </div>
  )
}
