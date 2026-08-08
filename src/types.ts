export type AutonomyLevel = 'Assist' | 'Supervised' | 'Autonomous';

export type AgentRole =
  | 'Planner'
  | 'Architect'
  | 'Developer'
  | 'Tester'
  | 'Debugger'
  | 'Security'
  | 'Reviewer'
  | 'Deployment'
  | 'ProjectManager';

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  avatar: string;
  status: 'Idle' | 'Thinking' | 'Working' | 'Waiting' | 'Completed' | 'Error';
  currentTask?: string;
  thoughtProcess?: string;
}

export type TaskPhase = 'Planned' | 'In Progress' | 'Testing' | 'Failed' | 'Fixed' | 'Completed';
export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  phase: TaskPhase;
  priority: PriorityLevel;
  assignedAgent: AgentRole;
  reasoningSummary?: string;
  dependencies?: string[];
  affectedFiles?: string[];
  estimatedEffort?: string;
  logs?: string[];
}

export interface FileNode {
  id: string;
  name: string;
  path: string;
  type: 'file' | 'folder';
  language?: string;
  content?: string;
  children?: FileNode[];
}

export interface TestResult {
  id: string;
  name: string;
  type: 'Unit' | 'Integration' | 'API' | 'Build' | 'UI' | 'Performance';
  status: 'Passed' | 'Failed' | 'Running' | 'Pending';
  durationMs: number;
  errorMessage?: string;
  stackTrace?: string;
}

export interface BugReport {
  id: string;
  title: string;
  severity: 'Critical' | 'Major' | 'Minor';
  detectedAt: string;
  affectedFile: string;
  rootCauseAnalysis: string;
  proposedFix: string;
  status: 'Detected' | 'Analyzing' | 'Fixing' | 'Resolved';
}

export interface Vulnerability {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  title: string;
  description: string;
  affectedComponent: string;
  recommendation: string;
}

export interface SecurityReport {
  score: number;
  scannedAt: string;
  vulnerabilities: Vulnerability[];
  recommendations: string[];
}

export interface ProjectMemory {
  requirements: string[];
  architectureDecisions: string[];
  lessonsLearned: string[];
  previousErrors: string[];
  successfulFixes: string[];
  userPreferences: string[];
}

export interface AgentAction {
  id: string;
  timestamp: string;
  agentRole: AgentRole;
  objective: string;
  actionSummary: string;
  reasoning: string;
  expectedResult: string;
  actualResult: string;
  status: 'Success' | 'Failure' | 'Pending';
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  phase: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  agent?: AgentRole;
}

export interface Project {
  id: string;
  name: string;
  tagline?: string;
  goalDescription: string;
  targetUsers?: string;
  preferredTech?: string;
  complexity: 'Simple' | 'Medium' | 'Complex' | 'Enterprise';
  deploymentPreference: 'Cloud Run' | 'Vercel' | 'Render' | 'Docker' | 'GitHub Pages';
  status: 'Planning' | 'Building' | 'Testing' | 'Self-Fixing' | 'Completed' | 'Paused';
  progressPercentage: number;
  createdAt: string;
  updatedAt: string;
  tasks: TaskItem[];
  files: FileNode[];
  tests: TestResult[];
  bugs: BugReport[];
  memory: ProjectMemory;
  security: SecurityReport;
  activities: ActivityLog[];
  actions: AgentAction[];
  autonomousBuildScore?: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  githubConnected: boolean;
  autonomyLevel: AutonomyLevel;
}
