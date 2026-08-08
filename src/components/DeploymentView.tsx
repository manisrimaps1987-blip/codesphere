import React, { useState } from 'react';
import { Rocket, Github, CheckCircle2, ShieldAlert, GitBranch, GitPullRequest, ArrowRight } from 'lucide-react';

export const DeploymentView: React.FC = () => {
  const [repoConnected, setRepoConnected] = useState(true);
  const [deployStatus, setDeployStatus] = useState<'Idle' | 'Building' | 'Testing' | 'Deployed'>('Deployed');

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto font-mono">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Rocket className="w-6 h-6 text-purple-400" />
          <span>Deployment & GitHub Integration</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1 font-sans">
          Deployments follow a strict pipeline: Build ➔ Integration Test ➔ Security Scan ➔ Package Container ➔ Deploy. Production deployment requires human confirmation.
        </p>
      </div>

      {/* Deployment Pipeline Status */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white">Live Cloud Run Deployment Status</h2>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
            Status: {deployStatus}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
          {[
            { step: '1. Build', status: 'Passed' },
            { step: '2. Tests', status: 'Passed' },
            { step: '3. Security', status: 'Passed' },
            { step: '4. Container', status: 'Passed' },
            { step: '5. Cloud Run', status: 'Live' },
          ].map((s) => (
            <div key={s.step} className="p-3 bg-slate-950 rounded-2xl border border-slate-800 text-center">
              <span className="text-slate-400 block mb-1">{s.step}</span>
              <span className="text-emerald-400 font-bold">{s.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* GitHub Integration UI */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Github className="w-4 h-4 text-white" />
            <span>GitHub Repository Synchronization</span>
          </h3>
          <span className="text-xs text-emerald-400 font-bold">Connected (@codesphere-ai/app)</span>
        </div>

        <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400 flex items-center space-x-1.5">
              <GitBranch className="w-3.5 h-3.5 text-indigo-400" />
              <span>Current Branch: main</span>
            </span>
            <span className="text-slate-500">Last commit 2m ago</span>
          </div>
          <p className="text-slate-200">
            Commit: <code className="text-cyan-300">a94f1c8</code> — "feat(autonomous): applied nullish guard to study tasks API state"
          </p>
        </div>
      </div>
    </div>
  );
};
