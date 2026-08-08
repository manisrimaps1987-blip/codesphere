import React, { useState } from 'react';
import {
  Code2,
  Folder,
  File,
  Terminal,
  Play,
  Sparkles,
  Zap,
  Wand2,
  RotateCcw,
  CheckCircle2,
  Bot,
  Copy,
  Check,
} from 'lucide-react';
import { FileNode } from '../types';

interface CodeEditorViewProps {
  files: FileNode[];
}

export const CodeEditorView: React.FC<CodeEditorViewProps> = ({ files }) => {
  const [selectedFile, setSelectedFile] = useState<FileNode>(
    files[0]?.children?.[0] || {
      id: 'f-1',
      name: 'App.tsx',
      path: '/src/App.tsx',
      type: 'file',
      language: 'typescript',
      content: `import React, { useState, useEffect } from 'react';

export default function StudentProductivityApp() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data.tasks ?? []))
      .catch(err => console.error("Failed to load tasks", err));
  }, []);

  return (
    <div className="p-6 bg-slate-950 text-white font-mono">
      <h1>Student Productivity AI Hub</h1>
      <p>Tasks Loaded: {tasks.length}</p>
    </div>
  );
}`,
    }
  );

  const [codeContent, setCodeContent] = useState(selectedFile.content || '');
  const [agentPrompt, setAgentPrompt] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    '$ npm run dev -- --host 0.0.0.0 --port 3000',
    'Vite v6.2.3 dev server running at http://localhost:3000',
    'Express API router mounted at /api',
    'CodeSphere Developer Agent listening for live changes...',
  ]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeContent);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleAgentRefactor = (action: string) => {
    if (action === 'refactor') {
      setCodeContent((prev) => prev + `\n\n// Refactored by Developer Agent: Added memoized callback handlers`);
      setTerminalLogs((l) => [...l, `$ CodeSphere Agent: Applied DRY refactoring to ${selectedFile.name}`]);
    } else if (action === 'optimize') {
      setCodeContent((prev) => prev + `\n\n// Optimized by Developer Agent: React.memo & lazy loading enabled`);
      setTerminalLogs((l) => [...l, `$ CodeSphere Agent: Optimized render tree performance for ${selectedFile.name}`]);
    }
  };

  return (
    <div className="h-[calc(100vh-61px)] flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      {/* Top Bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center space-x-2">
          <Code2 className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-white">CodeSphere Workspace</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-400">{selectedFile.path}</span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleAgentRefactor('refactor')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg flex items-center space-x-1"
          >
            <Wand2 className="w-3 h-3" />
            <span>Refactor</span>
          </button>
          <button
            onClick={() => handleAgentRefactor('optimize')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-300 rounded-lg flex items-center space-x-1"
          >
            <Zap className="w-3 h-3" />
            <span>Optimize</span>
          </button>
          <button
            onClick={handleCopyCode}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg flex items-center space-x-1"
          >
            {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{isCopied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: File Explorer */}
        <div className="w-56 bg-slate-950 border-r border-slate-800 p-3 space-y-2 text-xs font-mono shrink-0 overflow-y-auto">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Project Files
          </span>

          <div className="space-y-1">
            <div className="flex items-center space-x-1 text-slate-400">
              <Folder className="w-3.5 h-3.5 text-indigo-400" />
              <span>/src</span>
            </div>
            <div className="pl-3 space-y-0.5">
              {[
                { name: 'App.tsx', path: '/src/App.tsx' },
                { name: 'server.ts', path: '/src/server.ts' },
                { name: 'schema.sql', path: '/src/schema.sql' },
                { name: 'types.ts', path: '/src/types.ts' },
              ].map((f) => (
                <button
                  key={f.name}
                  onClick={() => {
                    setSelectedFile({
                      id: f.name,
                      name: f.name,
                      path: f.path,
                      type: 'file',
                      content: codeContent,
                    });
                  }}
                  className={`w-full flex items-center space-x-1.5 px-2 py-1.5 rounded-lg text-left transition-colors ${
                    selectedFile.name === f.name ? 'bg-indigo-600/30 text-cyan-300 font-bold border border-indigo-500/30' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <File className="w-3.5 h-3.5 text-slate-500" />
                  <span>{f.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Center: Monaco Style Editor */}
        <div className="flex-1 flex flex-col bg-slate-950 font-mono text-xs overflow-hidden">
          {/* Active File Tab */}
          <div className="bg-slate-900/60 border-b border-slate-800 px-4 py-2 flex items-center space-x-2 text-slate-300">
            <File className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold text-white">{selectedFile.name}</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-semibold">
              Saved
            </span>
          </div>

          {/* Textarea Code Area */}
          <textarea
            value={codeContent}
            onChange={(e) => setCodeContent(e.target.value)}
            className="flex-1 w-full bg-slate-950 p-4 text-cyan-100 font-mono text-xs leading-relaxed focus:outline-none resize-none border-none custom-scrollbar"
            spellCheck={false}
          />

          {/* Bottom Terminal */}
          <div className="h-36 bg-slate-950 border-t border-slate-800 p-3 font-mono text-[11px] space-y-1 overflow-y-auto">
            <div className="flex items-center space-x-2 text-slate-400 border-b border-slate-800/80 pb-1 mb-2">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-bold text-slate-300">Autonomous Shell Terminal</span>
            </div>
            {terminalLogs.map((log, i) => (
              <div key={i} className="text-slate-300 flex items-center space-x-2">
                <span className="text-cyan-500">$</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: CodeSphere AI Agent Panel */}
        <div className="w-80 bg-slate-900/90 border-l border-slate-800 p-4 flex flex-col justify-between shrink-0 font-mono">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
              <Bot className="w-5 h-5 text-cyan-400 animate-pulse" />
              <div>
                <h3 className="text-xs font-bold text-white">CodeSphere Agent Panel</h3>
                <span className="text-[10px] text-emerald-400">Monitoring Active File</span>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 text-xs text-slate-300">
              <span className="text-indigo-400 font-bold block">Agent Reasoning:</span>
              <p className="text-[11px] leading-relaxed text-slate-400 font-sans">
                Inspected <code className="text-cyan-300">{selectedFile.name}</code>. Ensured proper fallback array initialization to prevent React state iteration exceptions.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <input
              type="text"
              value={agentPrompt}
              onChange={(e) => setAgentPrompt(e.target.value)}
              placeholder="Ask CodeSphere to edit or improve file..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={() => {
                if (!agentPrompt) return;
                setCodeContent((prev) => prev + `\n\n// User Prompt Instruction applied: ${agentPrompt}`);
                setAgentPrompt('');
              }}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              Execute Code Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
