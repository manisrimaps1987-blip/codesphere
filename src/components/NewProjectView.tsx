import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Brain,
  Layers,
  Cpu,
  Zap,
  Target,
  Code2,
  Rocket,
  Wand2,
} from 'lucide-react';
import { Project } from '../types';

interface NewProjectViewProps {
  onSubmitGoal: (goalData: {
    name: string;
    goalDescription: string;
    targetUsers: string;
    preferredTech: string;
    complexity: 'Simple' | 'Medium' | 'Complex' | 'Enterprise';
    deploymentPreference: 'Cloud Run' | 'Vercel' | 'Render' | 'Docker' | 'GitHub Pages';
  }) => void;
  onCancel: () => void;
}

export const NewProjectView: React.FC<NewProjectViewProps> = ({
  onSubmitGoal,
  onCancel,
}) => {
  const [goalDescription, setGoalDescription] = useState(
    'Build an AI-powered student productivity application with smart schedule planning, focus timer, task management, and progress analytics.'
  );
  const [name, setName] = useState('AI Student Productivity App');
  const [targetUsers, setTargetUsers] = useState('College students & online learners');
  const [preferredTech, setPreferredTech] = useState('React 19, TypeScript, Express, PostgreSQL');
  const [complexity, setComplexity] = useState<'Simple' | 'Medium' | 'Complex' | 'Enterprise'>('Complex');
  const [deploymentPreference, setDeploymentPreference] = useState<'Cloud Run' | 'Vercel' | 'Render' | 'Docker' | 'GitHub Pages'>('Cloud Run');

  const presetGoals = [
    {
      title: 'AI Student Productivity App',
      description: 'Build an AI-powered student productivity application with smart schedule planning, focus timer, task management, and progress analytics.',
      tech: 'React 19, TypeScript, Express, PostgreSQL',
    },
    {
      title: 'Crypto Portfolio Risk Monitor',
      description: 'Build a real-time crypto portfolio tracker with automated risk alerts, yield analytics, and trade simulation.',
      tech: 'React, TypeScript, Express, WebSockets',
    },
    {
      title: 'Realtime Collaborative Canvas',
      description: 'Build a multi-user real-time whiteboarding canvas with vector drawing tools, AI shape recognition, and live chat.',
      tech: 'React, TypeScript, Canvas API, WebSockets',
    },
  ];

  const handleSelectPreset = (preset: typeof presetGoals[0]) => {
    setName(preset.title);
    setGoalDescription(preset.description);
    setPreferredTech(preset.tech);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalDescription.trim()) return;
    onSubmitGoal({
      name: name || 'Autonomous App',
      goalDescription,
      targetUsers,
      preferredTech,
      complexity,
      deploymentPreference,
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 relative overflow-hidden shadow-2xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <Sparkles className="w-5 h-5 animate-spin" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white font-mono">
              Give CodeSphere a Goal
            </h1>
            <p className="text-xs text-slate-400">
              CodeSphere will autonomously plan architecture, tasks, database schemas, code files, tests, and security.
            </p>
          </div>
        </div>
      </div>

      {/* Preset Suggestions */}
      <div className="space-y-3">
        <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider block">
          Quick Goal Presets
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {presetGoals.map((preset) => (
            <button
              key={preset.title}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className="text-left bg-slate-900/60 border border-slate-800 hover:border-indigo-500/50 p-3.5 rounded-2xl transition-all group"
            >
              <div className="flex items-center space-x-2 mb-1">
                <Wand2 className="w-3.5 h-3.5 text-indigo-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors font-mono">
                  {preset.title}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                {preset.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Goal Form */}
      <form onSubmit={handleSubmit} className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl">
        {/* Goal Description */}
        <div>
          <label className="block text-xs font-mono font-semibold text-slate-300 mb-2">
            Goal Description (What do you want CodeSphere to build?)
          </label>
          <textarea
            rows={4}
            value={goalDescription}
            onChange={(e) => setGoalDescription(e.target.value)}
            placeholder="e.g. Build an AI-powered student productivity application with smart schedule planning..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-sans leading-relaxed"
            required
          />
        </div>

        {/* Name & Target Users */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono font-semibold text-slate-300 mb-2">
              Project Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. CodeSphere Productivity Engine"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold text-slate-300 mb-2">
              Target Users
            </label>
            <input
              type="text"
              value={targetUsers}
              onChange={(e) => setTargetUsers(e.target.value)}
              placeholder="e.g. Students, Software Engineers"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Tech Stack & Complexity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono font-semibold text-slate-300 mb-2">
              Preferred Tech Stack (Optional)
            </label>
            <input
              type="text"
              value={preferredTech}
              onChange={(e) => setPreferredTech(e.target.value)}
              placeholder="e.g. React, Express, PostgreSQL, Tailwind"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-semibold text-slate-300 mb-2">
              Project Complexity
            </label>
            <div className="grid grid-cols-4 gap-2">
              {(['Simple', 'Medium', 'Complex', 'Enterprise'] as const).map((comp) => (
                <button
                  key={comp}
                  type="button"
                  onClick={() => setComplexity(comp)}
                  className={`py-2 text-[11px] font-mono rounded-xl border text-center transition-all ${
                    complexity === comp
                      ? 'bg-indigo-600 text-white border-indigo-500 font-bold'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {comp}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Deployment preference */}
        <div>
          <label className="block text-xs font-mono font-semibold text-slate-300 mb-2">
            Deployment Preference
          </label>
          <div className="grid grid-cols-5 gap-2 text-xs">
            {(['Cloud Run', 'Vercel', 'Render', 'Docker', 'GitHub Pages'] as const).map((dep) => (
              <button
                key={dep}
                type="button"
                onClick={() => setDeploymentPreference(dep)}
                className={`py-2 px-1 text-[11px] font-mono rounded-xl border text-center transition-all ${
                  deploymentPreference === dep
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {dep}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <button
            type="button"
            onClick={onCancel}
            className="text-xs text-slate-400 hover:text-slate-200 font-medium"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-8 py-3.5 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white font-bold text-xs rounded-2xl shadow-xl shadow-indigo-500/25 flex items-center space-x-2 hover:scale-105 transition-all"
          >
            <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" />
            <span>Start Autonomous Build</span>
          </button>
        </div>
      </form>
    </div>
  );
};
