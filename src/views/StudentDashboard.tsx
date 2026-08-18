import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, CheckCircle2, Clock, AlertCircle, ArrowRight, 
  Sparkles, ShieldCheck, FileCheck, Calculator, Building, 
  Plane, Sliders, Briefcase, Bot, Plus, Trash2, Award, 
  Calendar, Check, ExternalLink, HelpCircle, UserCheck 
} from 'lucide-react';
import { JOURNEY_STAGES } from '../data/seedData';
import { DisclaimerBox } from '../components/DisclaimerBox';

export const StudentDashboard: React.FC = () => {
  const { 
    studentProfile, currentStage, setJourneyStage, 
    tasks, toggleTask, addTask, deleteTask, 
    formatCurrency, setActiveView, isItemSaved, 
    applications, triggerConfetti, setIsAIAssistantOpen,
    openAIAssistantWithPrompt 
  } = useApp();

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<'visa' | 'financial' | 'academic' | 'travel' | 'arrival'>('visa');
  const [showAddTask, setShowAddTask] = useState(false);
  const [isSettledMode, setIsSettledMode] = useState(studentProfile.isSettled || false);

  const currentStageObj = JOURNEY_STAGES.find(s => s.id === currentStage) || JOURNEY_STAGES[5];
  const completedTasks = tasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedTasks / (tasks.length || 1)) * 100);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addTask({
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      completed: false,
      priority: 'high',
      dueDate: 'Next Week',
      description: 'Custom task added by student.'
    });
    setNewTaskTitle('');
    setShowAddTask(false);
  };

  const gamificationBadges = [
    { title: 'Course Explorer', desc: 'Shortlisted 3+ courses', achieved: true },
    { title: 'Offer Achieved', desc: 'Secured UK university offer', achieved: true },
    { title: 'CAS Ready', desc: 'Submitted pre-CAS deposit', achieved: currentStage >= 7 },
    { title: 'Visa Master', desc: '28-Day funds verified', achieved: currentStage >= 11 },
    { title: 'Ready to Fly', desc: 'Packing & transit organized', achieved: currentStage >= 14 },
    { title: 'UK Settled', desc: 'SIM, Bank & NHS registered', achieved: isSettledMode }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-200 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Target Intake: {studentProfile.intake} • {studentProfile.targetUniversity || 'University of Manchester'}</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Namaste, {studentProfile.fullName.split(' ')[0]}! 🇬🇧
            </h1>
            <p className="text-sm sm:text-base text-slate-300">
              You are currently at <strong className="text-cyan-300">Stage {currentStageObj.stageNumber}: {currentStageObj.title}</strong>. Your UK journey is {studentProfile.completionScore}% complete.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsAIAssistantOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-all hover:scale-105"
            >
              <Bot className="w-4 h-4 text-cyan-200" />
              <span>Ask UK Buddy</span>
            </button>

            <button
              onClick={() => setActiveView('journey')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>18-Stage Roadmap</span>
            </button>
          </div>
        </div>

        {/* Dynamic Journey Progress Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-bold text-slate-300">
              Stage {currentStageObj.stageNumber} of 18: {currentStageObj.title}
            </span>
            <span className="text-emerald-400 font-extrabold">
              {Math.round((currentStageObj.stageNumber / 18) * 100)}% Milestone Completed
            </span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${(currentStageObj.stageNumber / 18) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quick Alerts / Disclaimer */}
      <DisclaimerBox type="visa" />

      {/* Main Grid: Current Stage Hero & Priority Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Stage Card */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider">
                Phase {currentStageObj.phase}: {currentStageObj.phase.toUpperCase()}
              </span>
              <span className="text-xs text-slate-500 font-medium">Stage {currentStageObj.stageNumber} of 18</span>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {currentStageObj.title}
              </h2>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                {currentStageObj.description}
              </p>
            </div>

            {/* Key Sub-tasks for this stage */}
            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">Stage Milestones</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentStageObj.keyTasks.map((kt, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2 text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-slate-800 font-medium">{kt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const nextStage = Math.min(18, currentStage + 1);
                  setJourneyStage(nextStage as any);
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
              >
                <span>Advance to Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setActiveView('visa_hub')}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
              >
                Visa Hub
              </button>
            </div>

            {currentStageObj.officialSource && (
              <a
                href={currentStageObj.officialSource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-semibold"
              >
                {currentStageObj.officialSource.name} <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {/* Financial & Deadlines Snapshot */}
        <div className="space-y-6">
          {/* Key Deadlines */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-rose-600" />
                <span>Critical Deadlines</span>
              </h3>
              <span className="text-[11px] text-slate-400">Intake 2025</span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-rose-950">Deposit Deadline</p>
                  <p className="text-[11px] text-rose-700">£2,000 for Manchester CAS</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-rose-200/80 font-bold text-rose-900 text-[10px]">
                  15 Apr 2025
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-amber-950">28-Day Fund Freeze</p>
                  <p className="text-[11px] text-amber-700">Maintain balance in bank</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-200/80 font-bold text-amber-900 text-[10px]">
                  01 May 2025
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-between">
                <div>
                  <p className="font-bold text-blue-950">GREAT Scholarship</p>
                  <p className="text-[11px] text-blue-700">British Council £10,000</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-blue-200/80 font-bold text-blue-900 text-[10px]">
                  31 May 2025
                </span>
              </div>
            </div>

            <button
              onClick={() => setActiveView('budget')}
              className="w-full py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition-colors text-center"
            >
              Open Budget & Currency Calc
            </button>
          </div>

          {/* Financial summary card */}
          <div className="bg-gradient-to-br from-blue-900 to-slate-900 rounded-3xl p-6 text-white space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-blue-300 font-semibold uppercase tracking-wider">Estimated First Year Cost</span>
              <Calculator className="w-4 h-4 text-cyan-400" />
            </div>

            <div className="space-y-1">
              <div className="text-2xl font-extrabold text-white">
                {formatCurrency(36853)}
              </div>
              <p className="text-[11px] text-slate-300">
                Includes Tuition ({formatCurrency(26000)}), 9 Months Living ({formatCurrency(9207)}), Visa & IHS ({formatCurrency(1646)}).
              </p>
            </div>

            <button
              onClick={() => setActiveView('budget')}
              className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors"
            >
              Customize My Budget (GBP / INR)
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Action Checklist */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">Your Action Checklist</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-bold">
                {completedTasks}/{tasks.length} Completed
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Click items to mark them complete as you progress.
            </p>
          </div>

          <button
            id="btn-add-task"
            onClick={() => setShowAddTask(!showAddTask)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Custom Task</span>
          </button>
        </div>

        {/* Add task form */}
        {showAddTask && (
          <form onSubmit={handleCreateTask} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <input
                  type="text"
                  placeholder="Task title (e.g. Schedule TB Test at Max Healthcare, Pay tuition deposit...)"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
              </div>
              <div className="flex gap-2">
                <select
                  value={newTaskCategory}
                  onChange={(e) => setNewTaskCategory(e.target.value as any)}
                  className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium"
                >
                  <option value="visa">Visa & CAS</option>
                  <option value="financial">Financial</option>
                  <option value="academic">Academic</option>
                  <option value="travel">Travel</option>
                  <option value="arrival">Arrival</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl whitespace-nowrap"
                >
                  Save
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Task list items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 group ${
                task.completed
                  ? 'bg-slate-50/70 border-slate-200 text-slate-400'
                  : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-xs'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className={`w-5 h-5 rounded-lg border mt-0.5 flex items-center justify-center transition-colors shrink-0 ${
                  task.completed
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-300 group-hover:border-blue-500 bg-white'
                }`}>
                  {task.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>

                <div className="min-w-0">
                  <p className={`text-xs font-bold ${task.completed ? 'line-through text-slate-400' : 'text-slate-900 group-hover:text-blue-700'}`}>
                    {task.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-1 text-[10px]">
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold uppercase">
                      {task.category}
                    </span>
                    {task.dueDate && (
                      <span className="text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Due: {task.dueDate}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(task.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-600 transition-opacity"
                title="Delete task"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Launchpad Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">Student Navigation Launchpad</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Visa Hub & CAS', view: 'visa_hub', icon: ShieldCheck, color: 'text-blue-600 bg-blue-50' },
            { label: 'Document Vault', view: 'document_vault', icon: FileCheck, color: 'text-purple-600 bg-purple-50' },
            { label: 'Cost Calculator', view: 'budget', icon: Calculator, color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Accommodation', view: 'accommodation', icon: Building, color: 'text-amber-600 bg-amber-50' },
            { label: 'First 72h Guide', view: 'travel_arrival', icon: Plane, color: 'text-rose-600 bg-rose-50' },
            { label: 'UK CV Builder', view: 'cv_builder', icon: Briefcase, color: 'text-indigo-600 bg-indigo-50' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveView(item.view as any)}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all text-left space-y-2 group"
              >
                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center font-bold`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-slate-900 group-hover:text-blue-700">{item.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Gamification Achievements */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-extrabold text-slate-900">Milestone Achievements</h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {gamificationBadges.filter(b => b.achieved).length} of {gamificationBadges.length} unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {gamificationBadges.map((badge, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border text-center space-y-1.5 transition-all ${
                badge.achieved
                  ? 'bg-amber-50/60 border-amber-200 text-amber-950'
                  : 'bg-slate-50 border-slate-200 text-slate-400 opacity-60'
              }`}
            >
              <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center ${
                badge.achieved ? 'bg-amber-500 text-white shadow-xs' : 'bg-slate-200 text-slate-400'
              }`}>
                <Award className="w-4 h-4" />
              </div>
              <p className="text-xs font-bold">{badge.title}</p>
              <p className="text-[10px] text-slate-500 leading-tight">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
