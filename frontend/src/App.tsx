import { Helmet } from 'react-helmet-async'
import { Navbar } from './components/layout/Navbar'
import { HeroSection } from './components/hero/HeroSection'
import { AboutSection } from './components/about/AboutSection'
import { SkillsSection } from './components/skills/SkillsSection'
import { ExperienceSection } from './components/experience/ExperienceSection'
import { ProjectsSection } from './components/projects/ProjectsSection'
import { CertificationsSection } from './components/certifications/CertificationsSection'
import { ResumeSection } from './components/resume/ResumeSection'
import { ContactSection } from './components/contact/ContactSection'
import { Footer } from './components/layout/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.14),_transparent_24%),#060b16] text-slate-100 font-sans selection:bg-cyan-500/20 selection:text-cyan-400">
      <Helmet>
        <title>Jaya Singh | AI Backend Engineer</title>
        <meta
          name="description"
          content="Portfolio of Jaya Singh — Full-Stack & AI Backend Engineer building production-grade RAG systems, FastAPI microservices, and modern web platforms."
        />
        <meta property="og:title" content="Jaya Singh | AI Backend Engineer" />
        <meta
          property="og:description"
          content="Portfolio of Jaya Singh — Full-Stack & AI Backend Engineer specializing in RAG systems, FastAPI, and React."
        />
      </Helmet>

      <div className="mx-auto flex max-w-7xl flex-col px-4 pb-12 pt-4 sm:px-6 lg:px-8">
        <Navbar />

        <main className="space-y-12">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificationsSection />
          <ResumeSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  )
}