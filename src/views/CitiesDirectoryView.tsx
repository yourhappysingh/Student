import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Compass, MapPin, Building, DollarSign, 
  UtensilsCrossed, Train, CloudSun, Users, ExternalLink, ChevronRight 
} from 'lucide-react';
import { City } from '../types';

export const CitiesDirectoryView: React.FC = () => {
  const { cities, formatCurrency, setActiveView } = useApp();
  const [selectedCityModal, setSelectedCityModal] = useState<City | null>(null);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Destination Guides</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              UK Student Cities Directory
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Explore living costs, Indian food hubs (Curry Mile, Southall), public transit networks, and student safety scores.
            </p>
          </div>

          <button
            onClick={() => setActiveView('quiz_city')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
          >
            <span>Take City Match Quiz</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cities.map(city => (
          <div
            key={city.id}
            className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="h-44 relative overflow-hidden bg-slate-100">
                <img
                  src={city.image}
                  alt={city.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-slate-900/90 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-xs">
                  {city.country}
                </div>

                <div className="absolute bottom-3 left-3 bg-emerald-700/95 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                  <Users className="w-3 h-3" /> Desi Community: {city.indianCommunityScore}/10
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-xl group-hover:text-blue-700 transition-colors">
                    {city.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                    {city.overview}
                  </p>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 block font-semibold">Avg Living Cost</span>
                    <span className="font-extrabold text-slate-900">{formatCurrency(city.avgLivingCostMonthGbp)}/mo</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 block font-semibold">Monthly Transit</span>
                    <span className="font-extrabold text-blue-600">{formatCurrency(city.publicTransportPassGbp)}/mo</span>
                  </div>
                </div>

                {/* Indian Food Hubs */}
                <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1 text-xs text-amber-950">
                  <span className="font-bold text-amber-900 flex items-center gap-1">
                    <UtensilsCrossed className="w-3.5 h-3.5" /> Indian Food & Groceries:
                  </span>
                  <p className="text-[11px] text-amber-900/90 leading-tight">{city.indianGroceryHubs}</p>
                </div>
              </div>
            </div>

            <div className="p-5 pt-0">
              <button
                onClick={() => setSelectedCityModal(city)}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 font-bold text-xs transition-colors text-center"
              >
                View Full City Guide
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* City Modal */}
      {selectedCityModal && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedCityModal(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 border border-slate-200 shadow-2xl animate-in fade-in zoom-in-95 duration-150 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold uppercase">
                  {selectedCityModal.country}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900 mt-1">{selectedCityModal.name}</h2>
              </div>
              <button
                onClick={() => setSelectedCityModal(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs"
              >
                Close
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {selectedCityModal.overview}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-semibold">Monthly Living</span>
                <span className="font-extrabold text-slate-900">{formatCurrency(selectedCityModal.avgLivingCostMonthGbp)}/mo</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-semibold">Student Transit</span>
                <span className="font-extrabold text-blue-700">{formatCurrency(selectedCityModal.publicTransportPassGbp)}/mo</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-[10px] text-slate-400 block font-semibold">Indian Culture Score</span>
                <span className="font-extrabold text-emerald-700">{selectedCityModal.indianCommunityScore} / 10</span>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 space-y-1">
              <p className="font-bold text-amber-900">Desi Grocers, Temples & Food Spots:</p>
              <p className="leading-relaxed">{selectedCityModal.indianGroceryHubs}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1">
              <p className="font-bold text-slate-900">Key Universities in {selectedCityModal.name}:</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedCityModal.topUniversities.map((uni, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-xl bg-white border border-slate-200 font-semibold text-slate-800">
                    {uni}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
