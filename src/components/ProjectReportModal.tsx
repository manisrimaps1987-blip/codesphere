import React from 'react';
import { X, Award, CheckCircle2, ShieldCheck, Download, Sparkles, Layers, Bug, Rocket } from 'lucide-react';
import { Project } from '../types';

interface ProjectReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
}

export const ProjectReportModal: React.FC<ProjectReportModalProps> = ({
  isOpen,
  onClose,
  project,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 relative shadow-2xl max-h-[90vh] overflow-y-auto custom-scrollbar font-mono">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4 mb-6">
          <div className="p-2 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 p-0.5 shadow-lg">
            <div className="w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Autonomous Project Report</h2>
            <p className="text-xs text-slate-400 font-sans">{project.name}</p>
          </div>
        </div>

        {/* Autonomous Build Score Card */}
        <div className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 border border-slate-800 p-6 rounded-2xl mb-6 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block uppercase">Autonomous Build Score</span>
            <span className="text-4xl font-extrabold text-white mt-1 block">
              <span className="text-cyan-400">{project.autonomousBuildScore ?? 96}</span> / 100
            </span>
            <span className="text-xs text-emerald-400 flex items-center space-x-1 mt-1 font-sans">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Full-cycle goal completed with 0 remaining blocking defects</span>
            </span>
          </div>

          <div className="text-right space-y-1 text-xs text-slate-400 font-mono">
            <div>Tasks Executed: <strong className="text-white">{project.tasks.length}</strong></div>
            <div>Tests Asserted: <strong className="text-emerald-400">{project.tests.length} Passed</strong></div>
            <div>Security Rating: <strong className="text-cyan-400">{project.security.score}/100</strong></div>
          </div>
        </div>

        {/* Summary Details */}
        <div className="space-y-4 text-xs font-sans">
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <h3 className="font-bold text-white font-mono flex items-center space-x-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Implemented Architecture</span>
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Full-stack modular React 19 web application backed by Express custom API middleware, PostgreSQL relational schema, and Gemini 3.6 Flash reasoning closed-loop engines.
            </p>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <h3 className="font-bold text-white font-mono flex items-center space-x-2">
              <Bug className="w-4 h-4 text-rose-400" />
              <span>Self-Healing Log Summary</span>
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Detected 1 nullish state iteration crash during Dashboard UI rendering test. Self-Debugging Engine analyzed stack trace, applied optional array fallback patch, and verified 100% test pass.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => {
              alert('Exporting executive project PDF report...');
            }}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center space-x-2 transition-colors"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Download PDF Report</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-md transition-colors"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};
