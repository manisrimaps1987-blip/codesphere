import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { DashboardView } from './components/DashboardView';
import { NewProjectView } from './components/NewProjectView';
import { AutonomousBuildMode } from './components/AutonomousBuildMode';
import { TaskPlannerView } from './components/TaskPlannerView';
import { CodeEditorView } from './components/CodeEditorView';
import { TestingView } from './components/TestingView';
import { DebuggerView } from './components/DebuggerView';
import { DecisionCenterView } from './components/DecisionCenterView';
import { MultiAgentView } from './components/MultiAgentView';
import { SecurityView } from './components/SecurityView';
import { MemoryView } from './components/MemoryView';
import { DeploymentView } from './components/DeploymentView';
import { ProjectPreviewView } from './components/ProjectPreviewView';
import { AuthModal } from './components/AuthModal';
import { ProjectReportModal } from './components/ProjectReportModal';

import { initialUserProfile, initialAgents, initialProjects } from './data/initialData';
import { Project, UserProfile, AutonomyLevel } from './types';

export default function App() {
  const [user, setUser] = useState<UserProfile>(initialUserProfile);
  const [autonomyLevel, setAutonomyLevel] = useState<AutonomyLevel>('Autonomous');
  const [activeView, setActiveView] = useState<string>('landing');
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [currentProject, setCurrentProject] = useState<Project>(initialProjects[0]);
  const [agents, setAgents] = useState(initialAgents);

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  // Trigger One-Click Autonomous Competition Demo
  const handleRunDemo = () => {
    setCurrentProject(initialProjects[0]);
    setActiveView('autonomous_build');
  };

  // Submit Goal from New Project Creator
  const handleSubmitGoal = async (goalData: {
    name: string;
    goalDescription: string;
    targetUsers: string;
    preferredTech: string;
    complexity: 'Simple' | 'Medium' | 'Complex' | 'Enterprise';
    deploymentPreference: 'Cloud Run' | 'Vercel' | 'Render' | 'Docker' | 'GitHub Pages';
  }) => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      name: goalData.name,
      goalDescription: goalData.goalDescription,
      targetUsers: goalData.targetUsers,
      preferredTech: goalData.preferredTech,
      complexity: goalData.complexity,
      deploymentPreference: goalData.deploymentPreference,
      status: 'Building',
      progressPercentage: 25,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      files: initialProjects[0].files,
      tasks: initialProjects[0].tasks,
      tests: initialProjects[0].tests,
      bugs: initialProjects[0].bugs,
      memory: initialProjects[0].memory,
      security: initialProjects[0].security,
      activities: initialProjects[0].activities,
      actions: initialProjects[0].actions,
      autonomousBuildScore: 98,
    };

    try {
      // Call Backend Gemini API for Goal Understanding & Autonomous Planning
      const res = await fetch('/api/gemini/understand-and-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: goalData.goalDescription,
          name: goalData.name,
          complexity: goalData.complexity,
          techStack: goalData.preferredTech,
        }),
      });
      const data = await res.json();
      if (data.taskGraph) {
        newProj.tasks = data.taskGraph.map((t: any, idx: number) => ({
          id: `t-gemini-${idx}`,
          title: t.title,
          phase: t.phase || 'Planned',
          priority: t.priority || 'High',
          assignedAgent: t.agent || 'Architect',
          reasoningSummary: `Gemini 3.6 Flash generated requirement for ${t.title}`,
        }));
      }
    } catch (err) {
      console.error('Failed to call understand-and-plan API:', err);
    }

    setProjects([newProj, ...projects]);
    setCurrentProject(newProj);
    setActiveView('autonomous_build');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Navigation Header */}
      <Header
        user={user}
        activeView={activeView}
        setActiveView={setActiveView}
        autonomyLevel={autonomyLevel}
        setAutonomyLevel={setAutonomyLevel}
        onRunDemo={handleRunDemo}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      <div className="flex-1 flex">
        {/* Sidebar (shown when not on landing page) */}
        {activeView !== 'landing' && (
          <Sidebar activeView={activeView} setActiveView={setActiveView} />
        )}

        {/* Main View Router */}
        <main className="flex-1 overflow-y-auto">
          {activeView === 'landing' && (
            <LandingPage
              onStartBuilding={() => setActiveView('new_project')}
              onWatchDemo={handleRunDemo}
            />
          )}

          {activeView === 'dashboard' && (
            <DashboardView
              projects={projects}
              agents={agents}
              onSelectProject={(p) => {
                setCurrentProject(p);
                setActiveView('autonomous_build');
              }}
              onNewProject={() => setActiveView('new_project')}
              onRunDemo={handleRunDemo}
            />
          )}

          {activeView === 'new_project' && (
            <NewProjectView
              onSubmitGoal={handleSubmitGoal}
              onCancel={() => setActiveView('dashboard')}
            />
          )}

          {activeView === 'autonomous_build' && (
            <AutonomousBuildMode
              project={currentProject}
              agents={agents}
              onOpenEditor={() => setActiveView('editor')}
              onOpenReport={() => setIsReportOpen(true)}
              onOpenPreview={() => setActiveView('preview')}
            />
          )}

          {activeView === 'task_planner' && (
            <TaskPlannerView tasks={currentProject.tasks} />
          )}

          {activeView === 'editor' && (
            <CodeEditorView files={currentProject.files} />
          )}

          {activeView === 'terminal' && (
            <CodeEditorView files={currentProject.files} />
          )}

          {activeView === 'testing' && (
            <TestingView
              tests={currentProject.tests}
              onTriggerSelfFix={() => setActiveView('debugger')}
            />
          )}

          {activeView === 'debugger' && (
            <DebuggerView
              bugs={currentProject.bugs}
              onRerunFixLoop={handleRunDemo}
            />
          )}

          {activeView === 'decision_center' && (
            <DecisionCenterView actions={currentProject.actions} />
          )}

          {activeView === 'multi_agent' && (
            <MultiAgentView agents={agents} />
          )}

          {activeView === 'security' && (
            <SecurityView security={currentProject.security} />
          )}

          {activeView === 'memory' && (
            <MemoryView memory={currentProject.memory} />
          )}

          {activeView === 'deployment' && <DeploymentView />}

          {activeView === 'projects' && (
            <DashboardView
              projects={projects}
              agents={agents}
              onSelectProject={(p) => {
                setCurrentProject(p);
                setActiveView('autonomous_build');
              }}
              onNewProject={() => setActiveView('new_project')}
              onRunDemo={handleRunDemo}
            />
          )}

          {activeView === 'preview' && (
            <ProjectPreviewView project={currentProject} />
          )}

          {activeView === 'settings' && (
            <div className="p-8 max-w-xl mx-auto">
              <button
                onClick={() => setIsAuthOpen(true)}
                className="px-6 py-3 bg-indigo-600 text-white text-xs font-bold font-mono rounded-2xl shadow-lg"
              >
                Configure Account & Security Settings
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        onUpdateUser={setUser}
      />

      {/* Project Report Modal */}
      <ProjectReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        project={currentProject}
      />
    </div>
  );
}
