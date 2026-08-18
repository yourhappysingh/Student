import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileCheck, Plus, CheckCircle2, Clock, AlertCircle, 
  ChevronRight, ExternalLink, DollarSign, ArrowRight 
} from 'lucide-react';
import { DisclaimerBox } from '../components/DisclaimerBox';

export const ApplicationsView: React.FC = () => {
  const { applications, updateApplicationStatus, addApplication, formatCurrency, setActiveView } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUniName, setNewUniName] = useState('');
  const [newCourseName, setNewCourseName] = useState('');
  const [newIntake, setNewIntake] = useState('September 2025');
  const [newDeposit, setNewDeposit] = useState('2000');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUniName || !newCourseName) return;
    addApplication({
      courseTitle: newCourseName,
      universityName: newUniName,
      intake: newIntake,
      status: 'Application Submitted',
      depositAmountGbp: Number(newDeposit) || 2000,
      offerConditions: ['Submit final semester marksheets', 'Fulfill UKVI English requirement']
    });
    setNewUniName('');
    setNewCourseName('');
    setShowAddModal(false);
  };

  const statuses = [
    'Application Draft',
    'Application Submitted',
    'Conditional Offer',
    'Unconditional Offer',
    'Offer Accepted',
    'Deposit Paid',
    'Pre-CAS Questionnaire Done',
    'CAS Issued',
    'Visa Granted'
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <FileCheck className="w-3.5 h-3.5" />
              <span>Offer & CAS Tracker</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              University Applications ({applications.length})
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Track offer conditions, tuition deposit deadlines, and CAS (Confirmation of Acceptance for Studies) release.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Track New Application</span>
          </button>
        </div>
      </div>

      <DisclaimerBox type="visa" />

      {/* Applications Cards */}
      <div className="space-y-6">
        {applications.map(app => (
          <div
            key={app.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6 hover:border-blue-300 transition-all"
          >
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold">
                    {app.status}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">• Intake: {app.intake}</span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">{app.courseTitle}</h3>
                <p className="text-sm font-semibold text-blue-700 mt-0.5">{app.universityName}</p>
              </div>

              {/* Status Updater Select */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-medium">Update Status:</span>
                <select
                  value={app.status}
                  onChange={(e) => updateApplicationStatus(app.id, e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 focus:bg-white"
                >
                  {statuses.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Application Data Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* Deposit details */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span className="text-slate-400 font-semibold text-[10px] uppercase">Tuition Deposit</span>
                <p className="text-base font-extrabold text-slate-900">
                  {formatCurrency(app.depositAmountGbp || 2000)}
                </p>
                <p className="text-[11px] text-slate-500">
                  Deadline: {app.depositDeadline || '15 April 2025'}
                </p>
              </div>

              {/* CAS Status */}
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 space-y-1">
                <span className="text-blue-700 font-semibold text-[10px] uppercase">CAS Reference</span>
                <p className="text-base font-extrabold text-blue-950 font-mono">
                  {app.casNumber || 'Pending Deposit Clearance'}
                </p>
                <p className="text-[11px] text-blue-800">
                  Required for Student Visa Application
                </p>
              </div>

              {/* Application Date */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span className="text-slate-400 font-semibold text-[10px] uppercase">Submission Date</span>
                <p className="text-sm font-bold text-slate-800">{app.appliedDate}</p>
                <p className="text-[11px] text-slate-500">Self-managed on University Portal</p>
              </div>
            </div>

            {/* Offer conditions */}
            {app.offerConditions && app.offerConditions.length > 0 && (
              <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-2">
                <h4 className="font-bold text-amber-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-amber-700" />
                  <span>Conditions to satisfy for Unconditional Offer</span>
                </h4>
                <ul className="space-y-1 text-xs text-amber-900">
                  {app.offerConditions.map((cond: string, i: number) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                      <span>{cond}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Notes & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
              <p className="text-slate-500 italic">{app.notes}</p>
              <button
                onClick={() => setActiveView('visa_hub')}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Proceed to Visa Hub & CAS Checks</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 border border-slate-200 shadow-2xl animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-extrabold text-slate-900">Track New Application</h3>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">University Name *</label>
                <input
                  type="text"
                  placeholder="e.g. University of Manchester, King's College London"
                  value={newUniName}
                  onChange={(e) => setNewUniName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Course Title *</label>
                <input
                  type="text"
                  placeholder="e.g. MSc Data Science, MSc Finance"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Intake</label>
                  <select
                    value={newIntake}
                    onChange={(e) => setNewIntake(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  >
                    <option>September 2025</option>
                    <option>January 2026</option>
                    <option>September 2026</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tuition Deposit (£)</label>
                  <input
                    type="number"
                    value={newDeposit}
                    onChange={(e) => setNewDeposit(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
