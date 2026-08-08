import { Project, Agent, UserProfile, FileNode } from '../types';

export const initialUserProfile: UserProfile = {
  id: 'usr-1',
  name: 'Alex Rivera',
  email: 'alex.rivera@codesphere.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  githubConnected: true,
  autonomyLevel: 'Autonomous',
};

export const initialAgents: Agent[] = [
  { id: 'agent-1', name: 'Brainiac', role: 'Planner', avatar: '🧠', status: 'Idle', thoughtProcess: 'Analyzing product vision and high level user intent' },
  { id: 'agent-2', name: 'Aegis', role: 'Architect', avatar: '🏗️', status: 'Idle', thoughtProcess: 'Structuring full stack module boundaries & DB relational schema' },
  { id: 'agent-3', name: 'Coder-X', role: 'Developer', avatar: '💻', status: 'Idle', thoughtProcess: 'Writing clean, type-safe React 19 & Express middleware code' },
  { id: 'agent-4', name: 'Sentinel', role: 'Tester', avatar: '🧪', status: 'Idle', thoughtProcess: 'Generating unit, integration & E2E assertion coverage' },
  { id: 'agent-5', name: 'Autofix', role: 'Debugger', avatar: '🐛', status: 'Idle', thoughtProcess: 'Parsing error stack trace and generating surgical bug fixes' },
  { id: 'agent-6', name: 'Guardian', role: 'Security', avatar: '🔐', status: 'Idle', thoughtProcess: 'Auditing API keys, rate limiters, CORS policies & dependencies' },
  { id: 'agent-7', name: 'Inspector', role: 'Reviewer', avatar: '🔍', status: 'Idle', thoughtProcess: 'Evaluating code readability, DRY principles & performance' },
  { id: 'agent-8', name: 'Deployer', role: 'Deployment', avatar: '🚀', status: 'Idle', thoughtProcess: 'Building Docker container bundle & deploying to Cloud Run' },
  { id: 'agent-9', name: 'Director', role: 'ProjectManager', avatar: '📊', status: 'Idle', thoughtProcess: 'Monitoring autonomous cycle progress & updating memory context' },
];

export const sampleFiles: FileNode[] = [
  {
    id: 'f-root',
    name: 'src',
    path: '/src',
    type: 'folder',
    children: [
      {
        id: 'f-app',
        name: 'App.tsx',
        path: '/src/App.tsx',
        type: 'file',
        language: 'typescript',
        content: `import React, { useState, useEffect } from 'react';
import { DashboardHeader } from './components/Header';
import { AnalyticsCard } from './components/Analytics';

export default function StudentProductivityApp() {
  const [tasks, setTasks] = useState([]);
  const [studyMinutes, setStudyMinutes] = useState(120);

  useEffect(() => {
    fetch('/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data.tasks ?? []))
      .catch(err => console.error("Failed to load tasks", err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <DashboardHeader title="Student Productivity AI Hub" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <AnalyticsCard title="Focus Time" value={\`\${studyMinutes} mins\`} />
        <AnalyticsCard title="Tasks Completed" value={tasks.length} />
        <AnalyticsCard title="AI Productivity Score" value="94/100" />
      </div>
    </div>
  );
}`,
      },
      {
        id: 'f-server',
        name: 'server.ts',
        path: '/src/server.ts',
        type: 'file',
        language: 'typescript',
        content: `import express from 'express';
import { studyPlannerRouter } from './api/planner';

const app = express();
app.use(express.json());

// Apply rate limiter for security
app.use('/api/planner', studyPlannerRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Student Productivity Backend' });
});

export default app;`,
      },
      {
        id: 'f-db',
        name: 'schema.sql',
        path: '/src/schema.sql',
        type: 'file',
        language: 'sql',
        content: `CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  duration_minutes INT NOT NULL,
  subject VARCHAR(100) NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);`,
      },
    ],
  },
];

