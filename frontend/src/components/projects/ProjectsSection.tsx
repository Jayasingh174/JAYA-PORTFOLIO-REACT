import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Star, Trophy } from "lucide-react";
import { projectsEyebrow, projectsTitle } from "../../data/portfolio";

import { AnimatedSection } from "../common/AnimatedSection";
import { Badge } from "../common/Badge";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { Container } from "../common/Container";
import { SectionTitle } from "../common/SectionTitle";

interface Project {
  title: string;
  description: string;
  architecture?: string;
  tech?: string[];
  highlights?: string[];
  github?: string;
  demo?: string;
  image?: string;
  featured?: boolean;
}

const PROJECTS_DATA: Project[] = [
  {
    title: "AI-Powered Content Generation",
    description:
      "An AI system that generates high-quality, contextually relevant content for blogs and articles.",
    architecture: "FastAPI + Transformers",
    tech: ["FastAPI", "Transformers", "PyTorch", "Python"],
    highlights: [
      "Context-aware content generation",
      "Customizable tone and style",
      "Scalable FastAPI microservice",
    ],
    github: "https://github.com/ai-content-gen",
    demo: "https://demo.ai-content-gen",
    image: "/projects/ai-content-gen.png",
    featured: true,
  },
  {
    title: "RAG Platform for Document Search",
    description:
      "A RAG platform that enables users to search and retrieve information from unstructured documents.",
    architecture: "FastAPI + LangChain",
    tech: ["FastAPI", "LangChain", "Python", "Redis"],
    highlights: [
      "Accurate retrieval-augmented generation",
      "Supports diverse document formats",
    ],
    github: "https://github.com/rag-platform",
    demo: "https://demo.rag-platform",
    image: "/projects/rag-platform.png",
    featured: false,
  },
  {
    title: "Intelligent Automation Projects",
    description:
      "AI-driven automation projects that streamline business processes.",
    architecture: "FastAPI + RAG",
    tech: ["FastAPI", "RAG", "Python", "Redis"],
    highlights: ["Workflow automation", "Robust monitoring and retries"],
    github: "https://github.com/automation-projects",
    demo: "https://demo.automation-projects",
    image: "/projects/automation-projects.png",
    featured: false,
  },
];

export function ProjectsSection() {
  return (
    <AnimatedSection id="projects" className="scroll-mt-24">
      <Container>
        <SectionTitle
          eyebrow={projectsEyebrow}
          title={projectsTitle}
          description="Production-ready AI systems, RAG platforms, FastAPI microservices, and intelligent automation projects."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS_DATA.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.1,
              }}
            >
              <Card className="group overflow-hidden h-full flex flex-col rounded-2xl border border-slate-800 bg-slate-900 hover:border-cyan-500 transition-all duration-300">
                {/* Project Image */}
                {project.image && (
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {project.featured && (
                      <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-cyan-500 px-3 py-1 text-xs font-semibold text-black shadow-md">
                        <Star size={14} className="fill-black" />
                        Featured
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-white">
                      {project.title}
                    </h3>

                    {project.architecture && (
                      <Badge tone="accent">{project.architecture}</Badge>
                    )}
                  </div>

                  <p className="mt-4 leading-7 text-slate-400">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950 p-4">
                      <div className="mb-3 flex items-center gap-2 text-cyan-400">
                        <Trophy size={17} />
                        <span className="font-semibold text-sm">
                          Key Highlights
                        </span>
                      </div>

                      <ul className="space-y-2 text-sm text-slate-300">
                        {project.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-cyan-400">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech Stack */}
                  {project.tech && project.tech.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} tone="default">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Action Links */}
                  <div className="mt-auto pt-8 flex gap-3">
                    {project.github && (
                      <Button
                        href={project.github}
                        variant="secondary"
                        external
                        icon={<GitBranch size={18} />}
                      >
                        GitHub
                      </Button>
                    )}

                    {project.demo && (
                      <Button
                        href={project.demo}
                        variant="ghost"
                        external
                        icon={<ArrowUpRight size={18} />}
                      >
                        Live Demo
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </AnimatedSection>
  );
}