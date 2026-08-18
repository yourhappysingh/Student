import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BookOpen, Search, Filter, GitCompare, Bookmark, 
  BookmarkCheck, Star, Clock, Award, CheckCircle2, 
  ChevronRight, ExternalLink, X, Plus, Sparkles 
} from 'lucide-react';
import { Course } from '../types';

export const CoursesView: React.FC = () => {
  const { 
    courses, formatCurrency, currency, comparedCourseIds, 
    toggleCompareCourse, savedItems, toggleSaveItem, 
    isItemSaved, setActiveView, addApplication 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [placementOnly, setPlacementOnly] = useState(false);
  const [scholarshipOnly, setScholarshipOnly] = useState(false);
  const [activeCourseModal, setActiveCourseModal] = useState<Course | null>(null);

  const subjects = ['All', 'Computer Science', 'Data Science', 'Artificial Intelligence', 'Management', 'Finance', 'Engineering', 'Marketing'];
  const levels = ['All', 'Postgraduate', 'Undergraduate'];

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.universityName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || c.subject.toLowerCase().includes(selectedSubject.toLowerCase());
    const matchesLevel = selectedLevel === 'All' || c.level === selectedLevel;
    const matchesPlacement = !placementOnly || c.placementOption;
    const matchesScholarship = !scholarshipOnly || c.scholarshipAvailable;
    return matchesSearch && matchesSubject && matchesLevel && matchesPlacement && matchesScholarship;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <BookOpen className="w-3.5 h-3.5" />
              <span>UK Degrees & Courses Database</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Discover UK Courses
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Compare tuition fees in {currency}, course modules, industry placements, and IELTS entry benchmarks.
            </p>
          </div>

          {comparedCourseIds.length > 0 && (
            <button
              onClick={() => setActiveView('compare')}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-2 shadow-md"
            >
              <GitCompare className="w-4 h-4" />
              <span>Compare Selected ({comparedCourseIds.length})</span>
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="pt-2 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by degree title (e.g. MSc Data Science, Advanced CS), university, or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700"
            >
              {subjects.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700"
            >
              {levels.map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>

            <button
              onClick={() => setPlacementOnly(!placementOnly)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                placementOnly
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              1-Year Placement Option
            </button>

            <button
              onClick={() => setScholarshipOnly(!scholarshipOnly)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                scholarshipOnly
                  ? 'bg-amber-600 border-amber-600 text-white'
                  : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Scholarships Available
            </button>
          </div>
        </div>
      </div>

      {/* Courses List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCourses.map(course => {
          const isCompared = comparedCourseIds.includes(course.id);
          const isSaved = isItemSaved('courseIds', course.id);

          return (
            <div
              key={course.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-lg transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold uppercase">
                        {course.level}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold">
                        {course.duration}
                      </span>
                      {course.placementOption && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          + 1 Yr Placement
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-base sm:text-lg group-hover:text-blue-700 transition-colors leading-snug">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-semibold mt-0.5">
                      {course.universityName} • <span className="text-slate-500">{course.city}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => toggleSaveItem('courseIds', course.id)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      title={isSaved ? 'Saved' : 'Save course'}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Bookmark className="w-4 h-4 text-slate-400" />
                      )}
                    </button>

                    <button
                      onClick={() => toggleCompareCourse(course.id)}
                      className={`p-2 rounded-xl transition-colors ${
                        isCompared
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                      }`}
                      title={isCompared ? 'Remove from comparison' : 'Compare course'}
                    >
                      <GitCompare className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {course.overview}
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 block font-medium">Tuition Fee</span>
                    <span className="font-bold text-slate-900 text-xs sm:text-sm">
                      {formatCurrency(course.tuitionFeeGbp)}/yr
                    </span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 block font-medium">IELTS Min</span>
                    <span className="font-bold text-blue-600 text-xs sm:text-sm">{course.ieltsScore}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 block font-medium">Target Intake</span>
                    <span className="font-bold text-indigo-700 text-xs">{course.intakes.join(', ')}</span>
                  </div>
                </div>

                {/* Indian Entry Criteria Snapshot */}
                <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 text-[11px] text-blue-900 font-medium">
                  <strong>Indian Entry Benchmark:</strong> {course.entryRequirementsIndian}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => setActiveCourseModal(course)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-bold text-xs transition-colors text-center"
                >
                  View Modules & Career Scope
                </button>

                <button
                  onClick={() => {
                    addApplication({
                      courseId: course.id,
                      courseTitle: course.title,
                      universityId: course.universityId,
                      universityName: course.universityName,
                      intake: course.intakes[0] || 'September 2025',
                      tuitionFeeGbp: course.tuitionFeeGbp
                    });
                    setActiveView('applications');
                  }}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shadow-xs"
                >
                  Add to Applications
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Course Detail Modal */}
      {activeCourseModal && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setActiveCourseModal(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold uppercase">
                    {activeCourseModal.level}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">
                    {activeCourseModal.duration} • {activeCourseModal.city}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">{activeCourseModal.title}</h2>
                <p className="text-xs text-blue-600 font-bold mt-0.5">{activeCourseModal.universityName}</p>
              </div>
              <button
                onClick={() => setActiveCourseModal(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {activeCourseModal.overview}
            </p>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Tuition Fee</span>
                <span className="font-extrabold text-slate-900">{formatCurrency(activeCourseModal.tuitionFeeGbp)}/yr</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">IELTS Score</span>
                <span className="font-extrabold text-blue-600">{activeCourseModal.ieltsScore}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Application Fee</span>
                <span className="font-extrabold text-emerald-700">{activeCourseModal.applicationFeeGbp ? `£${activeCourseModal.applicationFeeGbp}` : 'Free'}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block">Placement Available</span>
                <span className="font-extrabold text-purple-700">{activeCourseModal.placementOption ? 'Yes (1 Year)' : 'No'}</span>
              </div>
            </div>

            {/* Modules list */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-900 text-sm">Key Syllabus & Core Modules</h4>
              <div className="flex flex-wrap gap-2">
                {activeCourseModal.modules.map((mod, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-xs font-medium">
                    {mod}
                  </span>
                ))}
              </div>
            </div>

            {/* Career prospects */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-900 text-sm">Career & Graduate Outcomes in the UK</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeCourseModal.careerProspects}
              </p>
            </div>

            {/* Entry Requirement */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5 text-xs text-amber-950">
              <p className="font-bold text-amber-900">Specific Indian Admission Requirements</p>
              <p>{activeCourseModal.entryRequirementsIndian}</p>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                onClick={() => setActiveCourseModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
              >
                Close
              </button>

              <button
                onClick={() => {
                  addApplication({
                    courseId: activeCourseModal.id,
                    courseTitle: activeCourseModal.title,
                    universityId: activeCourseModal.universityId,
                    universityName: activeCourseModal.universityName,
                    intake: activeCourseModal.intakes[0] || 'September 2025',
                    tuitionFeeGbp: activeCourseModal.tuitionFeeGbp
                  });
                  setActiveCourseModal(null);
                  setActiveView('applications');
                }}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs"
              >
                Start Application Track
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
