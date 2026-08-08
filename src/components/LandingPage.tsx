import React from 'react';
import {
  Sparkles,
  Play,
  ArrowRight,
  Bot,
  Brain,
  Code2,
  TestTube2,
  Bug,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Layers,
  Zap,
} from 'lucide-react';

interface LandingPageProps {
  onStartBuilding: () => void;
  onWatchDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartBuilding,
  onWatchDemo,
}) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      {/* Background Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-indigo-900/30 via-cyan-900/10 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center relative">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono font-medium text-cyan-400 mb-8 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-400" />
          <span>The Autonomous AI Software Engineer</span>
          <span className="text-slate-600">|</span>
          <span className="text-indigo-400">Next-Gen Agentic Engine</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 font-mono leading-tight">
          CodeSphere <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
            Your Autonomous AI Software Engineer
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed mb-10 font-sans font-light">
          “Give CodeSphere an idea. It plans the architecture, writes the code, tests it, fixes errors, improves the project, and prepares it for deployment.”
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={onStartBuilding}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white font-semibold text-base rounded-2xl shadow-xl shadow-indigo-600/30 hover:shadow-cyan-500/40 hover:scale-105 transition-all flex items-center justify-center space-x-3 group"
          >
            <span>Start Building</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onWatchDemo}
            className="w-full sm:w-auto px-8 py-4 bg-slate-900/90 border border-slate-800 text-slate-200 font-semibold text-base rounded-2xl hover:bg-slate-800/80 hover:text-white transition-all flex items-center justify-center space-x-3 group"
          >
            <Play className="w-5 h-5 text-cyan-400 fill-cyan-400/20 group-hover:scale-110 transition-transform" />
            <span>Watch Autonomous Demo</span>
          </button>
        </div>

        {/* Visual Animated Lifecycle Flow */}
        <div className="max-w-5xl mx-auto bg-slate-900/70 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          <div className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-6 flex items-center justify-between border-b border-slate-800 pb-4">
            <span className="flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>AUTONOMOUS AGENT WORKFLOW ENGINE</span>
            </span>
            <span className="text-emerald-400 flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Self-Loop Active</span>
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 sm:gap-4 relative">
            {[
              { label: '1. User Idea', icon: Brain, color: 'from-purple-500 to-indigo-500', desc: 'Goal & Specs' },
              { label: '2. AI Planning', icon: Layers, color: 'from-blue-500 to-cyan-500', desc: 'Architecture & Tasks' },
              { label: '3. Coding', icon: Code2, color: 'from-cyan-500 to-emerald-500', desc: 'Full-Stack Code' },
              { label: '4. Testing', icon: TestTube2, color: 'from-emerald-500 to-yellow-500', desc: 'Auto Assertions' },
              { label: '5. Self-Fixing', icon: Bug, color: 'from-yellow-500 to-rose-500', desc: 'Diagnosis & Fix' },
              { label: '6. Deployment', icon: Rocket, color: 'from-rose-500 to-purple-500', desc: 'Live Cloud Run' },
            ].map((step, index) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.label}
                  className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-4 flex flex-col items-center text-center relative group hover:border-cyan-500/50 transition-all hover:-translate-y-1"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${step.color} p-0.5 mb-3 shadow-md`}>
                    <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                      <StepIcon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <span className="text-xs font-bold text-slate-200 font-mono mb-1">{step.label}</span>
                  <span className="text-[10px] text-slate-400">{step.desc}</span>
                </div>
              );
            })}
          </div>

          {/* Self-Correction Loop Banner */}
          <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>
                <strong className="text-slate-200">Autonomous Closed Loop:</strong> CodeSphere detects test failures, reads stack traces, applies patches, and reruns tests until 100% pass.
              </span>
            </div>
            <button
              onClick={onWatchDemo}
              className="text-cyan-400 font-mono font-medium hover:underline flex items-center space-x-1 shrink-0"
            >
              <span>See Debugger in Action</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold font-mono text-white mb-3">
            Not A Chatbot. An Autonomous Engineer.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            CodeSphere makes independent decisions, executes code in controlled environments, recovers from failures, and produces production-ready software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4">
              <Brain className="w-5 h-5 text-indigo-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 font-mono">Autonomous Decision Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Maintains project memory across iterations, evaluates next logical tasks based on state, dependencies, and previous failures.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-4">
              <Bug className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 font-mono">Self-Debugging & Repair</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Intelligently diagnoses failing tests, inspects relevant code files, applies surgical patches, and verifies fixes automatically.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 font-mono">Security & Human Control</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Audits code for vulnerabilities and hardcoded secrets. Adjustable autonomy levels (Assist, Supervised, Autonomous) with human gate approval for production.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
