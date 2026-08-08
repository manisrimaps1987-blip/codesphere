import React from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  FolderGit2,
  Sparkles,
  Kanban,
  Code2,
  Terminal,
  TestTube2,
  Bug,
  Brain,
  ShieldCheck,
  BrainCircuit,
  Rocket,
  Settings,
  Users,
  Compass,
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  isOpen?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  const menuSections = [
    {
      title: 'WORKSPACE',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'autonomous_build', label: 'Autonomous Build', icon: Sparkles, highlight: true },
        { id: 'new_project', label: 'New Project (Goal)', icon: PlusCircle },
        { id: 'projects', label: 'My Projects', icon: FolderGit2 },
      ],
    },
    {
      title: 'AUTONOMOUS ENGINES',
      items: [
        { id: 'task_planner', label: 'Task Planner', icon: Kanban },
        { id: 'editor', label: 'Code Editor', icon: Code2 },
        { id: 'terminal', label: 'Terminal', icon: Terminal },
        { id: 'testing', label: 'Testing Suite', icon: TestTube2 },
        { id: 'debugger', label: 'Self-Fix Engine', icon: Bug },
        { id: 'decision_center', label: 'AI Decision Center', icon: Brain },
        { id: 'multi_agent', label: 'Multi-Agent Center', icon: Users },
      ],
    },
    {
      title: 'GOVERNANCE & DEPLOY',
      items: [
        { id: 'security', label: 'Security Center', icon: ShieldCheck },
        { id: 'memory', label: 'AI Memory', icon: BrainCircuit },
        { id: 'deployment', label: 'Deployment & Git', icon: Rocket },
        { id: 'settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-slate-950/90 border-r border-slate-800/80 flex flex-col justify-between h-[calc(100vh-61px)] sticky top-[61px] shrink-0 overflow-y-auto custom-scrollbar hidden md:flex">
      <div className="p-3 space-y-6">
        {menuSections.map((section) => (
          <div key={section.title} className="space-y-1">
            <h3 className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">
              {section.title}
            </h3>
            <div className="space-y-0.5 mt-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? item.highlight
                          ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20 font-semibold'
                          : 'bg-slate-800/80 text-white font-semibold'
                        : item.highlight
                        ? 'text-cyan-400 hover:bg-slate-900 hover:text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-cyan-400' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.highlight && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info Card */}
      <div className="p-3 m-3 bg-slate-900/60 border border-slate-800/80 rounded-2xl">
        <div className="flex items-center space-x-2 mb-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-semibold text-slate-300 font-mono">
            Engine: Active
          </span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Gemini 3.6 Flash reasoning connected for full-cycle builds.
        </p>
      </div>
    </aside>
  );
};
