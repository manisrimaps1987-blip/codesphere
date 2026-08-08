import React from 'react';
import { Brain, CheckCircle2, ArrowRight, Zap, Target, Layers } from 'lucide-react';
import { AgentAction } from '../types';

interface DecisionCenterViewProps {
  actions: AgentAction[];
}

export const DecisionCenterView: React.FC<DecisionCenterViewProps> = ({ actions }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto font-mono">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Brain className="w-6 h-6 text-cyan-400" />
          <span>AI Decision Center</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 font-sans">
          Demonstrates CodeSphere autonomously determining objectives, reasoning through options, and executing next software engineering actions.
        </p>
      </div>

      {/* Active Objective Summary Card */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 uppercase tracking-wider">Current Objective</span>
          <span className="text-emerald-400 flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Autonomous Loop Active</span>
          </span>
        </div>
        <h2 className="text-lg font-bold text-white">Implement User Authentication & Focus Analytics API</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
          <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-slate-500 block mb-1">SELECTED AI ACTION</span>
            <span className="text-cyan-300 font-bold">Create JWT Authentication Router</span>
          </div>
          <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-slate-500 block mb-1">REASONING</span>
            <span className="text-slate-200">Auth middleware is required dependency for Dashboard metrics</span>
          </div>
          <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800">
            <span className="text-slate-500 block mb-1">NEXT ACTION</span>
            <span className="text-indigo-400 font-bold">Generate password hash verification test</span>
          </div>
        </div>
      </div>

      {/* Decision Log Feed */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-white">Autonomous Decision Log</h3>
        <div className="space-y-3 text-xs">
          {actions.map((act) => (
            <div key={act.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-indigo-400 font-bold">{act.agentRole} Agent</span>
                <span className="text-slate-500">{act.timestamp}</span>
              </div>
              <p className="text-slate-200 font-bold">{act.objective}</p>
              <div className="text-slate-400 font-sans leading-relaxed">
                <strong className="text-slate-300">Reason:</strong> {act.reasoning}
              </div>
              <div className="p-2.5 bg-slate-900 rounded-xl text-emerald-300 flex items-center justify-between">
                <span>Result: {act.actualResult}</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
