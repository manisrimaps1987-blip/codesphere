import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Bug,
  TestTube2,
  Code2,
  Layers,
  Terminal,
  ShieldCheck,
  Rocket,
  Brain,
  Zap,
  FileCode,
  ArrowRight,
  ExternalLink,
  Award,
} from 'lucide-react';
import { Project, Agent, TaskItem, TestResult, BugReport } from '../types';

interface AutonomousBuildModeProps {
  project: Project;
  agents: Agent[];
  onOpenEditor: () => void;
  onOpenReport: () => void;
  onOpenPreview: () => void;
}

export const AutonomousBuildMode: React.FC<AutonomousBuildModeProps> = ({
  project,
  agents,
  onOpenEditor,
  onOpenReport,
  onOpenPreview,
}) => {
  const [stageIndex, setStageIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [progress, setProgress] = useState(35);
  const [activeTab, setActiveTab] = useState<'graph' | 'code' | 'terminal' | 'debugger' | 'security'>('graph');
  const [logs, setLogs] = useState<string[]>([
    '07:42:01 — Goal received: "Build an AI student productivity app"',
    '07:42:02 — Planner Agent: Analyzing user intent & non-functional requirements',
    '07:42:05 — Goal understood ✓',
    '07:42:08 — Architect Agent: Generating full stack architecture & task graph',
    '07:42:12 — Developer Agent: Generating React 19 UI & Express backend routes',
  ]);

  const [currentActionText, setCurrentActionText] = useState('Generating full-stack component architecture...');
  const [nextActionText, setNextActionText] = useState('Run automated integration test suite');
  const [simulatedFailure, setSimulatedFailure] = useState(false);
  const [fixApplied, setFixApplied] = useState(false);

  const stages = [
    { title: 'Goal Understanding', agent: 'Planner 🧠', status: 'Completed' },
    { title: 'Autonomous Planning', agent: 'Architect 🏗️', status: 'Completed' },
    { title: 'Code Generation', agent: 'Developer 💻', status: 'In Progress' },
    { title: 'Autonomous Testing', agent: 'Tester 🧪', status: 'Pending' },
    { title: 'Self-Debugging Loop', agent: 'Debugger 🐛', status: 'Pending' },
    { title: 'Security Scan', agent: 'Security 🔐', status: 'Pending' },
    { title: 'Deployment', agent: 'Deployer 🚀', status: 'Pending' },
  ];

  // Auto progression ticker
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsRunning(false);
          return 100;
        }
        const next = prev + 5;
        if (next === 50 && !simulatedFailure) {
          // Trigger test failure loop at 50%
          setSimulatedFailure(true);
          setActiveTab('debugger');
          setCurrentActionText('✗ Dashboard UI Test failed on task list null handle');
          setNextActionText('Debugger Agent inspecting stack trace & proposing patch...');
          setLogs((l) => [
            ...l,
            '07:42:25 — Tester Agent: Test 4 FAILED (TypeError: Cannot read tasks of undefined)',
            '07:42:26 — Debugger Agent: Initiating Self-Healing Diagnosis Engine...',
          ]);
        } else if (next === 65 && simulatedFailure && !fixApplied) {
          setFixApplied(true);
          setCurrentActionText('Fix applied: Optional chaining fallback (tasks ?? []) added');
          setNextActionText('Rerunning test suite...');
          setLogs((l) => [
            ...l,
            '07:42:30 — Debugger Agent: Patch generated for /src/App.tsx line 12',
            '07:42:32 — Tester Agent: Rerunning test... PASSED ✓',
          ]);
        } else if (next === 85) {
          setCurrentActionText('Guardian Agent: Running zero-trust security audit...');
          setNextActionText('Deploying application to Cloud Run...');
          setLogs((l) => [
            ...l,
            '07:42:35 — Security Agent: Audit score 96/100 (Rate limiting advisory added)',
            '07:42:40 — Deployment Agent: Packaging container bundle...',
          ]);
        }
        return next;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isRunning, simulatedFailure, fixApplied]);

  const handleManualTriggerFailure = () => {
    setSimulatedFailure(true);
    setFixApplied(false);
    setProgress(50);
    setIsRunning(true);
    setActiveTab('debugger');
  };

  return (
    <div className="min-h-[calc(100vh-61px)] bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Top Banner Control Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <h1 className="text-xl sm:text-2xl font-bold font-mono text-white">
              AUTONOMOUS BUILD MODE
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono font-semibold">
              Live Closed-Loop Cycle
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            GOAL: "{project.goalDescription}"
          </p>
        </div>

        {/* Playback Controls & Action Buttons */}
        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-colors"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isRunning ? 'Pause' : 'Resume'}</span>
          </button>

          <button
            onClick={handleManualTriggerFailure}
            className="px-3.5 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-colors"
          >
            <Bug className="w-3.5 h-3.5 text-rose-400" />
            <span>Simulate Failure & Self-Fix</span>
          </button>

          <button
            onClick={onOpenEditor}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl flex items-center space-x-1.5 shadow-md transition-colors"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Open Code Workspace</span>
          </button>

          <button
            onClick={onOpenReport}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold rounded-xl flex items-center space-x-1.5 transition-colors"
          >
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span>View Report</span>
          </button>
        </div>
      </div>

      {/* Progress & Current Status Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Current Action:</span>
            <span className="text-cyan-300 font-bold">{currentActionText}</span>
          </div>
          <span className="text-white font-bold">{progress}% Complete</span>
        </div>

        <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-500 shadow-lg shadow-cyan-500/20"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Next Objective: {nextActionText}</span>
          <span className="text-emerald-400 flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Agents Cooperating (9/9 Active)</span>
          </span>
        </div>
      </div>

      {/* Lifecycle Stage Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
        {stages.map((stage, idx) => {
          const isDone = progress >= (idx + 1) * 14;
          const isCurrent = progress < (idx + 1) * 14 && progress >= idx * 14;
          return (
            <div
              key={stage.title}
              className={`p-3 rounded-xl border text-xs font-mono transition-all ${
                isDone
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : isCurrent
                  ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300 font-bold shadow-md shadow-cyan-500/10'
                  : 'bg-slate-900/40 border-slate-800/80 text-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-slate-400">{stage.agent}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </div>
              <span className="block truncate font-semibold">{stage.title}</span>
            </div>
          );
        })}
      </div>

      {/* Interactive Stage Tabs & Main Workspace View */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-6">
        {/* Workspace Subtabs */}
        <div className="flex border-b border-slate-800 pb-3 space-x-4 text-xs font-mono">
          <button
            onClick={() => setActiveTab('graph')}
            className={`pb-2 border-b-2 flex items-center space-x-1.5 transition-colors ${
              activeTab === 'graph' ? 'border-indigo-500 text-white font-bold' : 'border-transparent text-slate-400'
            }`}
          >
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>Architecture & Task Graph</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`pb-2 border-b-2 flex items-center space-x-1.5 transition-colors ${
              activeTab === 'code' ? 'border-indigo-500 text-white font-bold' : 'border-transparent text-slate-400'
            }`}
          >
            <FileCode className="w-4 h-4 text-cyan-400" />
            <span>Generated Code</span>
          </button>
          <button
            onClick={() => setActiveTab('debugger')}
            className={`pb-2 border-b-2 flex items-center space-x-1.5 transition-colors ${
              activeTab === 'debugger' ? 'border-rose-500 text-rose-300 font-bold' : 'border-transparent text-slate-400'
            }`}
          >
            <Bug className="w-4 h-4 text-rose-400" />
            <span>Self-Debugging Loop {simulatedFailure && <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />}</span>
          </button>
          <button
            onClick={() => setActiveTab('terminal')}
            className={`pb-2 border-b-2 flex items-center space-x-1.5 transition-colors ${
              activeTab === 'terminal' ? 'border-indigo-500 text-white font-bold' : 'border-transparent text-slate-400'
            }`}
          >
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>Live Terminal Logs</span>
          </button>
        </div>

        {/* Tab 1: Architecture Task Tree */}
        {activeTab === 'graph' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-200 font-mono">
              Autonomous Architecture & Task Graph
            </h3>
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto">
              <pre className="text-cyan-300">
{`Project: ${project.name}
├── Frontend (React 19 + TypeScript + Tailwind)
│   ├── Authentication Component (JWT Token State)
│   ├── Focus Timer Dashboard (Study Minutes Analytics)
│   └── Task Management Grid (CRUD)
├── Backend (Express.js API Router)
│   ├── POST /api/auth/login (Password Hash Verification)
│   ├── GET  /api/planner/schedule (AI Study Scheduler)
│   └── GET  /api/health (Health Monitor)
├── Database (PostgreSQL Relational Schema)
│   ├── users (id, email, password_hash)
│   └── study_sessions (id, user_id, duration_minutes)
└── Testing & Security Suite
    ├── Unit Tests (JWT Payload Validation)
    └── UI Tests (Dashboard Null Guard)`}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 2: Code Stream */}
        {activeTab === 'code' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">File: /src/App.tsx</span>
              <span className="text-emerald-400">Auto-Generated by Coder-X Agent</span>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto">
              <pre className="text-slate-300">
{`import React, { useState, useEffect } from 'react';

export default function StudentProductivityApp() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      // Fix applied by Self-Debugging Engine:
      .then(data => setTasks(data.tasks ?? []))
      .catch(err => console.error("Failed to load tasks", err));
  }, []);

  return (
    <div className="p-6 bg-slate-950 text-white font-mono">
      <h1>Student Focus Hub</h1>
      <p>Tasks Loaded: {tasks.length}</p>
    </div>
  );
}`}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 3: Self-Debugging Engine */}
        {activeTab === 'debugger' && (
          <div className="space-y-4">
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-rose-300 font-mono">
                  Test Failure Detected: Dashboard UI Task List Render
                </h4>
                <p className="text-xs text-slate-300 mt-1">
                  TypeError: Cannot read properties of undefined (reading "tasks") at App.tsx line 12
                </p>
              </div>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
                <Brain className="w-4 h-4" />
                <span>Autofix Debugger Agent Analysis</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                Root Cause: The fetch promise handler assumed `data.tasks` was always initialized as an array. When backend returned 204 No Content, `data.tasks` was undefined causing iteration throw.
              </p>
              <div className="p-3 bg-slate-900 border border-emerald-500/30 rounded-xl text-xs font-mono text-emerald-300">
                <span>Proposed & Applied Fix:</span>
                <p className="text-slate-200 mt-1">
                  Replaced `setTasks(data.tasks)` with `setTasks(data.tasks ?? [])` to safely handle empty API responses.
                </p>
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 pt-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Test Rerun Result: Passed (100% assertions green)</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Terminal Logs */}
        {activeTab === 'terminal' && (
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 font-mono text-xs space-y-2 h-64 overflow-y-auto">
            {logs.map((log, i) => (
              <div key={i} className="text-slate-300 flex items-center space-x-2">
                <span className="text-cyan-500">$</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
