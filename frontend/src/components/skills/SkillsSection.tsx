import { motion } from 'framer-motion'
import { skills, skillsSummary, skillsTitle, skillsEyebrow } from '../../data/portfolio'
import { AnimatedSection } from '../common/AnimatedSection'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

export function SkillsSection() {
  return (
    <AnimatedSection id="skills" className="scroll-mt-24">
      <Container>
        <SectionTitle eyebrow={skillsEyebrow} title={skillsTitle} description={skillsSummary} />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => (
            <motion.div key={skill} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.04 }}>
              <Card as="div" className="p-6">
                <Badge tone="default" className="mb-4">
                  {skill}
                </Badge>
                <p className="text-sm leading-7 text-slate-400">Built and scaled with an emphasis on relnode -viability, observability, and performance.</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  )
}
