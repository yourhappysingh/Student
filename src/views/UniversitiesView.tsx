import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, Search, MapPin, Award, Star, 
  ExternalLink, Bookmark, BookmarkCheck, Users, 
  DollarSign, CheckCircle2, ChevronRight, X, Building, Info 
} from 'lucide-react';
import { University } from '../types';

export const UniversitiesView: React.FC = () => {
  const { 
    universities, courses, formatCurrency, savedItems, 
    toggleSaveItem, isItemSaved, setSelectedUniversitySlug, 
    setActiveView 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [russellGroupOnly, setRussellGroupOnly] = useState(false);
  const [activeUniModal, setActiveUniModal] = useState<University | null>(null);

  const regions = ['All', 'North West England', 'Greater London', 'Yorkshire', 'West Midlands', 'Scotland', 'South West England'];

  const filtered = universities.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          u.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || u.region === selectedRegion;
    const matchesRussell = !russellGroupOnly || u.russellGroup;
    return matchesSearch && matchesRegion && matchesRussell;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>UK Higher Education Discovery</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Explore UK Universities
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Filter by Russell Group standing, Indian academic entry criteria, living costs, and active Indian student communities.
            </p>
          </div>

          <button
            onClick={() => setActiveView('quiz_course')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
          >
            <span>Take Course Match Quiz</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="pt-2 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by university name, city (e.g. Manchester, London, Leeds)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 focus:bg-white"
            >
              {regions.map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>

            <button
              onClick={() => setRussellGroupOnly(!russellGroupOnly)}
              className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                russellGroupOnly
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                  : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Russell Group Only
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Universities */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(uni => {
          const isSaved = isItemSaved('universityIds', uni.id);
          const uniCourses = courses.filter(c => c.universityId === uni.id);

          return (
            <div
              key={uni.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Image & Badges */}
                <div className="h-44 relative overflow-hidden bg-slate-100">
                  <img
                    src={uni.image}
                    alt={uni.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="bg-slate-900/90 backdrop-blur-xs text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-xs">
                      UK Rank #{uni.rankingUk}
                    </span>
                    <span className="bg-blue-900/90 backdrop-blur-xs text-cyan-200 text-[10px] font-bold px-2 py-1 rounded-md">
                      QS #{uni.rankingGlobal}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleSaveItem('universityIds', uni.id)}
                    className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white transition-colors"
                    title={isSaved ? 'Remove from saved' : 'Save university'}
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Bookmark className="w-4 h-4 text-slate-300" />
                    )}
                  </button>

                  {uni.russellGroup && (
                    <div className="absolute bottom-3 left-3 bg-gradient-to-r from-blue-700 to-indigo-700 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                      ★ Russell Group Member
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={uni.logo}
                      alt={uni.name}
                      className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-base group-hover:text-blue-700 transition-colors leading-snug">
                        {uni.name}
                      </h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" /> {uni.city}, {uni.country}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {uni.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                    <div className="bg-slate-50 p-2 rounded-xl">
                      <span className="text-[10px] text-slate-400 block">Avg. Tuition</span>
                      <span className="font-bold text-slate-900">{formatCurrency(uni.avgTuitionGbp)}/yr</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl">
                      <span className="text-[10px] text-slate-400 block">IELTS Min</span>
                      <span className="font-bold text-blue-600">{uni.ieltsMin}</span>
                    </div>
                  </div>

                  {uni.indianStudentSociety && (
                    <div className="flex items-center gap-2 text-[11px] text-emerald-800 bg-emerald-50 px-2.5 py-1.5 rounded-xl border border-emerald-100 font-medium">
                      <Users className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{uni.indianStudentSociety}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-5 pt-0 flex items-center gap-2">
                <button
                  onClick={() => setActiveUniModal(uni)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-bold text-xs transition-colors text-center"
                >
                  View Details & Courses ({uniCourses.length})
                </button>

                <a
                  href={uni.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                  title="Official University Website"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* University Detail Modal */}
      {activeUniModal && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveUniModal(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={activeUniModal.logo}
                  alt={activeUniModal.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                />
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{activeUniModal.name}</h2>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" /> {activeUniModal.city}, {activeUniModal.country} ({activeUniModal.region})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveUniModal(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {activeUniModal.description}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[11px] text-slate-400 block">UK Ranking</span>
                <span className="text-sm font-extrabold text-slate-900">#{activeUniModal.rankingUk}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[11px] text-slate-400 block">Global QS Rank</span>
                <span className="text-sm font-extrabold text-slate-900">#{activeUniModal.rankingGlobal}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[11px] text-slate-400 block">Avg. Living Cost</span>
                <span className="text-sm font-extrabold text-emerald-700">{formatCurrency(activeUniModal.avgLivingCostGbp)}/mo</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[11px] text-slate-400 block">Student Satisfaction</span>
                <span className="text-sm font-extrabold text-blue-700">{activeUniModal.studentSatisfaction}</span>
              </div>
            </div>

            {/* Indian Student Entry Benchmarks */}
            <div className="p-5 rounded-2xl bg-blue-50/80 border border-blue-200 space-y-2">
              <h4 className="font-bold text-blue-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-700" />
                <span>Standard Indian Entry Requirements</span>
              </h4>
              <p className="text-xs text-blue-900 leading-relaxed">
                • <strong>Undergraduate:</strong> 80%–88% in CBSE/ISC Class XII boards (state boards may require 85%+).<br />
                • <strong>Postgraduate:</strong> 60%–70% or 6.5–7.5 CGPA in Bachelor's from recognized Indian institutions (Tier-1 universities receive slight flexibility).<br />
                • <strong>English:</strong> Minimum IELTS {activeUniModal.ieltsMin} (or PTE equivalent). CBSE English 75%+ may qualify for waiver on selected courses.
              </p>
            </div>

            {/* Courses Offered */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">Available Sample Courses at this Institution</h4>
              <div className="space-y-2">
                {courses.filter(c => c.universityId === activeUniModal.id).map(c => (
                  <div key={c.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{c.title}</p>
                      <p className="text-[11px] text-slate-500">{c.level} • {c.duration} • Tuition: {formatCurrency(c.tuitionFeeGbp)}/yr</p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveUniModal(null);
                        setActiveView('courses');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
                    >
                      View Course
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Link */}
            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setActiveUniModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200"
              >
                Close
              </button>
              <a
                href={activeUniModal.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 inline-flex items-center gap-1.5"
              >
                <span>Visit Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
