import { motion } from 'framer-motion'
import { certifications, certificationsEyebrow, certificationsTitle } from '../../data/portfolio'
import { AnimatedSection } from '../common/AnimatedSection'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function CertificationsSection() {
  return (
    <AnimatedSection id="certifications" className="scroll-mt-24">
      <Container>
        <SectionTitle eyebrow={certificationsEyebrow} title={certificationsTitle} description="Focused learning in modern AI platforms, infrastructure, and delivery discipline." />
        <div className="grid gap-5 md:grid-cols-2">
          {certifications.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.04 }}>
              <Card as="article" className="p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
                  </div>
                  <Badge tone={item.statusTone === 'success' ? 'success' : 'default'}>{item.status}</Badge>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}
