import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to initialize Gemini client safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'CodeSphere Autonomous Agent Engine',
    geminiConfigured: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// API Endpoint 1: Goal Understanding & Autonomous Planning
app.post('/api/gemini/understand-and-plan', async (req, res) => {
  try {
    const { goal, name, complexity, techStack, targetUsers, requirements } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback structured data if API key is not present
      return res.json({
        goalSummary: `Autonomous system plan for "${name || goal}"`,
        functionalRequirements: [
          'User Authentication & Role-Based Access',
          'Core Dashboard & Live Workspace',
          'RESTful/WebSocket API Services',
          'Database Persistence & Caching Layer',
          'Automated Security & Test Suite',
        ],
        nonFunctionalRequirements: [
          'Sub-100ms API response time',
          'WCAG 2.1 AA Compliance',
          'Automated CI/CD Deployment pipeline',
          'Zero-trust security & secret protection',
        ],
        architecture: {
          frontend: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Motion'],
          backend: ['Node.js / Express', 'Python FastAPI abstraction', 'WebSocket Live Engine'],
          database: ['PostgreSQL', 'Redis Cache'],
          testing: ['Jest', 'Playwright', 'Security Linter'],
          deployment: ['Docker', 'Cloud Run / Vercel'],
        },
        taskGraph: [
          { id: 'task-1', title: 'Initialize Repository & Config', phase: 'Planned', priority: 'High', effort: '15m', agent: 'Architect' },
          { id: 'task-2', title: 'Design Database Schema & Migration', phase: 'Planned', priority: 'High', effort: '30m', agent: 'Architect' },
          { id: 'task-3', title: 'Build JWT Authentication Engine', phase: 'Planned', priority: 'High', effort: '45m', agent: 'Developer' },
          { id: 'task-4', title: 'Implement Interactive UI Dashboard', phase: 'Planned', priority: 'Medium', effort: '1h', agent: 'Developer' },
          { id: 'task-5', title: 'Generate Automated Unit & E2E Tests', phase: 'Planned', priority: 'High', effort: '30m', agent: 'Tester' },
          { id: 'task-6', title: 'Perform Vulnerability & Secret Scan', phase: 'Planned', priority: 'High', effort: '20m', agent: 'Security' },
          { id: 'task-7', title: 'Configure Production Deployment Pipeline', phase: 'Planned', priority: 'Medium', effort: '25m', agent: 'Deployment' },
        ],
        databaseSchema: [
          'User (id, email, password_hash, role, created_at)',
          'Project (id, user_id, title, status, memory_context)',
          'Task (id, project_id, title, status, assigned_agent, logs)',
          'Test (id, task_id, suite_name, status, error_log)',
        ],
        testingStrategy: 'Unit tests for core auth logic, Integration tests for APIs, E2E UI verification, automated regression cycle on test failure.',
        securityChecklist: [
          'Sanitize all user inputs to prevent XSS and SQL Injection',
          'Enforce SSL/TLS encryption for all network traffic',
          'Isolate API secrets in server environment variables',
          'Implement rate limiting on sensitive endpoints',
        ],
      });
    }

    const systemPrompt = `You are CodeSphere Architect Agent. Generate a complete autonomous software architecture and task plan for a project goal. Respond in pure JSON format.`;

    const prompt = `Project Goal: ${goal}
Project Name: ${name || 'Autonomous App'}
Complexity: ${complexity || 'Medium'}
Tech Stack Preference: ${techStack || 'React, TypeScript, Express, PostgreSQL'}
Target Users: ${targetUsers || 'General Users'}
Additional Requirements: ${requirements || 'None'}

Return JSON strictly matching this schema:
{
  "goalSummary": "Concise understanding of the goal and value proposition",
  "functionalRequirements": ["req1", "req2", "req3", "req4"],
  "nonFunctionalRequirements": ["nfr1", "nfr2", "nfr3"],
  "architecture": {
    "frontend": ["tech1", "tech2"],
    "backend": ["tech1", "tech2"],
    "database": ["tech1"],
    "testing": ["tech1"],
    "deployment": ["tech1"]
  },
  "taskGraph": [
    {
      "id": "task-1",
      "title": "Task title",
      "phase": "Planned",
      "priority": "High|Medium|Low",
      "effort": "30m",
      "agent": "Planner|Architect|Developer|Tester|Security|Deployment"
    }
  ],
  "databaseSchema": ["Model1 (fields)", "Model2 (fields)"],
  "testingStrategy": "Detailed testing strategy",
  "securityChecklist": ["sec1", "sec2", "sec3"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    const jsonText = response.text || '{}';
    const parsed = JSON.parse(jsonText);
    res.json(parsed);
  } catch (error: any) {
    console.error('Error in understand-and-plan:', error);
    res.status(500).json({ error: error.message || 'Failed to process planning request' });
  }
});

// API Endpoint 2: AI Code Generator
app.post('/api/gemini/generate-code', async (req, res) => {
  try {
    const { fileName, taskTitle, projectGoal, context } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        fileName,
        code: `// Code generated autonomously by CodeSphere Developer Agent for: ${taskTitle}\n\nexport async function handleTaskAction(payload: any) {\n  console.log("Executing task action for:", payload);\n  // Autonomous implementation logic\n  return { success: true, timestamp: new Date().toISOString() };\n}`,
        explanation: `Generated clean modular TypeScript component implementing ${taskTitle}.`,
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `You are CodeSphere Developer Agent. Generate production-quality code for file "${fileName}" as part of the task "${taskTitle}" for project goal: "${projectGoal}".
Current Context: ${context || 'Initial implementation'}
Return pure code with brief standard comments.`,
      config: {
        systemInstruction: 'You are an expert autonomous software engineer. Output clean, self-contained TypeScript or React code.',
      },
    });

    res.json({
      fileName,
      code: response.text || `// Code generated for ${fileName}`,
      explanation: `Successfully generated code file for ${taskTitle}.`,
    });
  } catch (error: any) {
    console.error('Error in generate-code:', error);
    res.status(500).json({ error: error.message || 'Failed to generate code' });
  }
});

