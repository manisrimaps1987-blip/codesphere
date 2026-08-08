import React from 'react';
import { ShieldCheck, AlertTriangle, Key, Lock, CheckCircle2, Shield } from 'lucide-react';
import { SecurityReport } from '../types';

interface SecurityViewProps {
  security: SecurityReport;
}

export const SecurityView: React.FC<SecurityViewProps> = ({ security }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto font-mono">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" />
          <span>Security Center</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 font-sans">
          Guardian Agent continuously audits codebase for hardcoded secrets, injection vectors, unthrottled API endpoints, and dependency vulnerabilities.
        </p>
      </div>

      {/* Score Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl flex items-center justify-between shadow-xl">
        <div>
          <span className="text-xs text-slate-400 block uppercase">Project Security Rating</span>
          <h2 className="text-3xl font-extrabold text-white mt-1">
            <span className="text-emerald-400">{security.score}</span> / 100
          </h2>
          <span className="text-xs text-emerald-400 flex items-center space-x-1 mt-1 font-sans">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Zero hardcoded secrets detected in frontend bundles</span>
          </span>
        </div>

        <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
          <Shield className="w-10 h-10 text-emerald-400" />
        </div>
      </div>

      {/* Vulnerabilities Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-white">Vulnerability Audit Findings</h3>

        <div className="space-y-3 text-xs">
          {security.vulnerabilities.map((v) => (
            <div key={v.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>{v.title}</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold text-[10px]">
                  {v.severity}
                </span>
              </div>
              <p className="text-slate-400 font-sans">{v.description}</p>
              <div className="p-2.5 bg-slate-900 rounded-xl text-cyan-300">
                <span>Recommendation: {v.recommendation}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
