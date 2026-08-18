import React from 'react';
import { useApp } from '../context/AppContext';
import { UserCheck, Shield, Sparkles, GraduationCap, ArrowRight } from 'lucide-react';
import { UserRole } from '../types';

export const RoleSwitcherBar: React.FC = () => {
  const { currentRole, switchRole, currentUser, activeView, setActiveView } = useApp();

  return (
    <div 
      id="role-switcher-banner"
      className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 z-40 sticky top-0"
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-900/60 border border-blue-700/60 text-blue-300 font-semibold uppercase tracking-wider text-[10px]">
          Demo Persona Switcher
        </span>
        <span className="hidden sm:inline text-slate-400">Viewing as:</span>
        <span className="font-medium text-white flex items-center gap-1.5">
          {currentRole === 'student' && <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />}
          {currentRole === 'advisor' && <UserCheck className="w-3.5 h-3.5 text-blue-400" />}
          {currentRole === 'admin' && <Shield className="w-3.5 h-3.5 text-purple-400" />}
          {currentUser.name} ({currentRole.toUpperCase()})
        </span>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
        <span className="text-slate-400 mr-1 hidden md:inline">Switch Role:</span>
        <button
          id="btn-role-student"
          onClick={() => switchRole('student')}
          className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 font-medium ${
            currentRole === 'student'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
        >
          <GraduationCap className="w-3 h-3" />
          <span>Student (Rahul)</span>
        </button>

        <button
          id="btn-role-advisor"
          onClick={() => switchRole('advisor')}
          className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 font-medium ${
            currentRole === 'advisor'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
        >
          <UserCheck className="w-3 h-3" />
          <span>Advisor (Dr. Neha)</span>
        </button>

        <button
          id="btn-role-admin"
          onClick={() => switchRole('admin')}
          className={`px-2.5 py-1 rounded-md transition-all flex items-center gap-1 font-medium ${
            currentRole === 'admin'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
          }`}
        >
          <Shield className="w-3 h-3" />
          <span>Admin (Aditi CMS)</span>
        </button>

        {activeView === 'landing' && (
          <button
            onClick={() => setActiveView('dashboard')}
            className="ml-2 px-2.5 py-1 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white font-medium flex items-center gap-1"
          >
            <span>Open Dashboard</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};
