import { useEffect, useState } from "react";
import { Sparkles, ArrowRight, Play } from "lucide-react";
import { motion } from "framer-motion";

import { heroSummary, heroTitle, heroTagline } from "../../data/portfolio";
import { getPortfolio } from "../../services/api";

import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { Badge } from "../common/Badge";
import { Container } from "../common/Container";
import jaya from "../../assets/jaya.jpg";

export function HeroSection() {
  const [portfolio, setPortfolio] = useState<any>(null);

  useEffect(() => {
    getPortfolio()
      .then((data) => setPortfolio(data))
      .catch(console.error);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden">
      <Container className="relative min-h-[calc(100vh-7rem)] justify-center py-10 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center min-h-[80vh]">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl self-center"
            >
            <Badge tone="accent" className="mb-6">
              <Sparkles className="mr-2 h-4 w-4" />
              AI Backend Engineer • Distributed Systems • Product Delivery
            </Badge>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {portfolio?.name ?? heroTitle}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400 sm:text-xl">
              {portfolio?.title ?? heroTagline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400">
              {portfolio?.summary ?? heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                href="#contact"
                variant="primary"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Let’s Build Something
              </Button>

              <Button
                href="#projects"
                variant="secondary"
                icon={<Play className="h-4 w-4" />}
                iconPosition="left"
              >
                Explore Work
              </Button>
            </div>
          </motion.div>
         {/* Profile */}
<div className="flex flex-col items-center text-center">

  <img
    src={jaya}
    alt="Jaya Singh"
    className="h-44 w-44 rounded-full border-4 border-cyan-500 object-cover shadow-2xl"
  />

  <h2 className="mt-5 text-3xl font-bold text-white">
    Jaya Singh
  </h2>

  <p className="mt-3 text-center text-cyan-300 leading-7">
    <span className="font-semibold text-xl">
      AI Backend Engineer | Generative AI Engineer
    </span>

    <br />

    Python • FastAPI • RAG • LangGraph • Multi-Agent AI •
    LLM Applications • Claude Code • Ollama • Groq
  </p>

  <div className="mt-5 flex flex-col gap-3 w-full">

    <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 py-2 px-4 text-emerald-300 text-sm font-medium">
      🚀 Open to Full-Time AI Engineer / GenAI Engineer / Backend Engineer Roles
    </div>

    <div className="rounded-xl bg-cyan-500/10 border border-cyan-500/30 py-2 px-4 text-cyan-300 text-sm">
      💼 15+ Months Professional Internship Experience
    </div>

    <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/30 py-2 px-4 text-indigo-300 text-sm">
      🎓 B.Tech Computer Science Engineering • 2025
    </div>

  </div>

</div>

{/* Statistics */}

<div className="mt-10 grid grid-cols-2 gap-4">

  <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
    <h3 className="text-4xl font-bold text-cyan-400">
      10+
    </h3>
    <p className="mt-2 text-sm text-slate-400">
      Production AI Projects
    </p>
  </div>

  <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
    <h3 className="text-4xl font-bold text-cyan-400">
      15+
    </h3>
    <p className="mt-2 text-sm text-slate-400">
      Months Internship
    </p>
  </div>

  <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
    <h3 className="text-4xl font-bold text-cyan-400">
      20+
    </h3>
    <p className="mt-2 text-sm text-slate-400">
      AI Technologies
    </p>
  </div>

  <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
    <h3 className="text-4xl font-bold text-cyan-400">
      6+
    </h3>
    <p className="mt-2 text-sm text-slate-400">
      AI Certifications
    </p>
  </div>

</div>

{/* Technology Stack */}

<div className="mt-10">

  <h3 className="mb-4 text-lg font-semibold text-white text-center">
    Core Technologies
  </h3>

  <div className="flex flex-wrap justify-center gap-2">

    {[
      "Python",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "RAG",
      "FAISS",
      "OpenAI",
      "Groq",
      "Claude Code",
      "Claude API",
      "Ollama",
      "Docker",
      "SQLite",
      "MySQL",
      "MongoDB",
      "REST APIs",
      "Git",
      "GitHub",
      "Linux",
      "Postman"
    ].map((tech) => (
      <span
        key={tech}
        className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm font-medium text-cyan-300 transition-all duration-300 hover:scale-105 hover:bg-cyan-500/20"
      >
        {tech}
      </span>
    ))}

  </div>

</div>

{/* Certifications */}

<div className="mt-10">

  <h3 className="mb-4 text-lg font-semibold text-white text-center">
    Certifications
  </h3>

  <div className="grid grid-cols-2 gap-3">

    {[
      "Claude 101",
      "Claude Code",
      "AI Foundations",
      "Generative AI",
      "LLMs",
      "Prompt Engineering"
    ].map((item) => (
      <div
        key={item}
        className="rounded-lg border border-white/10 bg-white/5 py-2 text-center text-sm text-slate-300"
      >
        ✓ {item}
      </div>
    ))}

  </div>

</div>

{/* Quick Links */}

<div className="mt-10 flex justify-center gap-3">

  <a
    href="https://github.com/Jayasingh174"
    target="_blank"
    className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-600"
  >
    GitHub
  </a>

  <a
    href="https://linkedin.com/in/jaya-singh-a99470310"
    target="_blank"
    className="rounded-lg border border-cyan-500 px-4 py-2 text-sm font-semibold text-cyan-300 hover:bg-cyan-500/20"
  >
    LinkedIn
  </a>

</div>
        </div>
      </Container>
    </section>
  );
}