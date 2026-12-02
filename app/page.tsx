import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileCheck2,
  FolderGit2,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { CareerosLogo } from "@/components/brand/CareerosLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  BuildingBlocksSection,
  HeroSystemPreview,
  LandingAgentCardPreview,
  LandingInteractiveGraph,
} from "@/components/landing/LandingSystemPreview";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050814] bg-careeros-radial text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#050814]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg">
            <CareerosLogo showSubtitle />
          </Link>
          <nav aria-label="Landing navigation" className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#problem" className="hover:text-white transition-colors">Problem</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">Building Blocks</a>
            <a href="#career-graph" className="hover:text-white transition-colors">Career Graph</a>
            <a href="#agent" className="hover:text-white transition-colors">AI Agent</a>
            <Link href="/dashboard" className="text-cyan-300 hover:text-cyan-200 font-medium">
              Live Demo
            </Link>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/onboarding">
              <Button size="sm">
                Build My CareerOS
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden border-b border-slate-800/60 bg-careeros-grid">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-200">
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                CareerOS • AI-Powered Career Operating System
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                From career confusion to{" "}
                <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
                  career clarity.
                </span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-slate-300 leading-relaxed">
                Your skills, learning, projects, opportunities, applications and career
                decisions — connected in one intelligent system.
              </p>
              <p className="text-sm font-medium text-cyan-300/90">
                One profile. One roadmap. One intelligent career system.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/onboarding">
                  <Button size="lg">
                    Build My CareerOS
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button variant="secondary" size="lg">
                    See How It Works
                  </Button>
                </a>
                <Link href="/dashboard">
                  <Button variant="outline" size="lg">
                    Explore Demo OS
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 max-w-lg">
                <div>
                  <p className="text-xs text-slate-400">Question 1</p>
                  <p className="text-sm font-semibold text-white">Where am I?</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Question 2</p>
                  <p className="text-sm font-semibold text-white">Where am I going?</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Question 3</p>
                  <p className="text-sm font-semibold text-cyan-300">What should I do next?</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroSystemPreview />
            </div>
          </div>
        </section>

        {/* 2. The Career Problem */}
        <section id="problem" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge variant="neutral">The Career Problem</Badge>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
              Students don&apos;t fail from lack of effort. They drown in disconnected tools.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400">
              Tutorials live in one tab, resumes in another, job boards in a third, and generic
              chatbots have zero awareness of what you have already built.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Static Job Portals",
                desc: "List hundreds of roles without showing why you fit, what is missing, or how to bridge the gap.",
              },
              {
                title: "Isolated Resume Builders",
                desc: "Format text without connecting to your real projects, skill proficiency, or target role requirements.",
              },
              {
                title: "Endless Course Lists",
                desc: "Recommend content without explaining why a topic matters for your next milestone or interview.",
              },
              {
                title: "Context-Blind Chatbots",
                desc: "Give generic advice because they cannot inspect your roadmap, deadlines, or portfolio depth.",
              },
            ].map((item) => (
              <Card key={item.title} className="bg-[#080d1c]">
                <CardContent className="p-5 space-y-2">
                  <p className="text-sm font-semibold text-rose-300">{item.title}</p>
                  <p className="text-xs leading-relaxed text-slate-400">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* 3. CareerOS Solution */}
        <section className="border-y border-slate-800/70 bg-[#070b18]/80">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <Badge variant="cyan">The CareerOS Solution</Badge>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  One central Career Profile driving every decision.
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Change your target role from <span className="text-white font-medium">Software Engineer</span> to{" "}
                  <span className="text-cyan-300 font-medium">AI Engineer</span> and CareerOS
                  immediately recalculates your skill gaps, roadmap nodes, learning path,
                  project upgrades, opportunity match scores, and interview questions.
                </p>
              </div>
              <div className="lg:col-span-7 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    step: "Where am I?",
                    detail: "Audits verified skills, projects, resume strength, and readiness score.",
                  },
                  {
                    step: "Where am I going?",
                    detail: "Maps target roles, companies, and interactive milestone dependencies.",
                  },
                  {
                    step: "What should I do next?",
                    detail: "Converts your live state into prioritized, time-boxed actions.",
                  },
                ].map((q) => (
                  <Card key={q.step} className="border-indigo-500/20 bg-[#0b1126]">
                    <CardContent className="p-5 space-y-2">
                      <p className="text-sm font-semibold text-white">{q.step}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{q.detail}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Eight Connected Building Blocks */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <Badge>System Architecture</Badge>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
                Eight connected building blocks
              </h2>
              <p className="mt-2 text-sm text-slate-400 max-w-2xl">
                Every module reads from and writes back to the same student Career Profile.
              </p>
            </div>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Launch Command Center
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
          <BuildingBlocksSection />
        </section>

        {/* 5. Career Graph & 6. AI Career Agent */}
        <section id="career-graph" className="border-y border-slate-800/70 bg-[#070b18]/70">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <Badge variant="violet">5 • Career Graph</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                See your entire career system in one living graph
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                With you at the center, CareerOS links your skills, projects, certifications,
                learning progress, roadmap stages, opportunities, applications, and interviews
                so nothing evolves in isolation.
              </p>
              <Link href="/roadmap" className="inline-block pt-2">
                <Button variant="secondary" size="sm">
                  Inspect Interactive Career Graph
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
            <div className="lg:col-span-7">
              <LandingInteractiveGraph />
            </div>
          </div>

          <div id="agent" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <LandingAgentCardPreview />
            </div>
            <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
              <Badge variant="cyan">6 • AI Career Agent</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                An agent that executes with you, not a passive FAQ bot
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Ask how to spend three hours today and the agent inspects your target role,
                skill gaps, unfinished roadmap nodes, project weaknesses, and upcoming
                application deadlines to produce executable action cards.
              </p>
              <Link href="/career-agent" className="inline-block pt-2">
                <Button size="sm">
                  Open AI Career Agent
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* 7, 8, 9, 10, 11 Deep-Dive Feature Grid */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge>Connected Intelligence</Badge>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
              Every step compounds into measurable readiness
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* 7. Career Readiness */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="cyan">7 • Career Readiness</Badge>
                  <span className="text-[11px] text-slate-400">
                    AI-assisted progress indicator
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Transparent Readiness Heuristic
                </h3>
                <p className="text-xs text-slate-400">
                  Deterministic weighted progress across Skills (25%), Projects (20%),
                  Learning (15%), Applications (15%), Interview Prep (15%), and Professional Identity (10%).
                </p>
                <div className="space-y-2.5 pt-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Demo Profile Readiness</span>
                    <span className="font-semibold text-white">68%</span>
                  </div>
                  <Progress value={68} />
                </div>
              </CardContent>
            </Card>

            {/* 8. Personalized Roadmap */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge>8 • Personalized Roadmap</Badge>
                  <GitBranch className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Interactive Milestone Pipeline
                </h3>
                <p className="text-xs text-slate-400">
                  Click any node from Programming and DSA to System Design to inspect current vs.
                  target proficiency, why it matters, resources, projects, and practice questions.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Programming ✓", "DSA • Active", "Web Dev ✓", "Databases ✓", "System Design", "Interviews"].map(
                    (node) => (
                      <span
                        key={node}
                        className="rounded-lg border border-slate-700/70 bg-[#070b18] px-2.5 py-1 text-xs text-slate-200"
                      >
                        {node}
                      </span>
                    )
                  )}
                </div>
              </CardContent>
            </Card>

            {/* 9. Opportunity Matching */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="success">9 • Opportunity Matching</Badge>
                  <Target className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Explainable Role & Hackathon Fit
                </h3>
                <p className="text-xs text-slate-400">
                  Every demo opportunity breaks down matched skills, missing skills, why it fits,
                  and a tailored preparation plan before you apply.
                </p>
                <div className="rounded-xl border border-slate-800 bg-[#070b18] p-3.5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">Software Engineer Intern</p>
                    <p className="text-xs text-slate-400">Matched: Java, DSA, Git • Missing: Adv. Algorithms</p>
                  </div>
                  <Badge variant="cyan">87% Match</Badge>
                </div>
              </CardContent>
            </Card>

            {/* 10. Project Intelligence */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="violet">10 • Project Intelligence</Badge>
                  <FolderGit2 className="h-4 w-4 text-violet-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Turn student builds into engineering proof
                </h3>
                <p className="text-xs text-slate-400">
                  Evaluates Technical Depth, Resume Value, Portfolio Value, and Interview Value — then
                  generates upgrade plans, README drafts, and project interview questions.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center">
                  {[
                    { k: "Tech Depth", v: "84" },
                    { k: "Resume", v: "79" },
                    { k: "Portfolio", v: "82" },
                    { k: "Interview", v: "86" },
                  ].map((m) => (
                    <div key={m.k} className="rounded-xl border border-slate-800 bg-[#070b18] p-2">
                      <p className="text-[10px] text-slate-400">{m.k}</p>
                      <p className="text-sm font-bold text-white">{m.v}/100</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 11. Professional Identity */}
          <Card className="border-indigo-500/20 bg-gradient-to-r from-[#0a1024] to-[#0d132b]">
            <CardContent className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <Badge>11 • Professional Identity</Badge>
                  <FileCheck2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Present verified work with clarity and confidence
                </h3>
                <p className="text-sm text-slate-300">
                  Generate cohesive headlines, About sections, resume summaries, LinkedIn bios,
                  and quantified project bullets backed by a transparent Identity Strength breakdown.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 shrink-0">
                <div className="rounded-2xl border border-slate-700/70 bg-[#060a17] px-5 py-3">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Identity Strength
                  </p>
                  <p className="text-2xl font-bold text-cyan-300">81 / 100</p>
                </div>
                <Link href="/identity">
                  <Button variant="secondary">
                    Open Identity Studio
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 12. Final CTA */}
        <section className="border-t border-slate-800/80 bg-[#070b18]">
          <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Ready for your 3-minute walkthrough
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Transform career confusion into career clarity.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
              Start fresh with the 5-step onboarding wizard or step straight into the
              pre-populated demo profile for Bhavya Sri.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/onboarding">
                <Button size="lg">
                  Build My CareerOS
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Open Demo Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#050814]">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-8 sm:px-6 lg:px-8 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <CareerosLogo size="sm" />
            <span>AI-Powered Career Operating System</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              Built with Next.js, Supabase &amp; Gemini
            </span>
            <span>ACE Engineering College, Hyderabad • Dec 4, 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
