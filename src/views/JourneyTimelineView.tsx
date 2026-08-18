import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { JOURNEY_STAGES } from '../data/seedData';
import { 
  CheckCircle2, Circle, Clock, ArrowRight, ExternalLink, 
  ShieldCheck, Sparkles, Filter, Check, Award 
} from 'lucide-react';
import { OfficialSourceBadge } from '../components/OfficialSourceBadge';
import { DisclaimerBox } from '../components/DisclaimerBox';

export const JourneyTimelineView: React.FC = () => {
  const { currentStage, setJourneyStage, triggerConfetti } = useApp();
  const [selectedPhase, setSelectedPhase] = useState<string>('all');

  const phases = [
    { id: 'all', label: 'All 18 Stages' },
    { id: 'Discovery', label: '1. Discovery & Profile' },
    { id: 'Applications', label: '2. University Applications' },
    { id: 'Offers & CAS', label: '3. Offers & CAS Issuance' },
    { id: 'Visa & Finance', label: '4. Student Visa & Funds' },
    { id: 'Travel Prep', label: '5. Travel & Flights' },
    { id: 'Arrival & Setup', label: '6. Arrival & UK Setup' },
    { id: 'Settlement & Career', label: '7. Student Life & Career' },
  ];

  const filteredStages = selectedPhase === 'all'
    ? JOURNEY_STAGES
    : JOURNEY_STAGES.filter(s => s.phase === selectedPhase);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Complete 18-Stage Milestone Roadmap</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              India to UK Student Journey
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              From your initial profile check in India to securing your Graduate Route (PSW) work visa in the UK.
            </p>
          </div>

          <div className="bg-slate-900 text-white px-5 py-3 rounded-2xl text-center shrink-0">
            <span className="text-[11px] text-slate-400 block font-medium">Your Active Stage</span>
            <span className="text-xl font-black text-cyan-300">Stage {currentStage} / 18</span>
          </div>
        </div>

        {/* Phase Filter Buttons */}
        <div className="flex gap-2 overflow-x-auto pt-2 no-scrollbar">
          {phases.map(p => (
            <button
              key={p.id}
              onClick={() => setSelectedPhase(p.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedPhase === p.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <DisclaimerBox type="visa" />

      {/* Vertical Timeline */}
      <div className="space-y-6 max-w-4xl mx-auto">
        {filteredStages.map((stage, idx) => {
          const isCurrent = stage.stageNumber === currentStage;
          const isCompleted = stage.stageNumber < currentStage;
          const isFuture = stage.stageNumber > currentStage;

          return (
            <div 
              key={stage.id}
              id={`journey-stage-${stage.stageNumber}`}
              className={`rounded-3xl border transition-all overflow-hidden ${
                isCurrent 
                  ? 'bg-white border-blue-500 shadow-lg ring-2 ring-blue-500/20' 
                  : isCompleted 
                  ? 'bg-slate-50/90 border-emerald-200' 
                  : 'bg-white/80 border-slate-200'
              }`}
            >
              {/* Card Header */}
              <div className={`p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b ${
                isCurrent ? 'bg-blue-50/50 border-blue-100' : 'border-slate-100'
              }`}>
                <div className="flex items-center gap-3.5">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-sm shrink-0 shadow-xs ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                      ? 'bg-blue-600 text-white animate-pulse'
                      : 'bg-slate-200 text-slate-600'
                  }`}>
                    {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : stage.stageNumber}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-200/80 text-slate-700">
                        {stage.phase}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3" /> {stage.timeframe}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                      {stage.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {!isCurrent && (
                    <button
                      onClick={() => {
                        setJourneyStage(stage.id);
                        triggerConfetti();
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 text-xs font-bold border border-slate-200 transition-colors"
                    >
                      {isCompleted ? 'Revisit Stage' : 'Set as Current'}
                    </button>
                  )}
                  {isCurrent && (
                    <span className="px-3 py-1 rounded-xl bg-blue-600 text-white text-xs font-extrabold shadow-xs">
                      Active Stage
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {stage.description}
                </p>

                {/* Key Checklist items */}
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Milestone Action Items:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {stage.keyTasks.map((task, i) => (
                      <div 
                        key={i} 
                        className={`p-3 rounded-xl border flex items-start gap-2.5 text-xs transition-colors ${
                          isCompleted
                            ? 'bg-emerald-50/50 border-emerald-100 text-emerald-950 font-medium'
                            : isCurrent
                            ? 'bg-blue-50/30 border-blue-100 text-slate-800'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isCompleted ? 'text-emerald-600' : isCurrent ? 'text-blue-600' : 'text-slate-400'
                        }`} />
                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Official Source Link */}
                {stage.officialSource && (
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <OfficialSourceBadge
                      name={stage.officialSource.name}
                      url={stage.officialSource.url}
                      lastChecked={stage.officialSource.lastVerified}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
