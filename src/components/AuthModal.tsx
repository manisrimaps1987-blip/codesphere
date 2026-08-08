import React, { useState } from 'react';
import { X, Mail, Lock, User, LogOut, CheckCircle2, Shield, Github } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
}) => {
  const [tab, setTab] = useState<'login' | 'signup' | 'profile'>('profile');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name: name || 'Developer User',
      email: email || 'dev@codesphere.ai',
    });
    onClose();
  };

  const handleGoogleLogin = () => {
    onUpdateUser({
      ...user,
      name: 'Google User',
      email: 'user@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tab Buttons */}
        <div className="flex border-b border-slate-800 pb-3 mb-6 space-x-4 text-sm font-medium">
          <button
            onClick={() => setTab('profile')}
            className={`pb-2 border-b-2 transition-colors ${
              tab === 'profile' ? 'border-indigo-500 text-white font-semibold' : 'border-transparent text-slate-400'
            }`}
          >
            User Profile
          </button>
          <button
            onClick={() => setTab('login')}
            className={`pb-2 border-b-2 transition-colors ${
              tab === 'login' ? 'border-indigo-500 text-white font-semibold' : 'border-transparent text-slate-400'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setTab('signup')}
            className={`pb-2 border-b-2 transition-colors ${
              tab === 'signup' ? 'border-indigo-500 text-white font-semibold' : 'border-transparent text-slate-400'
            }`}
          >
            Create Account
          </button>
        </div>

        {tab === 'profile' ? (
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500/30"
              />
              <div>
                <h3 className="text-lg font-bold text-white font-mono">{user.name}</h3>
                <p className="text-xs text-slate-400">{user.email}</p>
                <div className="mt-2 inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Autonomy Engine Connected</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">GitHub Sync:</span>
                <span className="text-emerald-400 font-mono font-semibold flex items-center space-x-1">
                  <Github className="w-3.5 h-3.5" />
                  <span>Connected (@alex-rivera)</span>
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Autonomy Setting:</span>
                <span className="text-cyan-400 font-mono font-semibold">{user.autonomyLevel}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">AI Model Tier:</span>
                <span className="text-indigo-400 font-mono font-semibold">Gemini 3.6 Flash</span>
              </div>
            </div>

            <button
              onClick={() => {
                onUpdateUser({
                  ...user,
                  name: 'Guest Developer',
                  email: 'guest@codesphere.ai',
                });
                onClose();
              }}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs rounded-xl flex items-center justify-center space-x-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            {tab === 'signup' && (
              <div>
                <label className="block text-xs text-slate-400 mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs text-slate-400 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@codesphere.ai"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-colors"
            >
              {tab === 'login' ? 'Sign In to Workspace' : 'Create CodeSphere Account'}
            </button>

            <div className="relative my-4 text-center">
              <span className="bg-slate-900 px-2 text-[10px] text-slate-500 font-mono">OR</span>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2.5 bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-200 font-medium text-xs rounded-xl flex items-center justify-center space-x-2 transition-colors"
            >
              <span>Continue with Google Account</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
