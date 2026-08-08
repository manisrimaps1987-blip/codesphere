import React from 'react';
import {
  Bot,
  Play,
  Shield,
  Zap,
  User as UserIcon,
  Sparkles,
  Layers,
  ChevronDown,
  Terminal,
} from 'lucide-react';
import { AutonomyLevel, UserProfile } from '../types';

interface HeaderProps {
  user: UserProfile;
  activeView: string;
  setActiveView: (view: string) => void;
  autonomyLevel: AutonomyLevel;
  setAutonomyLevel: (level: AutonomyLevel) => void;
  onRunDemo: () => void;
  onOpenAuth: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  activeView,
  setActiveView,
  autonomyLevel,
  setAutonomyLevel,
  onRunDemo,
  onOpenAuth,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-6 py-3 flex items-center justify-between">
      {/* Brand & Tagline */}
      <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveView('landing')}>
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            <Bot className="w-5 h-5 text-cyan-400 animate-pulse" />
          </div>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-bold text-lg text-white tracking-wide font-mono">CodeSphere</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              Autonomous AI
            </span>
          </div>
          <p className="text-xs text-slate-400 hidden sm:block">
            Your Autonomous AI Software Engineer
          </p>
        </div>
      </div>

      {/* Center Nav Shortcuts */}
      <div className="hidden md:flex items-center space-x-1 bg-slate-900/80 border border-slate-800 p-1 rounded-xl">
        <button
          onClick={() => setActiveView('dashboard')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            activeView === 'dashboard'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveView('autonomous_build')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all flex items-center space-x-1.5 ${
            activeView === 'autonomous_build'
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
              : 'text-cyan-400 hover:bg-slate-800/50'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-300" />
          <span>Autonomous Build</span>
        </button>
        <button
          onClick={() => setActiveView('editor')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            activeView === 'editor'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          Workspace
        </button>
        <button
          onClick={() => setActiveView('preview')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
            activeView === 'preview'
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
          }`}
        >
          Live Preview
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3">
        {/* Autonomy Selector */}
        <div className="hidden xl:flex items-center space-x-1 bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs">
          <Shield className="w-3.5 h-3.5 text-slate-400 ml-1.5" />
          <span className="text-slate-400 text-[11px] font-medium px-1">Autonomy:</span>
          {(['Assist', 'Supervised', 'Autonomous'] as AutonomyLevel[]).map((level) => (
            <button
              key={level}
              onClick={() => setAutonomyLevel(level)}
              className={`px-2 py-1 rounded text-[11px] font-medium transition-colors ${
                autonomyLevel === level
                  ? level === 'Autonomous'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                    : 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {/* Competition Demo Button */}
        <button
          onClick={onRunDemo}
          className="relative group overflow-hidden rounded-xl p-[1px] font-semibold text-xs transition-all duration-300 shadow-lg shadow-indigo-500/25 active:scale-95"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 animate-gradient-x"></span>
          <span className="relative flex items-center space-x-1.5 px-3.5 py-2 bg-slate-950 rounded-[11px] text-white group-hover:bg-slate-900/90 transition-colors">
            <Play className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400 animate-bounce" />
            <span className="bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">
              Run Autonomous Demo
            </span>
          </span>
        </button>

        {/* User Profile */}
        <button
          onClick={onOpenAuth}
          className="flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 px-2.5 py-1.5 rounded-xl transition-colors"
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-6 h-6 rounded-full object-cover border border-slate-700"
          />
          <span className="text-xs font-medium text-slate-200 hidden sm:inline">
            {user.name.split(' ')[0]}
          </span>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>
    </header>
  );
};
