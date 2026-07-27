import { motion } from 'framer-motion'
import { experience, experienceEyebrow, experienceTitle } from '../../data/portfolio'
import { AnimatedSection } from '../common/AnimatedSection'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function ExperienceSection() {
  return (
    <AnimatedSection id="experience" className="scroll-mt-24">
      <Container>
        <SectionTitle eyebrow={experienceEyebrow} title={experienceTitle} description="Leading teams, shaping architecture, and shipping dependable products in fast-moving environments." />
        <div className="space-y-5">
          {experience.map((job, index) => (
            <motion.div key={`${job.company}-${job.role}`} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.05 }}>
              <Card as="article" className="p-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{job.year}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{job.role}</h3>
                    <p className="mt-2 text-base text-slate-400">{job.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.tech.map((tech) => (
                      <Badge key={tech} tone="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-400">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}
