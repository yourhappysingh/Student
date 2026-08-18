import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  UserCheck, CheckCircle2, Clock, AlertCircle, 
  Search, FileText, PhoneCall, Mail, Calendar, 
  ChevronRight, ShieldCheck, Sparkles, Filter, Plus 
} from 'lucide-react';
import { StudentProfile } from '../types';

export const AdvisorDeskView: React.FC = () => {
  const { studentProfile, formatCurrency, openAIAssistantWithPrompt } = useApp();
  const [selectedStudentId, setSelectedStudentId] = useState<string>('student-1');
  const [advisorNote, setAdvisorNote] = useState('');
  const [notesList, setNotesList] = useState<string[]>([
    'Verified CBSE 12th marksheet (88.4%). English waiver requested at Manchester.',
    'SBI Education loan letter sanctioned for ₹30,00,000. 28-day holding requirement satisfied.',
    'Completed pre-CAS mock interview. Student articulated course modules well.'
  ]);

  const studentsRoster = [
    {
      id: 'student-1',
      name: studentProfile.name || 'Aditi Sharma',
      email: studentProfile.email || 'aditi.sharma@example.com',
      city: studentProfile.currentCity || 'Mumbai',
      targetDegree: studentProfile.intendedSubject || 'MSc Data Science',
      targetIntake: studentProfile.targetIntake || 'September 2025',
      targetUni: 'University of Manchester',
      stage: 'Stage 4: Visa & CAS',
      status: 'CAS Pending',
      complianceScore: '92%',
      urgentAction: 'Upload TB clearance certificate'
    },
    {
      id: 'student-2',
      name: 'Vikramaditya Roy',
      email: 'vikram.roy@example.com',
      city: 'Bengaluru',
      targetDegree: 'MSc Advanced Computer Science',
      targetIntake: 'September 2025',
      targetUni: 'Imperial College London',
      stage: 'Stage 3: Offers Received',
      status: 'Conditional Offer',
      complianceScore: '78%',
      urgentAction: 'Submit final 8th sem B.Tech marksheet'
    },
    {
      id: 'student-3',
      name: 'Simran Kaur',
      email: 'simran.k@example.com',
      city: 'Chandigarh',
      targetDegree: 'MSc International Business',
      targetIntake: 'September 2025',
      targetUni: 'University of Leeds',
      stage: 'Stage 5: Visa Granted',
      status: 'Visa Approved (eVisa ready)',
      complianceScore: '100%',
      urgentAction: 'Book PBSA student accommodation'
    }
  ];

  const currentStudent = studentsRoster.find(s => s.id === selectedStudentId) || studentsRoster[0];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!advisorNote.trim()) return;
    setNotesList([advisorNote.trim(), ...notesList]);
    setAdvisorNote('');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2">
              <UserCheck className="w-3.5 h-3.5" />
              <span>Certified Study Abroad Counselor Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Advisor & Agency Workspace
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Oversee candidate application pipelines, compliance verification, 28-day financial audits, and CAS readiness.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 px-4 py-2.5 rounded-2xl text-center">
            <span className="text-[10px] text-slate-400 block font-bold uppercase">Active Applicants</span>
            <span className="text-lg font-black text-cyan-300">3 Candidates</span>
          </div>
        </div>
      </div>

      {/* Roster & Details Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Candidates List */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-slate-900 text-sm">Assigned Student Candidates</h3>
          <div className="space-y-3">
            {studentsRoster.map(s => {
              const isSelected = s.id === selectedStudentId;

              return (
                <div
                  key={s.id}
                  onClick={() => setSelectedStudentId(s.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 select-none ${
                    isSelected
                      ? 'bg-blue-50 border-blue-400 shadow-md ring-2 ring-blue-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm">{s.name}</h4>
                      <p className="text-[11px] text-slate-500">{s.city} • {s.targetIntake}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold">
                      {s.complianceScore} Ready
                    </span>
                  </div>

                  <div className="text-xs text-blue-700 font-semibold">
                    {s.targetUni}
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-100">
                    <span className="text-slate-500">{s.stage}</span>
                    <span className="text-rose-600 font-bold">{s.urgentAction}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Candidate Profile Deep Dive & Audit */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            {/* Student Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase">
                  {currentStudent.status}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 mt-1">{currentStudent.name}</h2>
                <p className="text-xs text-slate-500">{currentStudent.email} • From {currentStudent.city}, India</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAIAssistantWithPrompt(`Generate a mock UKVI pre-CAS interview questionnaire for ${currentStudent.name} applying to ${currentStudent.targetUni} for ${currentStudent.targetDegree}`)}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Pre-CAS Mock Q&A</span>
                </button>
              </div>
            </div>

            {/* Compliance Audit Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-slate-400 font-semibold text-[10px] uppercase">Target Program</span>
                <p className="font-bold text-slate-900">{currentStudent.targetDegree}</p>
                <p className="text-[11px] text-blue-700 font-semibold">{currentStudent.targetUni}</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-slate-400 font-semibold text-[10px] uppercase">28-Day Holding Audit</span>
                <p className="font-bold text-emerald-700">Audit Passed (₹32 Lakh)</p>
                <p className="text-[11px] text-slate-500">SBI Education Loan Letter</p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                <span className="text-slate-400 font-semibold text-[10px] uppercase">TB Clearance</span>
                <p className="font-bold text-amber-700">Appointment Scheduled</p>
                <p className="text-[11px] text-slate-500">Max Medcentre, Delhi</p>
              </div>
            </div>

            {/* Advisor Case Notes */}
            <div className="space-y-4 pt-2">
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                Counselor Case Notes & Milestones
              </h4>

              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add counseling note, visa interview feedback, or condition update..."
                  value={advisorNote}
                  onChange={(e) => setAdvisorNote(e.target.value)}
                  className="flex-1 px-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:bg-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  Log Note
                </button>
              </form>

              <div className="space-y-2">
                {notesList.map((note, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
