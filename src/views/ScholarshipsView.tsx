import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Award, Search, Calendar, ExternalLink, Bookmark, 
  BookmarkCheck, DollarSign, CheckCircle2, ChevronRight, Sparkles 
} from 'lucide-react';
import { OfficialSourceBadge } from '../components/OfficialSourceBadge';
import { DisclaimerBox } from '../components/DisclaimerBox';

export const ScholarshipsView: React.FC = () => {
  const { scholarships, formatCurrency, savedItems, toggleSaveItem, isItemSaved } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const filtered = scholarships.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.applicableSubjects.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLevel = selectedLevel === 'All' || s.applicableLevel === selectedLevel || s.applicableLevel === 'All Levels';
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="w-3.5 h-3.5" />
              <span>Scholarships & Financial Aid</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              UK Scholarships for Indian Students
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Explore GREAT Scholarships India, British Council awards, Chevening, and university merit waivers.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <OfficialSourceBadge
              name="British Council Study UK"
              url="https://www.britishcouncil.in/study-uk/scholarships"
            />
          </div>
        </div>

        {/* Search & Filter */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by scholarship name, provider (e.g. GREAT, Chevening, Dean's Award)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white"
            />
          </div>

          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-700"
          >
            <option value="All">All Study Levels</option>
            <option value="Postgraduate">Postgraduate (Master's)</option>
            <option value="Undergraduate">Undergraduate</option>
          </select>
        </div>
      </div>

      <DisclaimerBox type="finance" />

      {/* Scholarships Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(s => {
          const isSaved = isItemSaved('scholarshipIds', s.id);

          return (
            <div
              key={s.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-5 hover:border-amber-300 hover:shadow-lg transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase">
                      {s.provider}
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-amber-700 transition-colors leading-snug">
                      {s.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => toggleSaveItem('scholarshipIds', s.id)}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors shrink-0"
                    title={isSaved ? 'Saved' : 'Save scholarship'}
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Bookmark className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </div>

                {/* Amount Banner */}
                <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between">
                  <span className="text-xs text-amber-900 font-semibold">Scholarship Value:</span>
                  <span className="text-base font-extrabold text-amber-950">{s.amountDescription}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {s.description}
                </p>

                {/* Key Details */}
                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-400 font-medium">Eligible Criteria: </span>
                    <span className="text-slate-800 font-medium">{s.eligibility}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-slate-400 font-medium">Subjects: </span>
                    {s.applicableSubjects.map((sub, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px]">
                        {sub}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-rose-700 font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Application Deadline: {s.deadline}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400 font-medium">Verified for Indian Applicants</span>
                <a
                  href={s.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs inline-flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <span>Apply on Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
