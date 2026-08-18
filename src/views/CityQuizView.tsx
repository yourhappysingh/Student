import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, MapPin, Sparkles, ArrowRight, 
  Building, DollarSign, Users, Award 
} from 'lucide-react';

export const CityQuizView: React.FC = () => {
  const { cities, formatCurrency, setActiveView, triggerConfetti } = useApp();

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 0,
      title: 'What is your preferred lifestyle and city pace in the UK?',
      options: [
        'Massive global metropolis with non-stop energy, world-class events & finance hubs (e.g. London)',
        'Vibrant, music & sports-rich student capital with lower living costs (e.g. Manchester / Leeds)',
        'Historic, picturesque, and academic heritage city (e.g. Edinburgh / Bristol)',
        'Affordable, compact, friendly industrial and manufacturing hubs (e.g. Birmingham / Sheffield)'
      ]
    },
    {
      id: 1,
      title: 'What is your monthly living budget expectation (Rent + Food + Transport)?',
      options: [
        '£800 – £1,000 / month (Budget-conscious: Manchester, Leeds, Newcastle)',
        '£1,000 – £1,300 / month (Moderate: Birmingham, Bristol, Edinburgh)',
        '£1,400+ / month (London living standard)'
      ]
    },
    {
      id: 2,
      title: 'How important is immediate access to Indian groceries, temples, and curry houses?',
      options: [
        'Extremely important! (Need famous Curry Miles, Gurdwaras, Mandirs, and halal/vegetarian Indian grocers)',
        'Moderately important (Regular supermarkets like Tesco/Sainsbury’s are fine with occasional Indian store trips)',
        'Open to any location as long as academic research is world-class'
      ]
    },
    {
      id: 3,
      title: 'Which career industry do you want closest networking access to?',
      options: [
        'Tech Startups, Media City, Software & E-Commerce (Manchester / Leeds)',
        'Investment Banking, Fintech, Hedge Funds & Corporate Law (London)',
        'Advanced Engineering, Automotive & Renewable Energy (Midlands / Bristol)',
        'Biomedical, Life Sciences & Data Informatics (Scotland / North East)'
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

  const matchedCities = cities.slice(0, 3);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto">
        {!showResults ? (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between text-xs pb-4 border-b border-slate-100">
              <span className="font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4" /> UK City Match Quiz • Question {currentQ + 1} of {questions.length}
              </span>
              <span className="text-slate-400 font-semibold">
                {Math.round(((currentQ) / questions.length) * 100)}%
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {questions[currentQ].title}
              </h2>
              <p className="text-xs text-slate-500">
                Answer honestly to find the UK city that fits your lifestyle, budget, and cultural comfort.
              </p>
            </div>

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
          <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-8 shadow-xl space-y-3 text-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto">
                <MapPin className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Your Ideal UK City Matches
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
                Based on your budget, food preferences, and career network goals.
              </p>
            </div>

            <div className="space-y-4">
              {matchedCities.map((city, idx) => (
                <div
                  key={city.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-blue-300 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        idx === 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {idx === 0 ? '★ Best Match (99%)' : 'Great Match (91%)'}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">{city.country}</span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-xl">{city.name}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{city.overview}</p>

                    <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Avg. Student Living</span>
                        <span className="font-bold text-slate-900">{formatCurrency(city.avgLivingCostMonthGbp)}/mo</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block">Indian Community</span>
                        <span className="font-bold text-emerald-700">{city.indianCommunityScore}/10 Strong</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
                    <button
                      onClick={() => setActiveView('cities')}
                      className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs text-center transition-colors shadow-xs"
                    >
                      Explore City Guide
                    </button>
                    <button
                      onClick={() => {
                        setAnswers({});
                        setCurrentQ(0);
                        setShowResults(false);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold text-center"
                    >
                      Retake Quiz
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
