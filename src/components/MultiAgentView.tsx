import React from 'react';
import { Users, Bot, Brain, CheckCircle2, Cpu, Zap } from 'lucide-react';
import { Agent } from '../types';

interface MultiAgentViewProps {
  agents: Agent[];
}

export const MultiAgentView: React.FC<MultiAgentViewProps> = ({ agents }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto font-mono">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Users className="w-6 h-6 text-indigo-400" />
          <span>Multi-Agent Activity Center</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 font-sans">
          CodeSphere uses 9 specialized AI agents operating collaboratively across architecture, coding, testing, debugging, and deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-3 shadow-lg hover:border-slate-700 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{agent.avatar}</span>
                <div>
                  <h3 className="text-sm font-bold text-white">{agent.role} Agent</h3>
                  <span className="text-[10px] text-slate-400">{agent.name}</span>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  agent.status === 'Working'
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse'
                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}
              >
                {agent.status}
              </span>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 font-sans">
              <span className="text-cyan-400 font-mono font-bold block mb-1">Active Thought:</span>
              <p className="text-slate-400 leading-relaxed text-[11px]">{agent.thoughtProcess}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
