import {
  Bot,
  Code2,
  Cpu,
  Database,
  Layers3,
  Sparkles,
  Workflow,
} from 'lucide-react'

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
]

export const heroTitle = 'Designing reliable AI products with FastAPI, RAG, LangGraph, and LLM infrastructure.'
export const heroTagline = 'I build scalable backend systems for LLM applications, multi-agent workflows, and retrieval-driven experiences that ship with clarity and speed.'
export const heroSummary = 'Focused on dependable architecture, clean APIs, and thoughtful delivery for modern AI experiences.'
export const heroStats = [
  { value: '8+', label: 'AI systems shipped' },
  { value: '4 yrs', label: 'backend engineering' },
  { value: '15+', label: 'LLM integrations' },
]
export const quickStats = heroStats

export const skillsEyebrow = 'Skills'
export const skillsTitle = 'Core stack for high-performance AI backend systems.'
export const skillsSummary = 'A practical toolkit spanning Python, backend services, orchestration, retrieval, and deployment.'
export const skills = [
  'Python',
  'Java',
  'SQL',
  'FastAPI',
  'REST APIs',
  'LangChain',
  'LangGraph',
  'RAG',
  'FAISS',
  'OpenAI APIs',
  'SQLite',
  'MySQL',
  'MongoDB',
  'Docker',
  'Git',
  'GitHub',
  'Linux',
  'Postman',
]

export const experienceEyebrow = 'Experience'
export const experienceTitle = 'Focused on building intelligent, reliable applications.'
export const experience = [
  {
    role: 'AI Developer Intern',
    company: 'Applied AI Lab',
    year: '2024',
    bullets: [
      'Developed retrieval-driven knowledge systems for enterprise document discovery and semantic search.',
      'Built orchestrated multi-agent workflows with LangGraph, FastAPI, and vector databases.',
      'Improved answer fidelity through prompt design, hybrid retrieval, and evaluation loops.',
    ],
    tech: ['FastAPI', 'LangGraph', 'FAISS', 'OpenAI'],
  },
]

export const projectsEyebrow = 'Featured Projects'
export const projectsTitle = 'Selected work spanning AI platforms, automation, and knowledge systems.'
export const projects = [
  {
    title: 'RFQ Intelligence Platform',
    description: 'Automated quote analysis and recommendation workflows for procurement teams.',
    architecture: 'LLM + RAG + workflow orchestration',
    tech: ['FastAPI', 'OpenAI', 'Postgres'],
    github: 'https://github.com',
    demo: '#contact',
  },
  {
    title: 'MIRA – Medical Intelligence Robotic Automation',
    description: 'Connected multimodal medical workflows with secure orchestration and agent reasoning.',
    architecture: 'Agent system + document parsing + API layer',
    tech: ['LangGraph', 'Docker', 'MongoDB'],
    github: 'https://github.com',
    demo: '#contact',
  },
  {
    title: 'Multi-Agent Engineering Document Intelligence Platform',
    description: 'Parsed complex engineering documents and surfaced actionable insights through agent workflows.',
    architecture: 'Document ingestion + vector search + agent reasoning',
    tech: ['RAG', 'FAISS', 'Python'],
    github: 'https://github.com',
    demo: '#contact',
  },
  {
    title: 'RAG AI Optimizer',
    description: 'Tuned retrieval performance and evaluation pipelines for production-ready question answering.',
    architecture: 'Evaluation stack + retrieval tuning + observability',
    tech: ['LangChain', 'SQLite', 'Postman'],
    github: 'https://github.com',
    demo: '#contact',
  },
  {
    title: 'Multi-Document RAG Assistant',
    description: 'Created a grounded assistant that answers across multiple sources with source-backed citations.',
    architecture: 'Chunking + vector search + answer synthesis',
    tech: ['RAG', 'FAISS', 'FastAPI'],
    github: 'https://github.com',
    demo: '#contact',
  },
]

export const certificationsEyebrow = 'Certifications'
export const certificationsTitle = 'Validated capabilities and continued learning.'
export const certifications = [
  {
    title: 'Generative AI with LLMs',
    status: 'Verified',
    statusTone: 'success',
    description: 'Specialized training in embeddings, prompting, and deployment workflows.',
  },
  {
    title: 'FastAPI & Python Backend',
    status: 'In Progress',
    statusTone: 'neutral',
    description: 'Applied backend architecture patterns for APIs, auth, and reliability.',
  },
]

export const aboutEyebrow = 'About'
export const aboutTitle = 'Building thoughtful AI systems for modern product teams.'
export const aboutParagraphs = [
  'I focus on the invisible architecture that powers excellent AI experiences: backend reliability, orchestration, retrieval quality, and clear APIs.',
  'My work sits at the intersection of product thinking and engineering rigor, emphasizing pragmatic delivery without sacrificing maintainability.',
]
export const aboutItems = [
  {
    icon: Bot,
    title: 'Professional Summary',
    text: 'I design dependable AI products that combine robust backend systems, retrieval pipelines, and intuitive product experiences.',
  },
  {
    icon: Layers3,
    title: 'Education',
    text: 'B.Tech in Computer Science with a focus on machine learning, distributed systems, and cloud engineering.',
  },
  {
    icon: Sparkles,
    title: 'Objective',
    text: 'To build trustworthy AI products at teams that value craftsmanship, reliability, and elegant execution.',
  },
  {
    icon: Cpu,
    title: 'Focus areas',
    text: 'LLM orchestration, RAG systems, APIs, observability, and quality engineering.',
  },
]
export const aboutDetails = aboutItems

export const resumeEyebrow = 'Resume'
export const resumeTitle = 'ATS-friendly and recruiter-ready.'

export const contactEyebrow = 'Contact'
export const contactTitle = 'Let’s build something exceptional.'
export const contactDescription = 'I’m open to conversations about AI infrastructure, platform work, and product delivery.'

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

export const contactDetails = [
  { label: 'Email', value: 'jaya@example.com', href: 'mailto:jaya@example.com' },
  { label: 'GitHub', value: 'github.com/jaya', href: 'https://github.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/jaya', href: 'https://linkedin.com' },
  { label: 'Phone', value: '+91 99999 99999', href: 'tel:+919999999999' },
]

export const heroHighlights = [
  { icon: Cpu, title: 'Agent infrastructure' },
  { icon: Workflow, title: 'LangGraph workflows' },
  { icon: Database, title: 'RAG & vector search' },
  { icon: Code2, title: 'FastAPI backends' },
]
