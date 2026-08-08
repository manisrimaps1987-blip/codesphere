import React, { useState } from 'react';
import { TestTube2, CheckCircle2, AlertTriangle, Play, RefreshCw, Bug, Shield } from 'lucide-react';
import { TestResult } from '../types';

interface TestingViewProps {
  tests: TestResult[];
  onTriggerSelfFix: () => void;
}

export const TestingView: React.FC<TestingViewProps> = ({ tests, onTriggerSelfFix }) => {
  const [testList, setTestList] = useState<TestResult[]>(tests);
  const [isRerunning, setIsRerunning] = useState(false);

  const passedCount = testList.filter((t) => t.status === 'Passed').length;
  const failedCount = testList.filter((t) => t.status === 'Failed').length;

  const handleRerunAll = () => {
    setIsRerunning(true);
    setTimeout(() => {
      setTestList((prev) =>
        prev.map((t) => ({ ...t, status: 'Passed', durationMs: Math.floor(Math.random() * 100) + 20 }))
      );
      setIsRerunning(false);
    }, 1500);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-mono text-white flex items-center space-x-2">
            <TestTube2 className="w-6 h-6 text-cyan-400" />
            <span>Autonomous Testing Dashboard</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tests are automatically generated and executed after code generation. Failed assertions automatically trigger the Debugger Agent.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleRerunAll}
            disabled={isRerunning}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center space-x-2 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isRerunning ? 'animate-spin' : ''}`} />
            <span>Rerun All Tests</span>
          </button>

          <button
            onClick={onTriggerSelfFix}
            className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold rounded-xl flex items-center space-x-2 transition-colors"
          >
            <Bug className="w-3.5 h-3.5 text-rose-400" />
            <span>Watch Self-Debugging Engine</span>
          </button>
        </div>
      </div>

      {/* Metrics Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
          <span className="text-[11px] text-slate-400 block font-mono">Passed</span>
          <span className="text-2xl font-bold text-emerald-400 font-mono">{passedCount}</span>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
          <span className="text-[11px] text-slate-400 block font-mono">Failed</span>
          <span className="text-2xl font-bold text-rose-400 font-mono">{failedCount}</span>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
          <span className="text-[11px] text-slate-400 block font-mono">Coverage</span>
          <span className="text-2xl font-bold text-cyan-400 font-mono">94.8%</span>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
          <span className="text-[11px] text-slate-400 block font-mono">Build Status</span>
          <span className="text-2xl font-bold text-emerald-400 font-mono">GREEN</span>
        </div>
      </div>

      {/* Test Items List */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-white font-mono">Test Execution Suite</h3>

        <div className="space-y-3">
          {testList.map((test) => (
            <div
              key={test.id}
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs ${
                test.status === 'Passed'
                  ? 'bg-slate-950/80 border-slate-800/80'
                  : 'bg-rose-500/10 border-rose-500/30'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  {test.status === 'Passed' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
                  )}
                  <span className="font-bold text-white">{test.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                    {test.type}
                  </span>
                </div>
                {test.errorMessage && (
                  <p className="text-[11px] text-rose-300 font-mono pl-6">{test.errorMessage}</p>
                )}
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <span className="text-slate-500">{test.durationMs}ms</span>
                <span
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${
                    test.status === 'Passed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {test.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