export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'AI Student Productivity App',
    tagline: 'Autonomous AI assistant that schedules study sessions & optimizes focus loops.',
    goalDescription: 'Build an AI-powered student productivity application with smart schedule planning, focus timer, task management, and progress analytics.',
    targetUsers: 'College students, high schoolers, online learners',
    preferredTech: 'React, TypeScript, Express, PostgreSQL, Tailwind CSS',
    complexity: 'Complex',
    deploymentPreference: 'Cloud Run',
    status: 'Building',
    progressPercentage: 82,
    createdAt: '2026-08-08 07:00',
    updatedAt: '2026-08-08 07:40',
    files: sampleFiles,
    tasks: [
      { id: 't-1', title: 'Initialize System Architecture & Tech Stack', phase: 'Completed', priority: 'High', assignedAgent: 'Architect', reasoningSummary: 'Established React 19 + Express full stack boundaries', affectedFiles: ['package.json', 'vite.config.ts'], estimatedEffort: '15m' },
      { id: 't-2', title: 'Implement User Auth & JWT Middleware', phase: 'Completed', priority: 'High', assignedAgent: 'Developer', reasoningSummary: 'Created password hash verification & JWT middleware', affectedFiles: ['src/server.ts'], estimatedEffort: '30m' },
      { id: 't-3', title: 'Design Database Schema for Study Sessions', phase: 'Completed', priority: 'High', assignedAgent: 'Architect', reasoningSummary: 'Normalized schema with foreign key constraints', affectedFiles: ['src/schema.sql'], estimatedEffort: '20m' },
      { id: 't-4', title: 'Build Focus Dashboard & Task Analytics', phase: 'In Progress', priority: 'High', assignedAgent: 'Developer', reasoningSummary: 'Creating responsive metric widgets & charts', affectedFiles: ['src/App.tsx'], estimatedEffort: '45m' },
      { id: 't-5', title: 'Run Automated API & UI Integration Tests', phase: 'Testing', priority: 'High', assignedAgent: 'Tester', reasoningSummary: 'Checking /api/planner endpoint payload validation', affectedFiles: ['src/tests/api.test.ts'], estimatedEffort: '25m' },
      { id: 't-6', title: 'Perform Vulnerability & Secret Scan', phase: 'Planned', priority: 'High', assignedAgent: 'Security', reasoningSummary: 'Audit auth endpoint rate limiters and CORS headers', affectedFiles: ['src/server.ts'], estimatedEffort: '15m' },
      { id: 't-7', title: 'Package Docker Container & Deploy', phase: 'Planned', priority: 'Medium', assignedAgent: 'Deployment', reasoningSummary: 'Prepare production build & Cloud Run manifest', affectedFiles: ['Dockerfile'], estimatedEffort: '20m' },
    ],
    tests: [
      { id: 'test-1', name: 'JWT Authentication Payload Verification', type: 'Unit', status: 'Passed', durationMs: 42 },
      { id: 'test-2', name: 'Database Foreign Key Cascading Test', type: 'Integration', status: 'Passed', durationMs: 115 },
      { id: 'test-3', name: 'Study Planner AI Schedule Endpoint', type: 'API', status: 'Passed', durationMs: 230 },
      { id: 'test-4', name: 'Focus Timer Dashboard Rendering', type: 'UI', status: 'Failed', durationMs: 310, errorMessage: 'TypeError: Cannot read properties of undefined (reading "tasks")', stackTrace: 'App.tsx:12:44 at useEffect fetch handler' },
      { id: 'test-5', name: 'Production Build Bundle Minification', type: 'Build', status: 'Passed', durationMs: 1420 },
    ],
    bugs: [
      {
        id: 'bug-1',
        title: 'Dashboard render crashed when API returned null task list',
        severity: 'Major',
        detectedAt: '07:38',
        affectedFile: '/src/App.tsx',
        rootCauseAnalysis: 'The fetch handler assumed data.tasks was always an array, missing a nullish check fallback.',
        proposedFix: 'Updated fetch assignment to `data.tasks ?? []` with optional chaining.',
        status: 'Resolved',
      },
    ],
    memory: {
      requirements: [
        'Must support sub-second focus state state transitions',
        'Authentication must store salted password hashes in PostgreSQL',
        'UI must render seamlessly on mobile and desktop viewports',
      ],
      architectureDecisions: [
        'Selected Express custom middleware for low latency API routing',
        'Used Tailwind CSS v4 for zero-runtime responsive design',
      ],
      lessonsLearned: [
        'Always fallback array properties in React state loaders to prevent undefined iteration crashes',
      ],
      previousErrors: [
        'TypeError: Cannot read properties of undefined (reading "tasks")',
      ],
      successfulFixes: [
        'Applied `(data.tasks ?? [])` optional fallback in App.tsx line 12',
      ],
      userPreferences: [
        'Prefers dark mode futuristic UI with subtle purple/blue accents',
        'Enforces strict TypeScript compile-time checking',
      ],
    },
    security: {
      score: 94,
      scannedAt: '2026-08-08 07:35',
      vulnerabilities: [
        { id: 'vuln-1', severity: 'Medium', title: 'Rate Limiter missing on Auth Route', description: 'Brute-force attack vulnerability on login endpoint', affectedComponent: '/src/server.ts', recommendation: 'Add express-rate-limit middleware with max 100 requests / 15m' },
      ],
      recommendations: [
        'Enable Security HTTP headers via Helmet',
        'Rotate JWT secret key periodically via KMS',
      ],
    },
    activities: [
      { id: 'act-1', timestamp: '07:30:05', phase: 'Goal Understood', message: 'Analyzed prompt: "Build an AI student productivity application"', type: 'info', agent: 'Planner' },
      { id: 'act-2', timestamp: '07:31:12', phase: 'Architecture Created', message: 'Generated full stack architecture & task dependency graph', type: 'success', agent: 'Architect' },
      { id: 'act-3', timestamp: '07:33:45', phase: 'Code Generated', message: 'Generated React 19 UI component & Express server endpoints', type: 'success', agent: 'Developer' },
      { id: 'act-4', timestamp: '07:38:10', phase: 'Test Failed', message: 'UI test failed on Dashboard task list rendering', type: 'error', agent: 'Tester' },
      { id: 'act-5', timestamp: '07:39:02', phase: 'Self-Fix Applied', message: 'Debugger Agent identified root cause and applied optional chaining fix', type: 'success', agent: 'Debugger' },
      { id: 'act-6', timestamp: '07:40:15', phase: 'Test Rerun Passed', message: 'Dashboard UI Test passed with 100% assertions green', type: 'success', agent: 'Tester' },
    ],
    actions: [
      {
        id: 'act-node-1',
        timestamp: '07:39:00',
        agentRole: 'Debugger',
        objective: 'Resolve UI rendering crash in Dashboard test',
        actionSummary: 'Patched App.tsx line 12 optional array fallback',
        reasoning: 'Prevent null pointer exception when backend returns empty task list',
        expectedResult: 'Test 4 passes cleanly without throw',
        actualResult: 'Dashboard rendering test passed in 180ms',
        status: 'Success',
      },
    ],
    autonomousBuildScore: 96,
  },
];
