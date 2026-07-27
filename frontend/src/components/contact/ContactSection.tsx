import { Mail, MapPin, Send } from 'lucide-react'
import { contactDetails, contactEyebrow, contactTitle, contactDescription } from '../../data/portfolio'
import { AnimatedSection } from '../common/AnimatedSection'
import { Card } from '../common/Card'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'
import { ContactForm } from './ContactForm'

export function ContactSection() {
  return (
    <AnimatedSection id="contact" className="scroll-mt-24">
      <Container>
        <SectionTitle eyebrow={contactEyebrow} title={contactTitle} description={contactDescription} />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Card as="div" className="p-8">
            <div className="flex items-center gap-3 text-cyan-200">
              <Send className="h-5 w-5" />
              <p className="text-sm font-semibold uppercase tracking-[0.3em]">Let’s talk</p>
            </div>
            <div className="mt-8 space-y-5">
              {contactDetails.map((detail) => (
                <a
                  key={detail.label}
                  href={detail.href}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-cyan-400/20 hover:bg-cyan-400/10"
                >
                  <div className="mt-1 rounded-full border border-cyan-400/20 bg-cyan-400/10 p-2 text-cyan-200">
                    {detail.label === 'Email' ? <Mail className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{detail.label}</p>
                    <p className="mt-1 text-sm leading-7 text-slate-400">{detail.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </Card>

          <Card as="div" className="p-8">
            <ContactForm />
          </Card>
        </div>
      </Container>
    </AnimatedSection>
  )
}