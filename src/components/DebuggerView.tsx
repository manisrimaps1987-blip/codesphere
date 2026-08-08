import React from 'react';
import { Bug, CheckCircle2, AlertTriangle, ArrowDown, FileCode, Play, Sparkles, RefreshCcw } from 'lucide-react';
import { BugReport } from '../types';

interface DebuggerViewProps {
  bugs: BugReport[];
  onRerunFixLoop: () => void;
}

export const DebuggerView: React.FC<DebuggerViewProps> = ({ bugs, onRerunFixLoop }) => {
  const steps = [
    { title: '1. Test Failure Detected', desc: 'TypeError: Cannot read properties of undefined in App.tsx', status: 'done' },
    { title: '2. Error Stack Log Analyzed', desc: 'Debugger Agent parsed stack trace line 12:44', status: 'done' },
    { title: '3. Root Cause Identified', desc: 'Missing nullish fallback for async API response payload', status: 'done' },
    { title: '4. Surgical Fix Generated', desc: 'Added optional chaining data.tasks ?? []', status: 'done' },
    { title: '5. Fix Applied to Workspace', desc: 'Modified /src/App.tsx line 12', status: 'done' },
    { title: '6. Test Suite Rerun', desc: 'Dashboard render test passed in 180ms ✓', status: 'done' },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-mono text-white flex items-center space-x-2">
            <Bug className="w-6 h-6 text-rose-400" />
            <span>Self-Debugging Engine</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            CodeSphere detects test failures, reads stack traces, generates patches, and retests automatically without human intervention.
          </p>
        </div>

        <button
          onClick={onRerunFixLoop}
          className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg flex items-center space-x-2 transition-all shrink-0"
        >
          <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" />
          <span>Re-Simulate Self-Fix Loop</span>
        </button>
      </div>

      {/* Autonomous Debug Timeline */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
        <h3 className="text-sm font-bold text-white font-mono flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Autonomous Healing Loop Timeline</span>
        </h3>

        <div className="space-y-4 relative">
          {steps.map((step, index) => (
            <div key={step.title} className="flex items-start space-x-4 relative">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="flex-1 bg-slate-950/80 border border-slate-800 p-3.5 rounded-2xl">
                <h4 className="text-xs font-bold text-slate-100 font-mono">{step.title}</h4>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bug Log Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-white font-mono">Resolved Bugs & Patches</h3>
        <div className="space-y-3 font-mono text-xs">
          {bugs.map((b) => (
            <div key={b.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">{b.title}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-semibold text-[10px]">
                  {b.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-sans">{b.rootCauseAnalysis}</p>
              <div className="p-2.5 bg-slate-900 rounded-xl text-emerald-300 text-[11px]">
                <span>Fix: {b.proposedFix}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
