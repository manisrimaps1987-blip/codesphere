import React from 'react';
import { BrainCircuit, BookOpen, CheckCircle2, AlertOctagon, Sparkles } from 'lucide-react';
import { ProjectMemory } from '../types';

interface MemoryViewProps {
  memory: ProjectMemory;
}

export const MemoryView: React.FC<MemoryViewProps> = ({ memory }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto font-mono">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <BrainCircuit className="w-6 h-6 text-purple-400" />
          <span>Project Memory</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 font-sans">
          CodeSphere retains long-term memory across iterations: architecture decisions, past error signatures, successful fixes, and user preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Memory Section 1: Architecture & Requirements */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-3 shadow-lg">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <span>Architecture Decisions & Requirements</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-300 font-sans">
            {memory.architectureDecisions.map((dec, i) => (
              <li key={i} className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>{dec}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Memory Section 2: Lessons Learned & Past Errors */}
        <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-3 shadow-lg">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <AlertOctagon className="w-4 h-4 text-rose-400" />
            <span>Lessons Learned & Past Fix Signatures</span>
          </h3>
          <ul className="space-y-2 text-xs text-slate-300 font-sans">
            {memory.successfulFixes.map((fix, i) => (
              <li key={i} className="p-2.5 bg-slate-950 rounded-xl border border-slate-800 flex items-start space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{fix}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
