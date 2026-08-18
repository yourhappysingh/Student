import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bookmark, GraduationCap, BookOpen, Home, 
  Award, Trash2, ExternalLink, ArrowRight, Sparkles 
} from 'lucide-react';

export const SavedItemsView: React.FC = () => {
  const { 
    savedItems, universities, courses, accommodations, 
    scholarships, formatCurrency, toggleSaveItem, setActiveView 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'universities' | 'courses' | 'accommodations' | 'scholarships'>('all');

  const savedUnis = universities.filter(u => savedItems.universityIds.includes(u.id));
  const savedCourses = courses.filter(c => savedItems.courseIds.includes(c.id));
  const savedAccs = accommodations.filter(a => savedItems.accommodationIds.includes(a.id));
  const savedSchols = scholarships.filter(s => savedItems.scholarshipIds.includes(s.id));

  const totalSavedCount = savedUnis.length + savedCourses.length + savedAccs.length + savedSchols.length;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Bookmark className="w-3.5 h-3.5" />
              <span>Personal Shortlist Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              My Saved Shortlists ({totalSavedCount})
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Your bookmarked UK universities, degree programs, student housing, and target scholarships.
            </p>
          </div>

          <button
            onClick={() => setActiveView('compare')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
          >
            <span>Compare Shortlisted Degrees</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Filters */}
        <div className="flex gap-2 overflow-x-auto pt-2 no-scrollbar">
          {[
            { id: 'all', label: `All Saved (${totalSavedCount})` },
            { id: 'universities', label: `Universities (${savedUnis.length})` },
            { id: 'courses', label: `Courses (${savedCourses.length})` },
            { id: 'accommodations', label: `Accommodation (${savedAccs.length})` },
            { id: 'scholarships', label: `Scholarships (${savedSchols.length})` }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {totalSavedCount === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-4 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Bookmark className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Saved Items Yet</h3>
          <p className="text-xs text-slate-500">
            Bookmark institutions, courses, and housing options across the platform using the bookmark icon to compare and review them here.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => setActiveView('universities')}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-xs"
            >
              Browse Universities
            </button>
            <button
              onClick={() => setActiveView('courses')}
              className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
            >
              Browse Courses
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Universities Section */}
          {(activeTab === 'all' || activeTab === 'universities') && savedUnis.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                <span>Shortlisted Universities ({savedUnis.length})</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedUnis.map(u => (
                  <div key={u.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{u.name}</h4>
                      <p className="text-xs text-slate-500">{u.city} • UK Rank #{u.rankingUk}</p>
                    </div>
                    <button
                      onClick={() => toggleSaveItem('universityIds', u.id)}
                      className="p-2 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Courses Section */}
          {(activeTab === 'all' || activeTab === 'courses') && savedCourses.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <span>Shortlisted Degrees & Courses ({savedCourses.length})</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedCourses.map(c => (
                  <div key={c.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{c.title}</h4>
                      <p className="text-xs text-blue-700 font-semibold">{c.universityName} • {c.city}</p>
                      <p className="text-xs text-slate-500 mt-1">Tuition: {formatCurrency(c.tuitionFeeGbp)}/yr • IELTS: {c.ieltsScore}</p>
                    </div>
                    <button
                      onClick={() => toggleSaveItem('courseIds', c.id)}
                      className="p-2 text-slate-400 hover:text-rose-600 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
