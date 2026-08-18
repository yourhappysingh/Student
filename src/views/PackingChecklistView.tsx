import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Luggage, CheckCircle2, Circle, AlertTriangle, 
  Plane, Sparkles, Filter, Plus, Trash2, ShieldAlert 
} from 'lucide-react';
import { PackingItem } from '../types';

export const PackingChecklistView: React.FC = () => {
  const { packingItems, togglePackingItem, triggerConfetti } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Essential Documents',
    'Clothing & Winter Gear',
    'Electronics & Adapters',
    'Medicines & First Aid',
    'Indian Kitchen & Spices',
    'Toiletries & Personal'
  ];

  const filteredItems = selectedCategory === 'All'
    ? packingItems
    : packingItems.filter(item => item.category === selectedCategory);

  const completedCount = packingItems.filter(i => i.isPacked).length;
  const progressPercent = Math.round((completedCount / packingItems.length) * 100) || 0;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Luggage className="w-3.5 h-3.5" />
              <span>Travel & Luggage Checklist</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              India to UK Packing Master Guide
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Organized by essential carry-on documents, 3-pin UK adapters, thermal winter layers, pressure cooker essentials, and customs regulations.
            </p>
          </div>

          <div className="bg-slate-900 text-white px-5 py-3 rounded-2xl text-center shrink-0">
            <span className="text-[11px] text-slate-400 block font-medium">Packing Progress</span>
            <span className="text-xl font-black text-cyan-300">
              {completedCount} / {packingItems.length} Packed ({progressPercent}%)
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-600 to-emerald-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Categories Bar */}
        <div className="flex gap-2 overflow-x-auto pt-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* UK Border Force & Customs Prohibited Items Warning */}
      <div className="p-6 rounded-3xl bg-rose-50 border border-rose-200 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-700 shrink-0" />
          <h3 className="font-extrabold text-rose-950 text-sm">
            UK Border Force & Customs Rules: What NOT to bring from India
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-rose-900 leading-relaxed">
          <div className="p-3 bg-white/80 rounded-xl border border-rose-200">
            <strong>❌ No Dairy or Meat:</strong> Ghee, paneer, milk sweets (like Gulab Jamun/Rasgulla), raw meat or poultry are strictly illegal to bring into the UK from non-EU countries.
          </div>
          <div className="p-3 bg-white/80 rounded-xl border border-rose-200">
            <strong>⚠️ Spices & Dry Snacks:</strong> Packaged roasted snacks, dry spices, tea, and pickles in sealed, original commercial packaging are allowed in checked luggage.
          </div>
          <div className="p-3 bg-white/80 rounded-xl border border-rose-200">
            <strong>💊 Prescription Medicines:</strong> Must be in original packaging accompanied by an English doctor's prescription stating your name and dosage for up to 3 months supply.
          </div>
        </div>
      </div>

      {/* Items Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map(item => (
          <div
            key={item.id}
            onClick={() => {
              togglePackingItem(item.id);
              if (!item.isPacked) triggerConfetti();
            }}
            className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
              item.isPacked
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-xs'
            }`}
          >
            <div className="pt-0.5 shrink-0">
              {item.isPacked ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
              ) : (
                <Circle className="w-5 h-5 text-slate-300" />
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <span className={`text-xs font-extrabold ${item.isPacked ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                  {item.title}
                </span>
                {item.priority === 'High' && !item.isPacked && (
                  <span className="px-1.5 py-0.2 rounded bg-rose-100 text-rose-700 text-[9px] font-extrabold uppercase">
                    Mandatory
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                {item.notes}
              </p>
              <span className="text-[10px] text-slate-400 font-semibold block pt-0.5">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
