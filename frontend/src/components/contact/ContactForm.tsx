import { useState } from 'react'

interface FormData {
  name: string
  email: string
  message: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) throw new Error('Submission failed')

      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-xs font-mono font-medium text-slate-400 uppercase tracking-wider mb-2">
          Your Name
        </label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
          placeholder="Ada Lovelace"
        />
      </div>

      <div>
        <label className="block text-xs font-mono font-medium text-slate-400 uppercase tracking-wider mb-2">
          Email Address
        </label>
        <input
          type="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
          placeholder="ada@example.com"
        />
      </div>

      <div>
        <label className="block text-xs font-mono font-medium text-slate-400 uppercase tracking-wider mb-2">
          Message
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition"
          placeholder="Let's discuss an AI engineering role or RAG project..."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition duration-200 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending Message...' : 'Send Message'}
      </button>

      {status === 'success' && (
        <p className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-xs font-mono text-emerald-400">
          ✓ Message saved to database successfully!
        </p>
      )}
      {status === 'error' && (
        <p className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-3 text-xs font-mono text-rose-400">
          ✕ Failed to deliver message. Check that the FastAPI backend is online.
        </p>
      )}
    </form>
  )
}