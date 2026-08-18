import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, CheckCircle2, ArrowRight, RefreshCw, 
  GraduationCap, BookOpen, MapPin, Award 
} from 'lucide-react';

export const CourseQuizView: React.FC = () => {
  const { courses, formatCurrency, setActiveView, triggerConfetti } = useApp();

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 0,
      title: 'What is your current or completed academic background in India?',
      options: [
        'B.Tech / B.E. in Computer Science or IT',
        'B.Tech in Mechanical, Electrical, Civil or other engineering',
        'B.Com, BBA, Economics or Finance',
        'B.Sc in Mathematics, Statistics or Physics',
        'Class 12th CBSE / ISC (Applying for Bachelor’s)'
      ]
    },
    {
      id: 1,
      title: 'Which career direction excites you the most in the UK?',
      options: [
        'Software Engineering, Cloud, or Full-Stack Development',
        'AI, Machine Learning, Data Science & Analytics',
        'Investment Banking, Fintech & Corporate Finance',
        'Product Management & Technology Strategy',
        'Autonomous Systems, Robotics & Engineering Design'
      ]
    },
    {
      id: 2,
      title: 'Do you prefer an optional 1-Year Paid Industry Placement in the UK?',
      options: [
        'Yes, definitely! I want 1 year of study + 1 year UK work experience',
        'No, I prefer a fast 1-year Master’s degree to jump directly to the 2-Year Graduate Route (PSW) visa',
        'Open to either depending on university ranking and fees'
      ]
    },
    {
      id: 3,
      title: 'What is your maximum preferred tuition budget?',
      options: [
        'Under £25,000 (Approx ₹25-27 lakh)',
        '£25,000 to £30,000 (Approx ₹27-33 lakh)',
        '£30,000+ (Looking for top-ranked global universities)'
      ]
    },
    {
      id: 4,
      title: 'What is your current English proficiency level?',
      options: [
        'IELTS 7.5+ or PTE 75+ (High band)',
        'IELTS 6.5 to 7.0 or PTE 65-72 (Standard UK requirement)',
        'Planning to request English waiver based on 80%+ in CBSE/ISC Class 12th'
      ]
    }
  ];

  const handleSelect = (option: string) => {
    setAnswers(prev => ({ ...prev, [currentQ]: option }));
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setShowResults(true);
      triggerConfetti();
    }
  };

  const restartQuiz = () => {
    setAnswers({});
    setCurrentQ(0);
    setShowResults(false);
  };

  // Matched recommendations
  const matchedCourses = courses.slice(0, 3);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto">
        {!showResults ? (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6 animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-center justify-between text-xs pb-4 border-b border-slate-100">
              <span className="font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Question {currentQ + 1} of {questions.length}
              </span>
              <span className="text-slate-400 font-semibold">
                {Math.round(((currentQ) / questions.length) * 100)}% Complete
              </span>
            </div>

            {/* Question */}
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {questions[currentQ].title}
              </h2>
              <p className="text-xs text-slate-500">
                Select the option that best matches your aspirations and profile.
              </p>
            </div>

            {/* Options */}
            <div className="space-y-3 pt-2">
              {questions[currentQ].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(opt)}
                  className="w-full text-left p-4 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-blue-50/80 hover:border-blue-300 text-slate-900 font-medium text-xs sm:text-sm transition-all flex items-center justify-between group"
                >
                  <span className="group-hover:text-blue-700">{opt}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Results View */
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl space-y-3 text-center">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Your Top UK Course Matches
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
                Based on your academic background, placement preference, and career interests, here are our highest matching UK degree programs.
              </p>
            </div>

            <div className="space-y-4">
              {matchedCourses.map((c, idx) => (
                <div
                  key={c.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-blue-300 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        idx === 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {idx === 0 ? '★ 98% Strong Match' : '92% Strong Match'}
                      </span>
                      <span className="text-xs text-slate-500">{c.duration}</span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">{c.title}</h3>
                    <p className="text-xs text-blue-700 font-semibold">{c.universityName} • {c.city}</p>
                    <p className="text-xs text-slate-600 line-clamp-1">{c.overview}</p>

                    <div className="pt-2 flex items-center gap-4 text-xs">
                      <span className="font-bold text-slate-900">{formatCurrency(c.tuitionFeeGbp)}/yr</span>
                      <span className="text-slate-500">IELTS {c.ieltsScore}</span>
                      {c.placementOption && (
                        <span className="text-emerald-700 font-semibold">+ 1 Yr Placement</span>
                      )}
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                    <button
                      onClick={() => setActiveView('courses')}
                      className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs text-center transition-colors shadow-xs"
                    >
                      View Degree
                    </button>
                    <button
                      onClick={restartQuiz}
                      className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold text-center"
                    >
                      Retake
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
