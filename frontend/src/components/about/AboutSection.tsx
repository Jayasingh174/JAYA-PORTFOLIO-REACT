import { motion } from 'framer-motion'
import { aboutItems, aboutParagraphs, aboutTitle, aboutEyebrow } from '../../data/portfolio'
import { AnimatedSection } from '../common/AnimatedSection'
import { Card } from '../common/Card'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function AboutSection() {
  return (
    <AnimatedSection id="about" className="scroll-mt-24">
      <Container>
        <SectionTitle eyebrow={aboutEyebrow} title={aboutTitle} description="Building backend systems that make AI products dependable, fast, and easy to scale." />
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Card as="div" className="p-8">
            <div className="space-y-5 text-base leading-7 text-slate-400">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2">
            {aboutItems.map((item) => {
              const Icon = item.icon
              return (
                <motion.div key={item.title} whileHover={{ y: -4, scale: 1.01 }} className="h-full">
                  <Card as="article" className="flex h-full flex-col p-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </AnimatedSection>
  )
}