// API Endpoint 3: Self-Debugging Engine
app.post('/api/gemini/debug-and-fix', async (req, res) => {
  try {
    const { errorMessage, failedTest, codeSnippet } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        rootCause: 'Type Mismatch & Missing Null Check in Request Payload Handler',
        bugDescription: 'The handler attempted to read properties off an unvalidated undefined object when the API response returned a 204 No Content.',
        proposedFix: 'Add optional chaining, default object fallbacks, and explicit payload type guard.',
        fixedCode: codeSnippet ? codeSnippet.replace('req.body.user', 'req.body?.user ?? {}') : '// Fixed code with safeguards added',
        verificationSteps: 'Rerun unit test suite with empty payload mock; verify 200 OK response.',
      });
    }

    const prompt = `Error Message: ${errorMessage}
Failed Test: ${failedTest || 'Integration Test'}
Problematic Code:
${codeSnippet || '// Code snippet unavailable'}

Analyze the failure, identify root cause, provide the exact corrected code, and summarize the fix. Return JSON:
{
  "rootCause": "Explanation of cause",
  "bugDescription": "Description of the bug",
  "proposedFix": "Strategy used to resolve issue",
  "fixedCode": "Full corrected code snippet",
  "verificationSteps": "How to verify"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Error in debug-and-fix:', error);
    res.status(500).json({ error: error.message || 'Failed to analyze bug' });
  }
});

// API Endpoint 4: Security & Code Review Engine
app.post('/api/gemini/security-scan', async (req, res) => {
  try {
    const { codeSample, projectGoal } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        securityScore: 94,
        vulnerabilities: [
          { severity: 'Medium', title: 'Missing Rate Limiter on Auth Endpoint', suggestion: 'Apply express-rate-limit to POST /api/auth' },
          { severity: 'Low', title: 'CORS policy configured to wildcard in Dev', suggestion: 'Restrict origin whitelist in production build' },
        ],
        codeQualityScore: 92,
        recommendations: [
          'Add strict input validation schemas using Zod or Joi',
          'Enable Security Headers via Helmet middleware',
          'Add automated JWT expiration and refresh token rotation',
        ],
      });
    }

    const prompt = `Perform an AI Security & Code Review for project goal: "${projectGoal}".
Code sample:
${codeSample || '// General application code'}

Return JSON matching:
{
  "securityScore": 95,
  "vulnerabilities": [
    { "severity": "High|Medium|Low", "title": "Issue title", "suggestion": "Fix advice" }
  ],
  "codeQualityScore": 90,
  "recommendations": ["rec1", "rec2"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json(parsed);
  } catch (error: any) {
    console.error('Error in security-scan:', error);
    res.status(500).json({ error: error.message || 'Failed to run security scan' });
  }
});

// Setup Vite Development Server or Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 CodeSphere Autonomous Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
