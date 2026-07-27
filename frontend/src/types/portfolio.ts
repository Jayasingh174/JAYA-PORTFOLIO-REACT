import type { LucideIcon } from 'lucide-react'

export type SectionId = 'about' | 'skills' | 'experience' | 'projects' | 'resume' | 'contact'

export interface NavLink {
  href: string
  label: string
}

export interface QuickStat {
  value: string
  label: string
}

export interface SkillItem {
  name: string
}

export interface ExperienceItem {
  role: string
  company: string
  year: string
  bullets: string[]
  tech: string[]
}

export interface ProjectItem {
  title: string
  description: string
  architecture: string
  tech: string[]
  github: string
  demo: string
}

export interface CertificationItem {
  title: string
  status: string
  statusTone: 'success' | 'neutral'
  description: string
}

export interface AboutItem {
  icon: LucideIcon
  title: string
  text: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface ContactDetail {
  label: string
  value: string
  href: string
}
