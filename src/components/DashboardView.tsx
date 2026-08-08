import React from 'react';
import {
  Sparkles,
  FolderGit2,
  CheckCircle2,
  TestTube2,
  Bug,
  Rocket,
  Zap,
  TrendingUp,
  ArrowRight,
  Play,
  PlusCircle,
  Brain,
  ShieldAlert,
} from 'lucide-react';
import { Project, Agent } from '../types';

interface DashboardViewProps {
  projects: Project[];
  agents: Agent[];
  onSelectProject: (project: Project) => void;
  onNewProject: () => void;
  onRunDemo: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  projects,
  agents,
  onSelectProject,
  onNewProject,
  onRunDemo,
}) => {
  const activeProjectsCount = projects.length;
  const tasksCompleted = projects.reduce(
    (acc, p) => acc + p.tasks.filter((t) => t.phase === 'Completed').length,
    0
  );
  const testsPassed = projects.reduce(
    (acc, p) => acc + p.tests.filter((t) => t.status === 'Passed').length,
    0
  );
  const bugsFixed = projects.reduce(
    (acc, p) => acc + p.bugs.filter((b) => b.status === 'Resolved').length,
    0
  );
  const totalDeployments = projects.filter((p) => p.progressPercentage >= 80).length;
  const totalActions = projects.reduce((acc, p) => acc + p.actions.length, 12);

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Top Banner Hero */}
      <div className="relative bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800/80 rounded-3xl p-6 sm:p-8 overflow-hidden shadow-2xl">
        <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>Autonomous AI Software Engineer</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
              Give CodeSphere a goal. <br />
              It plans, builds, tests, fixes & deploys.
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              No manual step prompting required. CodeSphere handles full development cycles autonomously.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={onNewProject}
              className="px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-sm rounded-2xl shadow-xl shadow-indigo-500/20 flex items-center space-x-2 transition-all hover:scale-105"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Start Autonomous Build</span>
            </button>
            <button
              onClick={onRunDemo}
              className="px-5 py-3.5 bg-slate-900/90 border border-slate-700 hover:bg-slate-800 text-cyan-400 font-bold text-sm rounded-2xl flex items-center space-x-2 transition-all"
            >
              <Play className="w-4 h-4 fill-cyan-400" />
              <span>Run Competition Demo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-7 gap-4">
        {[
          { label: 'Active Projects', value: activeProjectsCount, icon: FolderGit2, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Tasks Completed', value: tasksCompleted, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Tests Passed', value: testsPassed, icon: TestTube2, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
          { label: 'Bugs Auto-Fixed', value: bugsFixed, icon: Bug, color: 'text-rose-400', bg: 'bg-rose-500/10' },
          { label: 'Deployments', value: totalDeployments, icon: Rocket, color: 'text-purple-400', bg: 'bg-purple-500/10' },
          { label: 'AI Actions', value: totalActions, icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Success Rate', value: '98.4%', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        ].map((card) => {
          const CardIcon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-slate-900/70 border border-slate-800 p-4 rounded-2xl flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-slate-400">{card.label}</span>
                <div className={`p-1.5 rounded-lg ${card.bg}`}>
                  <CardIcon className={`w-4 h-4 ${card.color}`} />
                </div>
              </div>
              <span className="text-xl sm:text-2xl font-bold font-mono text-white tracking-tight">
                {card.value}
              </span>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Active Projects & Multi-Agent Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Projects List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white font-mono flex items-center space-x-2">
              <FolderGit2 className="w-5 h-5 text-indigo-400" />
              <span>Active Autonomous Projects</span>
            </h2>
            <button
              onClick={onNewProject}
              className="text-xs text-indigo-400 hover:text-indigo-300 font-medium flex items-center space-x-1"
            >
              <span>Create New Goal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {projects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => onSelectProject(proj)}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 p-5 rounded-2xl transition-all cursor-pointer group shadow-lg"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors font-mono">
                        {proj.name}
                      </h3>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {proj.complexity}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1">{proj.goalDescription}</p>
                  </div>
                  <span className="text-xs font-mono font-semibold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20">
                    {proj.progressPercentage}% Complete
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden mb-4">
                  <div
                    className="bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 h-full transition-all duration-500"
                    style={{ width: `${proj.progressPercentage}%` }}
                  />
                </div>

                {/* Task Metrics */}
                <div className="grid grid-cols-4 gap-2 text-[11px] font-mono bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                  <div className="text-center">
                    <span className="text-slate-500 block">Tasks</span>
                    <span className="text-slate-200 font-bold">{proj.tasks.length}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-slate-500 block">Tests</span>
                    <span className="text-emerald-400 font-bold">
                      {proj.tests.filter((t) => t.status === 'Passed').length}/{proj.tests.length}
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="text-slate-500 block">Bugs Fixed</span>
                    <span className="text-rose-400 font-bold">{proj.bugs.length}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-slate-500 block">Security</span>
                    <span className="text-cyan-400 font-bold">{proj.security.score}/100</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-Agent System Live Roster */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white font-mono flex items-center space-x-2">
            <Brain className="w-5 h-5 text-cyan-400" />
            <span>Autonomous Agents</span>
          </h2>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs"
              >
                <div className="flex items-center space-x-2.5">
                  <span className="text-lg">{agent.avatar}</span>
                  <div>
                    <span className="font-bold text-slate-200 block">{agent.role} Agent</span>
                    <span className="text-[10px] text-slate-400 truncate max-w-[150px] block">
                      {agent.thoughtProcess}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                    agent.status === 'Working'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse'
                      : agent.status === 'Completed'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {agent.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
