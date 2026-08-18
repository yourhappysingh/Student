import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, X, GraduationCap, BookOpen, Award, Building, 
  Briefcase, FileText, HelpCircle, ArrowRight 
} from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const { 
    isSearchOpen, setIsSearchOpen, universities, courses, 
    scholarships, accommodations, jobs, articles, faqs, 
    setActiveView, setSelectedUniversitySlug, setSelectedCourseSlug 
  } = useApp();

  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const cleanQuery = query.toLowerCase().trim();

  const filteredUnis = cleanQuery 
    ? universities.filter(u => u.name.toLowerCase().includes(cleanQuery) || u.city.toLowerCase().includes(cleanQuery))
    : universities.slice(0, 3);

  const filteredCourses = cleanQuery
    ? courses.filter(c => c.title.toLowerCase().includes(cleanQuery) || c.subject.toLowerCase().includes(cleanQuery) || c.universityName.toLowerCase().includes(cleanQuery))
    : courses.slice(0, 3);

  const filteredScholarships = cleanQuery
    ? scholarships.filter(s => s.title.toLowerCase().includes(cleanQuery) || s.provider.toLowerCase().includes(cleanQuery))
    : scholarships.slice(0, 2);

  const filteredAccommodations = cleanQuery
    ? accommodations.filter(a => a.name.toLowerCase().includes(cleanQuery) || a.city.toLowerCase().includes(cleanQuery))
    : accommodations.slice(0, 2);

  const filteredArticles = cleanQuery
    ? articles.filter(a => a.title.toLowerCase().includes(cleanQuery) || a.category.toLowerCase().includes(cleanQuery))
    : articles.slice(0, 2);

  const filteredFaqs = cleanQuery
    ? faqs.filter(f => f.question.toLowerCase().includes(cleanQuery) || f.answer.toLowerCase().includes(cleanQuery))
    : faqs.slice(0, 2);

  return (
    <div 
      id="global-search-backdrop"
      className="fixed inset-0 bg-[#2D2926]/40 backdrop-blur-xs z-50 flex items-start justify-center p-4 pt-16 sm:pt-24"
      onClick={() => setIsSearchOpen(false)}
    >
      <div 
        id="global-search-dialog"
        className="bg-[#F9F8F4] rounded-3xl shadow-2xl w-full max-w-3xl border border-[#E5E2D9] overflow-hidden flex flex-col max-h-[80vh] animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="p-4 border-b border-[#E5E2D9] flex items-center gap-3 bg-[#F1EFE7]">
          <Search className="w-5 h-5 text-[#4A6741] shrink-0" />
          <input
            id="global-search-input"
            type="text"
            placeholder="Search universities, courses, visa rules, accommodation, scholarships, FAQs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-[#2D2926] placeholder:text-[#8C867A] focus:outline-hidden text-base font-medium"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 hover:bg-[#E5E2D9] rounded-md text-[#706C61]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-1 text-[11px] font-semibold text-[#706C61] bg-white border border-[#E5E2D9] rounded shadow-2xs">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-4 space-y-6 divide-y divide-[#E5E2D9]">
          {/* Courses */}
          {filteredCourses.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-[#8C867A] uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#4A6741]" />
                <span>Courses</span>
              </div>
              <div className="space-y-1.5">
                {filteredCourses.map(c => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedCourseSlug(c.slug);
                      setActiveView('course_detail');
                      setIsSearchOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-[#E9F0E6]/70 transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-semibold text-[#2D2926] text-sm group-hover:text-[#4A6741]">{c.title}</p>
                      <p className="text-xs text-[#706C61]">{c.universityName} • {c.city} • £{c.tuitionFeeGbp.toLocaleString()}/yr</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8C867A] group-hover:text-[#4A6741] group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Universities */}
          {filteredUnis.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="text-[11px] font-bold text-[#8C867A] uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#4A6741]" />
                <span>Universities</span>
              </div>
              <div className="space-y-1.5">
                {filteredUnis.map(u => (
                  <button
                    key={u.id}
                    onClick={() => {
                      setSelectedUniversitySlug(u.slug);
                      setActiveView('university_detail');
                      setIsSearchOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-[#E9F0E6]/70 transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <img src={u.logo} alt={u.name} className="w-8 h-8 rounded-lg object-cover border border-[#E5E2D9]" />
                      <div>
                        <p className="font-semibold text-[#2D2926] text-sm group-hover:text-[#4A6741]">{u.name}</p>
                        <p className="text-xs text-[#706C61]">UK Rank #{u.rankingUk} • {u.city} • {u.russellGroup ? 'Russell Group' : 'Top UK University'}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8C867A] group-hover:text-[#4A6741] group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Scholarships */}
          {filteredScholarships.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="text-[11px] font-bold text-[#8C867A] uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Scholarships</span>
              </div>
              <div className="space-y-1.5">
                {filteredScholarships.map(s => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setActiveView('scholarships');
                      setIsSearchOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-[#E9F0E6]/70 transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-semibold text-[#2D2926] text-sm group-hover:text-[#4A6741]">{s.title}</p>
                      <p className="text-xs text-[#706C61]">{s.amountDescription} • Provider: {s.provider}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8C867A] group-hover:text-[#4A6741] group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Accommodation */}
          {filteredAccommodations.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="text-[11px] font-bold text-[#8C867A] uppercase tracking-wider flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-[#4A6741]" />
                <span>Accommodation Listings</span>
              </div>
              <div className="space-y-1.5">
                {filteredAccommodations.map(a => (
                  <button
                    key={a.id}
                    onClick={() => {
                      setActiveView('accommodation');
                      setIsSearchOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-[#E9F0E6]/70 transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-semibold text-[#2D2926] text-sm group-hover:text-[#4A6741]">{a.name}</p>
                      <p className="text-xs text-[#706C61]">{a.city} • £{a.pricePerWeekGbp}/wk ({a.roomType}) • Bills Included: {a.billsIncluded ? 'Yes' : 'No'}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8C867A] group-hover:text-[#4A6741] group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Guides & FAQs */}
          {filteredArticles.length > 0 && (
            <div className="pt-4 space-y-2">
              <div className="text-[11px] font-bold text-[#8C867A] uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#706C61]" />
                <span>Guides & Official Knowledge</span>
              </div>
              <div className="space-y-1.5">
                {filteredArticles.map(art => (
                  <button
                    key={art.id}
                    onClick={() => {
                      setActiveView('knowledge_hub');
                      setIsSearchOpen(false);
                    }}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-[#E9F0E6]/70 transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <p className="font-semibold text-[#2D2926] text-sm group-hover:text-[#4A6741]">{art.title}</p>
                      <p className="text-xs text-[#706C61]">{art.category} • {art.readingTimeMin} min read</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#8C867A] group-hover:text-[#4A6741] group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#F1EFE7] border-t border-[#E5E2D9] text-xs text-[#8C867A] flex items-center justify-between">
          <span>Search across 50+ UK universities, courses, visa checklists, and guides</span>
          <div className="flex items-center gap-2">
            <span className="font-medium text-[#706C61]">India se UK tak</span>
          </div>
        </div>
      </div>
    </div>
  );
};
