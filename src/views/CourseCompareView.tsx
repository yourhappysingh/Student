import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  GitCompare, Trash2, BookOpen, CheckCircle2, 
  X, Plus, ExternalLink, ArrowRight 
} from 'lucide-react';

export const CourseCompareView: React.FC = () => {
  const { 
    comparedCourseIds, toggleCompareCourse, clearComparedCourses, 
    courses, formatCurrency, setActiveView, addApplication 
  } = useApp();

  const comparedCourses = courses.filter(c => comparedCourseIds.includes(c.id));

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <GitCompare className="w-3.5 h-3.5" />
              <span>Side-by-Side Analysis</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Compare UK Courses ({comparedCourses.length}/4)
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Evaluate tuition fees, living costs, entry criteria, modules, and work placement options.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveView('courses')}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add More Courses</span>
            </button>

            {comparedCourses.length > 0 && (
              <button
                onClick={clearComparedCourses}
                className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      {comparedCourses.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center space-y-4 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <GitCompare className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No Courses in Comparison</h3>
          <p className="text-xs text-slate-500">
            Select courses from our course catalog or university pages to compare fees, placement years, and IELTS requirements.
          </p>
          <button
            onClick={() => setActiveView('courses')}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs inline-flex items-center gap-2 shadow-xs"
          >
            <span>Explore Courses</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* Comparison Table */
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">
                <th className="p-4 sm:p-5 w-48 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Feature
                </th>
                {comparedCourses.map(c => (
                  <th key={c.id} className="p-4 sm:p-5 text-slate-900 align-top">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-extrabold text-sm text-slate-900 leading-snug">{c.title}</h4>
                        <button
                          onClick={() => toggleCompareCourse(c.id)}
                          className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-rose-600 shrink-0"
                          title="Remove course"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-blue-700 font-semibold">{c.universityName} • {c.city}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {/* Tuition Fee */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Tuition Fee</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4 font-extrabold text-slate-900 text-sm">
                    {formatCurrency(c.tuitionFeeGbp)}/year
                  </td>
                ))}
              </tr>

              {/* Study Level & Duration */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Level & Duration</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4 text-slate-700">
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-semibold mr-2">{c.level}</span>
                    <span>{c.duration}</span>
                  </td>
                ))}
              </tr>

              {/* Industry Placement Year */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Industry Placement</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4">
                    {c.placementOption ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                        <CheckCircle2 className="w-3.5 h-3.5" /> 1-Year Paid Placement
                      </span>
                    ) : (
                      <span className="text-slate-400">Standard 1-Year</span>
                    )}
                  </td>
                ))}
              </tr>

              {/* IELTS Requirement */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">English (IELTS)</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4 font-bold text-blue-700">
                    {c.ieltsScore}
                  </td>
                ))}
              </tr>

              {/* Intakes */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Available Intakes</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4 text-slate-800 font-medium">
                    {c.intakes.join(', ')}
                  </td>
                ))}
              </tr>

              {/* Indian Entry Benchmark */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Indian Entry Criteria</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4 text-slate-700 leading-relaxed">
                    {c.entryRequirementsIndian}
                  </td>
                ))}
              </tr>

              {/* Core Syllabus Modules */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Key Modules</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {c.modules.map((m, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px]">
                          {m}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Career Outcomes */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">UK Career Scope</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4 text-slate-600 leading-relaxed text-[11px]">
                    {c.careerProspects}
                  </td>
                ))}
              </tr>

              {/* Application Action */}
              <tr>
                <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Action</td>
                {comparedCourses.map(c => (
                  <td key={c.id} className="p-4">
                    <button
                      onClick={() => {
                        addApplication({
                          courseId: c.id,
                          courseTitle: c.title,
                          universityId: c.universityId,
                          universityName: c.universityName,
                          intake: c.intakes[0] || 'September 2025',
                          tuitionFeeGbp: c.tuitionFeeGbp
                        });
                        setActiveView('applications');
                      }}
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors text-center shadow-xs"
                    >
                      Apply for {c.intakes[0]}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
