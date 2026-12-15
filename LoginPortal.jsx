import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  Fingerprint,
  Github,
  GraduationCap,
  KeyRound,
  Linkedin,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import RevealCard from "./RevealCard";

const loginParticles = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  width: 4 + (index % 4) * 3,
  height: 4 + (index % 4) * 3,
  left: `${(index * 11) % 100}%`,
  top: `${(index * 19) % 100}%`,
  duration: 9 + (index % 5),
  delay: (index % 6) * 0.3,
}));

const accessRoles = [
  {
    id: "student",
    label: "Student",
    title: "Personal skill-growth workspace",
    description: "Track resume readiness, missing skills, and role-specific recommendations before you apply.",
    icon: GraduationCap,
    badge: "Default profile",
    insight: "Gap tracking enabled",
  },
  {
    id: "recruiter",
    label: "Recruiter",
    title: "Candidate screening console",
    description: "Review similarity signals, matched skills, and shortlist quality from a clean recruiter-focused panel.",
    icon: BriefcaseBusiness,
    badge: "Team workflow",
    insight: "Fast shortlist mode",
  },
  {
    id: "mentor",
    label: "Mentor",
    title: "Research and review portal",
    description: "Guide students with explanation-ready analytics and recommendation patterns grounded in NLP logic.",
    icon: Bot,
    badge: "Academic review",
    insight: "Explainability view",
  },
];

const liveSignals = [
  { label: "Resume vector engine", value: "Online", tone: "text-emerald-300" },
  { label: "Semantic skill parser", value: "Ready", tone: "text-cyan" },
  { label: "Recommendation layer", value: "Synced", tone: "text-indigo-300" },
  { label: "Encrypted workspace gate", value: "Active", tone: "text-emerald-300" },
];

const trustPoints = [
  "Role-aware dashboard routing",
  "Encrypted sign-in session UI",
  "Access patterns designed for AI portfolio demos",
];

