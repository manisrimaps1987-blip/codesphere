import React, { useState } from 'react';
import {
  ExternalLink,
  Code2,
  Terminal,
  TestTube2,
  Activity,
  Globe,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { Project } from '../types';

interface ProjectPreviewViewProps {
  project: Project;
}

export const ProjectPreviewView: React.FC<ProjectPreviewViewProps> = ({ project }) => {
  const [tab, setTab] = useState<'preview' | 'code' | 'console' | 'tests' | 'network'>('preview');

  return (
    <div className="h-[calc(100vh-61px)] flex flex-col bg-slate-950 text-slate-100 font-mono">
      {/* Top Header Controls */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <Globe className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-white">{project.name} — Live Preview</span>
        </div>

        {/* Subtabs */}
        <div className="flex items-center space-x-1 bg-slate-950 border border-slate-800 p-1 rounded-xl">
          {(['preview', 'code', 'console', 'tests', 'network'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-all ${
                tab === t ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Action button */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg flex items-center space-x-1.5 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
          <span>Open in New Tab</span>
        </a>
      </div>

      {/* Main Container */}
      <div className="flex-1 bg-slate-950 p-4 overflow-hidden">
        {tab === 'preview' ? (
          <div className="w-full h-full bg-slate-900 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between shadow-2xl relative">
            {/* Live Generated App Simulation Stage */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-white font-mono">Student Focus & Productivity AI Hub</h2>
                  <p className="text-xs text-slate-400">Autonomous App Instance Running on Port 3000</p>
                </div>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold rounded-full">
                  Status: Healthy
                </span>
              </div>

              {/* Live Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Focus Time Today</span>
                  <span className="text-2xl font-bold text-cyan-400 mt-1 block">120 mins</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Tasks Completed</span>
                  <span className="text-2xl font-bold text-emerald-400 mt-1 block">7 / 8</span>
                </div>
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800">
                  <span className="text-xs text-slate-400 block">Productivity Score</span>
                  <span className="text-2xl font-bold text-indigo-400 mt-1 block">94 / 100</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 text-center font-mono">
              Live Preview synchronized with CodeSphere Autonomous Agent Engine.
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 font-mono text-xs text-slate-300 h-full overflow-y-auto">
            <span className="text-cyan-400 font-bold block mb-2">[Inspector Log]</span>
            <p>200 GET /api/planner/schedule (24ms)</p>
            <p>200 GET /api/health (2ms)</p>
            <p className="text-emerald-400">WS Connection Established: Live telemetry channel active</p>
          </div>
        )}
      </div>
    </div>
  );
};
