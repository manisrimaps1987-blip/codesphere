import React from 'react';
import { Kanban, CheckCircle2, Clock, AlertTriangle, Bug, Sparkles, Brain } from 'lucide-react';
import { TaskItem, TaskPhase } from '../types';

interface TaskPlannerViewProps {
  tasks: TaskItem[];
}

export const TaskPlannerView: React.FC<TaskPlannerViewProps> = ({ tasks }) => {
  const columns: { phase: TaskPhase; label: string; color: string }[] = [
    { phase: 'Planned', label: 'Planned', color: 'border-slate-700 bg-slate-900/50' },
    { phase: 'In Progress', label: 'In Progress', color: 'border-blue-500/30 bg-blue-500/5' },
    { phase: 'Testing', label: 'Testing', color: 'border-cyan-500/30 bg-cyan-500/5' },
    { phase: 'Failed', label: 'Failed', color: 'border-rose-500/30 bg-rose-500/5' },
    { phase: 'Fixed', label: 'Fixed', color: 'border-yellow-500/30 bg-yellow-500/5' },
    { phase: 'Completed', label: 'Completed', color: 'border-emerald-500/30 bg-emerald-500/5' },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-mono text-white flex items-center space-x-2">
            <Kanban className="w-6 h-6 text-indigo-400" />
            <span>Autonomous Task Manager</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tasks are dynamically scheduled by the Project Manager Agent based on dependencies and error recovery logs.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 overflow-x-auto pb-4">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.phase === col.phase);
          return (
            <div
              key={col.phase}
              className={`border rounded-2xl p-3 min-w-[200px] flex flex-col justify-between ${col.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold font-mono text-slate-200">{col.label}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colTasks.map((task) => (
                    <div
                      key={task.id}
                      className="bg-slate-950/90 border border-slate-800 p-3 rounded-xl space-y-2 hover:border-slate-700 transition-all shadow-md"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 font-semibold">
                          {task.assignedAgent}
                        </span>
                        <span className="text-slate-500">{task.priority}</span>
                      </div>
                      <h4 className="text-xs font-bold text-white font-mono leading-snug">
                        {task.title}
                      </h4>
                      {task.reasoningSummary && (
                        <p className="text-[10px] text-slate-400 leading-relaxed font-sans line-clamp-2">
                          {task.reasoningSummary}
                        </p>
                      )}
                      {task.affectedFiles && task.affectedFiles.length > 0 && (
                        <div className="text-[9px] font-mono text-slate-500 truncate">
                          Files: {task.affectedFiles.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                  {colTasks.length === 0 && (
                    <div className="text-center py-6 text-[10px] text-slate-600 font-mono italic">
                      No tasks
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
