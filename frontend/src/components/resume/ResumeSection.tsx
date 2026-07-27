import { Download, CheckCircle2, FileText } from 'lucide-react'
import { resumeEyebrow, resumeTitle } from '../../data/portfolio'
import { AnimatedSection } from '../common/AnimatedSection'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { Container } from '../common/Container'
import { SectionTitle } from '../common/SectionTitle'

const highlights = [
  'FastAPI & Python Microservices',
  'RAG & Multi-Agent Pipelines',
  'Async SQLAlchemy 2 & PostgreSQL',
  'Docker & Modern CI/CD'
]

export function ResumeSection() {
  return (
    <AnimatedSection id="resume" className="scroll-mt-24">
      <Container>
        <SectionTitle
          eyebrow={resumeEyebrow}
          title={resumeTitle}
          description="A concise snapshot of hands-on backend and AI platform experience, from system design to delivery."
        />
        <Card as="div" className="p-8 sm:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2 text-cyan-300">
                <FileText className="h-4 w-4" />
                <p className="text-sm font-semibold uppercase tracking-[0.3em]">
                  Professional Snapshot
                </p>
              </div>

              <h3 className="text-2xl font-semibold text-white">
                Backend engineering, AI systems, and technical execution
              </h3>

              <p className="text-base leading-7 text-slate-400">
                I specialize in turning complex product goals into reliable backend systems with strong observability, production-grade vector search, clean APIs, and robust architectures.
              </p>

              {/* Highlight Badges */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="shrink-0 pt-4 lg:pt-0">
              <Button
                href="/JayaSingh_AI_Engineer25.pdf"
                download
                variant="primary"
                icon={<Download className="h-4 w-4" />}
                external
              >
                GET CV
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </AnimatedSection>
  )
}