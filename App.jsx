import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  Brain,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Menu,
  MessageSquareText,
  Phone,
  PlayCircle,
  Sparkles,
  X,
} from "lucide-react";
import LoginPortal from "./components/LoginPortal";
import RevealCard from "./components/RevealCard";
import SectionTitle from "./components/SectionTitle";
import {
  benefits,
  contacts,
  demoResult,
  featureCards,
  gallery,
  mlHighlights,
  navLinks,
  nlpFlow,
  stateMachine,
  stats,
  technologies,
  workflowSteps,
} from "./data/siteData";

const particleSeed = Array.from({ length: 24 }, (_, index) => ({
  id: index + 1,
  width: 4 + (index % 5) * 2,
  height: 4 + (index % 5) * 2,
  left: `${(index * 17) % 100}%`,
  top: `${(index * 13) % 100}%`,
  duration: 8 + (index % 6),
  delay: (index % 5) * 0.4,
}));

const demoResumeText =
  "Machine learning student with Python, NLP, pandas, data visualization, scikit-learn, and project experience in resume analysis.";

const demoJobText =
  "Seeking ML developer with Python, NLP, TensorFlow or scikit-learn, deployment awareness, REST APIs, Docker, AWS, and recommendation systems.";

function GradientButton({ children, ghost = false, icon: Icon, href, onClick, type = "button" }) {
  const isExternal = typeof href === "string" && href.startsWith("http");
  const className = [
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition duration-300",
    ghost
      ? "border border-white/[0.15] bg-white/5 text-slate-100 hover:bg-white/10"
      : "bg-gradient-to-r from-aurora via-indigo-500 to-cyan text-white shadow-glow hover:scale-[1.02]",
  ].join(" ");

  if (href) {
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        onClick={onClick}
        className={className}
      >
        {Icon ? <Icon className="h-4 w-4" /> : null}
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={className}>
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-aurora to-cyan text-white shadow-lg shadow-indigo-500/30">
            <Brain className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-wide text-white">Resume Skill Gap Analyzer</p>
            <p className="text-xs text-slate-400">AI-Powered Final Year Project</p>
          </div>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-slate-300 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <GradientButton href="#login" icon={Sparkles} ghost>
            Login
          </GradientButton>
          <GradientButton href="#contact" icon={MessageSquareText}>
            Contact
          </GradientButton>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="glass-panel mx-auto mt-3 max-w-7xl rounded-3xl px-5 py-5 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl border border-white/5 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/5"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <GradientButton
                href="#login"
                onClick={() => {
                  setOpen(false);
                }}
                icon={Sparkles}
                ghost
              >
                Login
              </GradientButton>
              <GradientButton href="#contact" icon={MessageSquareText}>
                Contact
              </GradientButton>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-28 lg:pt-16">
      <div className="absolute inset-0 bg-hero-grid bg-[length:42px_42px] opacity-30" />
      <div className="absolute left-1/2 top-20 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-aurora/20 blur-[140px]" />
      <div className="absolute right-[8%] top-32 h-48 w-48 rounded-full bg-cyan/20 blur-[120px]" />

      {particleSeed.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/50"
          style={{
            width: particle.width,
            height: particle.height,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -22, 0],
            opacity: [0.25, 0.85, 0.25],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-medium text-cyan"
          >
            <Sparkles className="h-4 w-4" />
            Intelligent Resume Intelligence Platform
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl"
          >
            RESUME SKILL GAP ANALYZER
            <span className="bg-gradient-to-r from-cyan via-slate-100 to-aurora bg-clip-text text-transparent">
              {" "}
              USING MACHINE LEARNING
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="mt-6 max-w-3xl text-lg leading-8 text-slate-300"
          >
            An intelligent AI-powered system that compares resumes with job descriptions, identifies missing
            skills, calculates match scores, and provides personalized improvement recommendations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <GradientButton href="#demo" icon={ChevronRight}>
              Upload Resume
            </GradientButton>
            <GradientButton href="#gallery" icon={PlayCircle} ghost>
              View Demo
            </GradientButton>
            <GradientButton href="#login" icon={Sparkles} ghost>
              Login Portal
            </GradientButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32 }}
            className="mt-12 grid gap-4 sm:grid-cols-3"
          >
            {stats.map((stat) => (
              <RevealCard key={stat.label} className="px-5 py-5">
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
              </RevealCard>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.22 }}
          className="relative"
        >
          <div className="absolute inset-x-10 top-10 h-48 rounded-full bg-gradient-to-r from-aurora/[0.35] to-cyan/[0.35] blur-[90px]" />
          <RevealCard className="relative overflow-hidden p-6 sm:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(109,94,252,0.16),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.16),transparent_32%)]" />
            <div className="relative">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan/80">Live Intelligence</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Resume Analysis Command Center</h3>
                </div>
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="h-3 w-3 rounded-full bg-cyan" />
                  <span className="h-3 w-3 rounded-full bg-aurora" />
                </div>
              </div>

              <div className="mt-6 grid gap-5">
                <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-300">Resume vs Job Description Match</p>
                    <span className="rounded-full bg-emerald-400/[0.15] px-3 py-1 text-sm font-medium text-emerald-300">
                      78%
                    </span>
                  </div>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan to-aurora"
                      initial={{ width: 0 }}
                      animate={{ width: "78%" }}
                      transition={{ duration: 1.4, delay: 0.8 }}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-300">Matched Skills</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["Python", "NLP", "Scikit-learn", "Pandas"].map((skill) => (
                        <span key={skill} className="rounded-full bg-emerald-400/[0.12] px-3 py-2 text-xs text-emerald-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-300">Missing Skills</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["Docker", "AWS", "MLOps", "REST APIs"].map((skill) => (
                        <span key={skill} className="rounded-full bg-rose-400/[0.12] px-3 py-2 text-xs text-rose-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                    <p className="text-sm text-slate-300">Pipeline Confidence</p>
                    <div className="mt-4 space-y-4">
                      {[
                        { label: "Skill extraction", value: 91 },
                        { label: "Similarity scoring", value: 86 },
                        { label: "Recommendation engine", value: 88 },
                      ].map((metric) => (
                        <div key={metric.label}>
                          <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
                            <span>{metric.label}</span>
                            <span>{metric.value}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-cyan"
                              style={{ width: `${metric.value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5">
                    <p className="text-sm text-slate-300">Recommendation Snapshot</p>
                    <ul className="mt-4 space-y-3 text-sm text-slate-200">
                      {[
                        "Strengthen cloud deployment exposure",
                        "Add role-specific project outcomes",
                        "Highlight ML pipeline ownership",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </RevealCard>
        </motion.div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section-shell px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <SectionTitle
            eyebrow="About The Project"
            title="Built to close the gap between candidate potential and real-world job requirements."
            description="This system uses natural language processing and machine learning to understand both resumes and job descriptions, then surfaces the missing skills that matter most for a role. The workflow combines TF-IDF vectorization, cosine similarity, skill extraction, and a recommendation engine to turn raw text into clear career guidance."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "NLP preprocessing and semantic text understanding",
              "TF-IDF feature engineering for weighted term relevance",
              "Cosine similarity scoring for profile-role alignment",
              "Recommendation logic for targeted skill development",
            ].map((item, index) => (
              <RevealCard key={item} className="p-5" delay={index * 0.08}>
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora/30 to-cyan/20 text-cyan">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-6 text-slate-200">{item}</p>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>

        <RevealCard className="overflow-hidden p-4 sm:p-6">
          <img
            src="/about-illustration.svg"
            alt="Illustration of AI-powered resume analysis and skill comparison"
            className="w-full rounded-[28px] border border-white/10 bg-slate-950/40 object-cover"
          />
        </RevealCard>
      </div>
    </section>
  );
}

function WorkflowSection() {
  return (
    <section id="workflow" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="How It Works"
          title="A four-step intelligence pipeline that transforms documents into decisions."
          description="Every stage is designed to feel like a real AI product workflow, from parsing user files to producing actionable recommendations."
          center
        />

        <div className="relative mt-14 grid gap-6 lg:grid-cols-4">
          <div className="absolute left-8 right-8 top-14 hidden h-px bg-gradient-to-r from-cyan/20 via-aurora/40 to-cyan/20 lg:block" />
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <RevealCard key={step.title} className="relative p-6" delay={index * 0.08}>
                <div className="absolute left-1/2 top-14 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_18px_rgba(34,211,238,0.85)] lg:block" />
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora/25 to-cyan/20 text-cyan">
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-6 text-sm font-medium uppercase tracking-[0.28em] text-cyan/75">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
              </RevealCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="section-shell px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Feature Set"
          title="Purpose-built capabilities for a production-style resume analysis platform."
          description="The interface showcases the main functions of the project with cards that feel native to premium SaaS dashboards."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <RevealCard
                key={feature.title}
                className="group p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/[0.35]"
                delay={index * 0.05}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan/[0.15] text-cyan transition duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Streamlines candidate analysis with automation, visibility, and role-specific intelligence.
                </p>
              </RevealCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function NLPSection() {
  return (
    <section id="nlp-process" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="NLP Process"
          title="A transparent text-processing chain from raw input to intelligent skill matching."
          description="The model pipeline breaks the problem into interpretable stages so the analysis remains explainable and academically grounded."
          center
        />

        <div className="mt-14 overflow-x-auto">
          <div className="flex min-w-max items-center gap-4 rounded-[32px] border border-white/10 bg-white/[0.03] p-5">
            {nlpFlow.map((step, index) => (
              <div key={step} className="flex items-center gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="glass-panel flex min-h-[116px] w-[220px] shrink-0 flex-col justify-between rounded-3xl p-5"
                >
                  <span className="text-xs uppercase tracking-[0.28em] text-cyan/70">Stage {index + 1}</span>
                  <h3 className="text-lg font-semibold text-white">{step}</h3>
                  <div className="mt-4 h-1.5 rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan to-aurora" style={{ width: `${70 + (index % 4) * 7}%` }} />
                  </div>
                </motion.div>
                {index < nlpFlow.length - 1 ? (
                  <ChevronRight className="h-7 w-7 shrink-0 text-cyan/60" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MachineLearningSection() {
  return (
    <section id="machine-learning" className="section-shell px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.96fr_1.04fr]">
        <div>
          <SectionTitle
            eyebrow="Machine Learning Core"
            title="The scoring engine combines interpretable NLP with measurable similarity logic."
            description="Instead of relying on black-box output alone, the platform shows how weighted features and ranking signals contribute to candidate fit."
          />
        </div>

        <div className="grid gap-5">
          {mlHighlights.map((item, index) => (
            <RevealCard key={item.title} className="p-6" delay={index * 0.06}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="sm:max-w-xl">
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                </div>
                <div className="w-full sm:max-w-[220px]">
                  <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
                    <span>Impact</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.9, delay: 0.15 + index * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan to-aurora"
                    />
                  </div>
                </div>
              </div>
            </RevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function StateMachineSection() {
  return (
    <section id="state-machine" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="State Machine Diagram"
          title="A structured flow from initial input to final recommendation output."
          description="The workflow can also be presented as a deterministic state machine to explain application behavior clearly during project presentations and viva sessions."
          center
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {stateMachine.map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-center shadow-soft"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora/25 to-cyan/20 text-cyan">
                {index === 0 || index === stateMachine.length - 1 ? <Cpu className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-cyan/70">{index + 1}</p>
              <h3 className="mt-2 text-base font-semibold text-white">{step}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoSection() {
  const [resumeText, setResumeText] = useState(demoResumeText);
  const [jobText, setJobText] = useState(demoJobText);
  const [submitted, setSubmitted] = useState(false);

  const result = useMemo(() => demoResult, []);

  return (
    <section id="demo" className="section-shell px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Live Demo"
          title="An interactive mockup that feels like a real candidate screening workspace."
          description="This demo uses sample data to simulate upload, analysis, scoring, and recommendation outputs."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
          <RevealCard className="p-6 sm:p-7">
            <div className="space-y-6">
              <div className="rounded-3xl border border-dashed border-cyan/[0.35] bg-cyan/5 p-6 text-center">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan/70">Resume Upload</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">Drop PDF Resume Here</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  Supports student resumes, internship profiles, and full-time applications.
                </p>
                <div className="mt-5 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                  sample_resume_ml_candidate.pdf
                </div>
              </div>

              <div>
                <label htmlFor="resume-text" className="text-sm font-medium text-slate-200">
                  Parsed Resume Content
                </label>
                <textarea
                  id="resume-text"
                  value={resumeText}
                  onChange={(event) => setResumeText(event.target.value)}
                  rows={6}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/[0.45] px-4 py-4 text-sm text-slate-200 outline-none transition focus:border-cyan/[0.45]"
                />
              </div>

              <div>
                <label htmlFor="job-text" className="text-sm font-medium text-slate-200">
                  Job Description
                </label>
                <textarea
                  id="job-text"
                  value={jobText}
                  onChange={(event) => setJobText(event.target.value)}
                  rows={6}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/[0.45] px-4 py-4 text-sm text-slate-200 outline-none transition focus:border-cyan/[0.45]"
                />
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-aurora to-cyan px-6 py-3.5 text-sm font-medium text-white shadow-glow transition hover:scale-[1.01]"
              >
                <Sparkles className="h-4 w-4" />
                Analyze Resume
              </button>
            </div>
          </RevealCard>

          <RevealCard className="p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan/70">Results</p>
                <h3 className="mt-3 text-3xl font-semibold text-white">Match Score: {result.score}%</h3>
              </div>
              <div className="rounded-full border border-emerald-300/20 bg-emerald-400/[0.12] px-4 py-2 text-sm text-emerald-200">
                {submitted ? "Analysis Complete" : "Awaiting Input"}
              </div>
            </div>

            <div className="mt-6 h-4 rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${submitted ? result.score : 0}%` }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-gradient-to-r from-cyan via-indigo-400 to-aurora"
              />
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-300">Matched Skills</h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {result.matchedSkills.map((skill) => (
                    <span key={skill} className="rounded-full bg-emerald-400/[0.12] px-3 py-2 text-xs text-emerald-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-300">Missing Skills</h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {result.missingSkills.map((skill) => (
                    <span key={skill} className="rounded-full bg-rose-400/[0.12] px-3 py-2 text-xs text-rose-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan">Recommended Skills</h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {result.recommendedSkills.map((skill) => (
                    <span key={skill} className="rounded-full bg-cyan/[0.12] px-3 py-2 text-xs text-cyan-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {result.bars.map((bar) => (
                <div key={bar.label} className="rounded-3xl border border-white/10 bg-slate-950/[0.45] p-4">
                  <div className="mb-3 flex items-center justify-between text-sm text-slate-200">
                    <span>{bar.label}</span>
                    <span>{bar.value}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${submitted ? bar.value : 0}%` }}
                      transition={{ duration: 0.85, delay: 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-cyan"
                    />
                  </div>
                </div>
              ))}
            </div>
          </RevealCard>
        </div>
      </div>
    </section>
  );
}

function TechnologySection() {
  return (
    <section id="tech-stack" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Technology Stack"
          title="A full-stack combination of machine learning, NLP, and modern frontend tooling."
          description="The stack cards are styled like product modules to make the project feel polished and presentation-ready."
          center
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {technologies.map((tech, index) => (
            <RevealCard key={tech} className="p-5 text-center" delay={index * 0.05}>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora/25 to-cyan/20">
                <Cpu className="h-6 w-6 text-cyan" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">{tech}</h3>
              <p className="mt-2 text-sm text-slate-300">Production-ready layer for the solution architecture.</p>
            </RevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section id="benefits" className="section-shell px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Benefits"
          title="Designed to create value for students, job seekers, and recruiters alike."
          description="The project solves a practical employability problem while demonstrating applied AI and product design maturity."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {benefits.map((benefit, index) => (
            <RevealCard key={benefit} className="p-6" delay={index * 0.05}>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan/20 to-aurora/25 text-cyan">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-200">{benefit}</p>
            </RevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section id="gallery" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Screenshots / Gallery"
          title="Dashboard-style visuals to present the system like a real-world AI product."
          description="These polished placeholders represent key product views you can later replace with actual application screenshots."
          center
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {gallery.map((item, index) => (
            <RevealCard key={item.title} className="overflow-hidden p-4" delay={index * 0.06}>
              <img src={item.image} alt={item.title} className="h-64 w-full rounded-[28px] border border-white/10 bg-slate-950/[0.45] object-cover" />
              <div className="px-2 pb-2 pt-5">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            </RevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section id="team" className="section-shell px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <RevealCard className="overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="relative">
              <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-aurora/30 to-cyan/20 blur-2xl" />
              <div className="relative flex aspect-square items-center justify-center rounded-[36px] border border-white/10 bg-slate-950/50">
                <div className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-aurora to-cyan text-5xl font-semibold text-white shadow-soft">
                  MM
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan/75">Team / Author</p>
              <h2 className="mt-4 text-4xl font-semibold text-white">Mohammed Moin</h2>
              <p className="mt-3 text-lg text-slate-300">Full Stack & Machine Learning Developer</p>
              <p className="mt-6 text-sm leading-7 text-slate-300">
                Focused on building intelligent, presentation-ready software experiences that combine data-driven
                machine learning systems with premium frontend interfaces.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <GradientButton href="https://github.com/mohammedmoin" icon={Github}>
                  GitHub
                </GradientButton>
                <GradientButton href="https://linkedin.com/in/mohammedmoin" icon={Linkedin} ghost>
                  LinkedIn
                </GradientButton>
              </div>
            </div>
          </div>
        </RevealCard>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Contact"
          title="Open to project discussions, collaborations, and technical feedback."
          description="The contact area is styled as a real outreach section so your final project website feels complete and credible."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
          <RevealCard className="p-6 sm:p-7">
            <div className="space-y-5">
              {contacts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4 transition hover:border-cyan/30 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora/25 to-cyan/20 text-cyan">
                      {item.label === "Email" ? <Mail className="h-5 w-5" /> : null}
                      {item.label === "Phone" ? <Phone className="h-5 w-5" /> : null}
                      {item.label === "LinkedIn" ? <Linkedin className="h-5 w-5" /> : null}
                      {item.label === "GitHub" ? <Github className="h-5 w-5" /> : null}
                    </span>
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className="text-sm font-medium text-white">{item.value}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-cyan/70" />
                </a>
              ))}
            </div>
          </RevealCard>

          <RevealCard className="p-6 sm:p-7">
            <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm text-slate-200">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/[0.45] px-4 py-3.5 text-sm text-slate-200 outline-none transition focus:border-cyan/[0.45]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm text-slate-200">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/[0.45] px-4 py-3.5 text-sm text-slate-200 outline-none transition focus:border-cyan/[0.45]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="text-sm text-slate-200">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="Project inquiry"
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/[0.45] px-4 py-3.5 text-sm text-slate-200 outline-none transition focus:border-cyan/[0.45]"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-sm text-slate-200">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="Tell me about your idea, opportunity, or feedback."
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/[0.45] px-4 py-4 text-sm text-slate-200 outline-none transition focus:border-cyan/[0.45]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-aurora to-cyan px-6 py-3.5 text-sm font-medium text-white shadow-glow transition hover:scale-[1.01]"
              >
                Send Message
              </button>
            </form>
          </RevealCard>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Resume Skill Gap Analyzer Using Machine Learning</h3>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            Premium project showcase for an AI-powered resume and job description intelligence platform.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan/75">Quick Links</h4>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-300">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan/75">Technologies</h4>
          <div className="mt-4 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-300">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan/75">Connect</h4>
          <div className="mt-4 flex gap-3">
            <a href="https://github.com/mohammedmoin" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-cyan/[0.35] hover:text-white">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com/in/mohammedmoin" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-cyan/[0.35] hover:text-white">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="mailto:mohammedmoin.dev@gmail.com" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-200 transition hover:border-cyan/[0.35] hover:text-white">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-500">
        Copyright (c) 2026 Mohammed Moin. All rights reserved.
      </div>
    </footer>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040711]"
    >
      <div className="text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br from-aurora to-cyan shadow-glow">
          <Brain className="h-9 w-9 text-white" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold text-white">Launching AI Experience</h2>
        <p className="mt-3 text-sm tracking-[0.25em] text-slate-400">RESUME SKILL GAP ANALYZER</p>
        <div className="mx-auto mt-6 h-2 w-56 overflow-hidden rounded-full bg-white/5">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-cyan to-aurora"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1700);

    const handleScroll = () => {
      setShowTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <AnimatePresence>{loading ? <LoadingScreen /> : null}</AnimatePresence>

      <div className="relative">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <WorkflowSection />
          <FeaturesSection />
          <NLPSection />
          <MachineLearningSection />
          <StateMachineSection />
          <DemoSection />
          <LoginPortal />
          <TechnologySection />
          <BenefitsSection />
          <GallerySection />
          <TeamSection />
          <ContactSection />
        </main>
        <Footer />

        <AnimatePresence>
          {showTop ? (
            <motion.a
              href="#home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-aurora to-cyan text-white shadow-glow"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.a>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