function RoleCard({ role, selectedRole, onSelect }) {
  const Icon = role.icon;
  const isSelected = selectedRole === role.id;

  return (
    <button
      type="button"
      onClick={() => onSelect(role.id)}
      className={[
        "rounded-[28px] border p-4 text-left transition duration-300",
        isSelected
          ? "border-cyan/40 bg-white/[0.08] shadow-[0_0_0_1px_rgba(34,211,238,0.18)]"
          : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora/25 to-cyan/20 text-cyan">
          <Icon className="h-5 w-5" />
        </span>
        <span
          className={[
            "rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em]",
            isSelected ? "bg-cyan/[0.14] text-cyan" : "bg-white/[0.04] text-slate-400",
          ].join(" ")}
        >
          {role.badge}
        </span>
      </div>

      <h3 className="mt-4 text-base font-semibold text-white">{role.label}</h3>
      <p className="mt-2 text-sm text-slate-300">{role.title}</p>
    </button>
  );
}

export default function LoginPortal() {
  const [selectedRole, setSelectedRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);

  const activeRole = accessRoles.find((role) => role.id === selectedRole) ?? accessRoles[0];
  const ActiveRoleIcon = activeRole.icon;

  return (
    <section id="login" className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-hero-grid bg-[length:44px_44px] opacity-20" />
      <div className="absolute left-[-6%] top-0 h-72 w-72 rounded-full bg-aurora/[0.22] blur-[120px]" />
      <div className="absolute right-[-4%] top-[18%] h-80 w-80 rounded-full bg-cyan/[0.16] blur-[140px]" />
      <div className="absolute bottom-[-10%] left-[28%] h-72 w-72 rounded-full bg-indigo-500/[0.16] blur-[120px]" />

      {loginParticles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-white/40"
          style={{
            width: particle.width,
            height: particle.height,
            left: particle.left,
            top: particle.top,
          }}
          animate={{ y: [0, -18, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="glass-panel inline-flex items-center gap-3 self-start rounded-full px-4 py-2.5 sm:self-auto">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-aurora to-cyan text-white shadow-lg shadow-indigo-500/30">
              <Fingerprint className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Analyzer Access Portal</p>
              <p className="text-xs text-slate-400">Premium sign-in interface for the AI workspace</p>
            </div>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-200 transition hover:bg-white/[0.08]"
          >
            Back to top
          </a>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.03fr_0.97fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="flex flex-col"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.08] px-4 py-2 text-sm font-medium text-cyan">
              <ShieldCheck className="h-4 w-4" />
              Secure AI Workspace Entry
            </span>

            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Login that feels like the start of an
              <span className="bg-gradient-to-r from-cyan via-slate-100 to-aurora bg-clip-text text-transparent">
                {" "}
                intelligent product experience
              </span>
              .
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              This portal is designed for your final-year project showcase with a more distinctive interface than a
              standard sign-in form. It blends trust, product polish, and AI identity into one focused entry screen.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {accessRoles.map((role) => (
                <RoleCard
                  key={role.id}
                  role={role}
                  selectedRole={selectedRole}
                  onSelect={setSelectedRole}
                />
              ))}
            </div>

            <div className="mt-8 grid gap-4 xl:grid-cols-[0.56fr_0.44fr]">
              <RevealCard className="p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-cyan/75">Workspace Entry Sequence</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">Live access signals</h2>
                  </div>
                  <span className="rounded-full bg-emerald-400/[0.14] px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-emerald-300">
                    Protected
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  {liveSignals.map((signal, index) => (
                    <div key={signal.label} className="flex items-start gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.03] p-4">
                      <div className="flex flex-col items-center gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-aurora/25 to-cyan/20 text-sm font-semibold text-white">
                          {index + 1}
                        </span>
                        {index < liveSignals.length - 1 ? <span className="h-8 w-px bg-white/10" /> : null}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">{signal.label}</p>
                        <p className={`mt-1 text-sm ${signal.tone}`}>{signal.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-[28px] border border-white/10 bg-slate-950/[0.45] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-cyan/70">Active Route</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{activeRole.label}</h3>
                    </div>
                    <span className="rounded-full bg-cyan/[0.12] px-3 py-1 text-xs font-medium text-cyan">
                      {activeRole.insight}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{activeRole.description}</p>
                </div>
              </RevealCard>

              <RevealCard className="relative overflow-hidden p-6 sm:p-7">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_35%),radial-gradient(circle_at_bottom,rgba(109,94,252,0.16),transparent_35%)]" />
                <div className="relative">
                  <p className="text-sm uppercase tracking-[0.28em] text-cyan/75">Identity Orbit</p>
                  <h2 className="mt-3 text-2xl font-semibold text-white">Unique visual center</h2>

                  <div className="relative mx-auto mt-8 flex h-64 w-64 items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                      className="absolute h-64 w-64 rounded-full border border-cyan/20"
                    />
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                      className="absolute h-52 w-52 rounded-full border border-dashed border-white/[0.15]"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute h-40 w-40 rounded-full bg-gradient-to-br from-aurora/[0.24] to-cyan/[0.18] blur-2xl"
                    />

                    <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-cyan shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
                    <span className="absolute bottom-7 left-6 h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(110,231,183,0.8)]" />
                    <span className="absolute right-8 top-10 h-3 w-3 rounded-full bg-indigo-300 shadow-[0_0_18px_rgba(165,180,252,0.8)]" />

                    <div className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-white/[0.12] bg-slate-950/[0.72] shadow-soft">
                      <ActiveRoleIcon className="h-8 w-8 text-cyan" />
                      <p className="mt-3 text-xs uppercase tracking-[0.24em] text-slate-400">{activeRole.label}</p>
                      <p className="mt-1 text-sm font-medium text-white">Access Verified</p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-3">
                    {trustPoints.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200"
                      >
                        <BadgeCheck className="h-4 w-4 text-cyan" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealCard>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: "easeOut" }}
            className="flex"
          >
            <div className="glass-panel relative w-full overflow-hidden rounded-[34px] p-6 sm:p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(109,94,252,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.16),transparent_30%)]" />

              <div className="relative">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-cyan/75">Sign In</p>
                    <h2 className="mt-3 text-3xl font-semibold text-white">Enter your analyzer dashboard</h2>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
                      {activeRole.title}. Select a role, authenticate, and continue into the intelligent resume
                      analysis workspace.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-300/[0.15] bg-emerald-400/[0.12] px-4 py-3 text-sm text-emerald-200">
                    Secure session UI
                  </div>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {accessRoles.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={[
                        "rounded-2xl border px-4 py-3 text-sm font-medium transition",
                        selectedRole === role.id
                          ? "border-cyan/[0.35] bg-cyan/[0.12] text-white"
                          : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white",
                      ].join(" ")}
                    >
                      {role.label}
                    </button>
                  ))}
                </div>

                <form className="mt-8 space-y-5" onSubmit={(event) => event.preventDefault()}>
                  <div>
                    <label htmlFor="login-email" className="mb-3 block text-sm font-medium text-slate-200">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                      <input
                        id="login-email"
                        type="email"
                        defaultValue="moin.ml.project@example.com"
                        autoComplete="email"
                        className="w-full rounded-3xl border border-white/10 bg-slate-950/[0.58] py-4 pl-12 pr-4 text-sm text-slate-100 outline-none transition focus:border-cyan/[0.45]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="workspace-key" className="mb-3 block text-sm font-medium text-slate-200">
                      Workspace Key
                    </label>
                    <div className="relative">
                      <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                      <input
                        id="workspace-key"
                        type="text"
                        defaultValue="ML-ANALYZER-2026"
                        className="w-full rounded-3xl border border-white/10 bg-slate-950/[0.58] py-4 pl-12 pr-4 text-sm uppercase tracking-[0.18em] text-slate-100 outline-none transition focus:border-cyan/[0.45]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="login-password" className="mb-3 block text-sm font-medium text-slate-200">
                      Password
                    </label>
                    <div className="relative">
                      <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                      <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        defaultValue="ResumeAnalyzer@2026"
                        autoComplete="current-password"
                        className="w-full rounded-3xl border border-white/10 bg-slate-950/[0.58] py-4 pl-12 pr-14 text-sm text-slate-100 outline-none transition focus:border-cyan/[0.45]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((current) => !current)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between">
                    <label className="inline-flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-white/20 bg-transparent accent-cyan" />
                      Remember this device
                    </label>
                    <button type="button" className="text-left text-cyan transition hover:text-white sm:text-right">
                      Forgot password?
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-aurora via-indigo-500 to-cyan px-6 py-4 text-sm font-medium text-white shadow-glow transition hover:scale-[1.01]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Sign in as {activeRole.label}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <div className="my-7 flex items-center gap-3">
                  <div className="h-px flex-1 bg-white/10" />
                  <span className="text-xs uppercase tracking-[0.24em] text-slate-500">or continue with</span>
                  <div className="h-px flex-1 bg-white/10" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07]"
                  >
                    <Github className="h-4 w-4" />
                    Continue with GitHub
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07]"
                  >
                    <Linkedin className="h-4 w-4" />
                    Continue with LinkedIn
                  </button>
                </div>

                <div className="mt-7 rounded-[28px] border border-white/10 bg-slate-950/[0.42] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-cyan/70">Active Experience</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{activeRole.title}</h3>
                    </div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora/25 to-cyan/20 text-cyan">
                      <ActiveRoleIcon className="h-5 w-5" />
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{activeRole.description}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
