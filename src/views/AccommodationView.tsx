import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Home, Search, MapPin, CheckCircle2, ShieldAlert, 
  Wifi, Zap, ShieldCheck, ExternalLink, Bookmark, 
  BookmarkCheck, Filter, Info, PhoneCall 
} from 'lucide-react';
import { Accommodation } from '../types';

export const AccommodationView: React.FC = () => {
  const { accommodations, formatCurrency, isItemSaved, toggleSaveItem } = useApp();
  const [searchCity, setSearchCity] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const cities = ['All', 'Manchester', 'London', 'Leeds', 'Birmingham', 'Edinburgh'];
  const types = ['All', 'PBSA', 'University Halls', 'Private Shared House'];

  const filtered = accommodations.filter(acc => {
    const matchesCity = searchCity === 'All' || acc.city.toLowerCase() === searchCity.toLowerCase();
    const matchesType = selectedType === 'All' || acc.type === selectedType;
    return matchesCity && matchesType;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Home className="w-3.5 h-3.5" />
              <span>Student Housing Finder</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              UK Student Accommodation
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Explore verified Purpose-Built Student Accommodations (PBSA), University Halls, and private lets with all bills included.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="pt-2 flex flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">City:</span>
            <select
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
            >
              {cities.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Property Type:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
            >
              {types.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Anti-Scam Protection Warning Box */}
      <div className="p-6 rounded-3xl bg-amber-50 border border-amber-200 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
          <h3 className="font-extrabold text-amber-950 text-sm">
            UK Landlord & Rental Anti-Scam Rules for Indian Students
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-amber-900 leading-relaxed">
          <div className="p-3 bg-white/80 rounded-xl border border-amber-200/60">
            <strong>1. Never Wire Money Blindly:</strong> Do NOT transfer deposits via Western Union, WhatsApp, or crypto to individuals before viewing or checking credentials.
          </div>
          <div className="p-3 bg-white/80 rounded-xl border border-amber-200/60">
            <strong>2. Deposit Protection Scheme:</strong> In the UK, landlords MUST legally protect your deposit in a government-backed tenancy scheme (DPS, TDS, or MyDeposits) within 30 days.
          </div>
          <div className="p-3 bg-white/80 rounded-xl border border-amber-200/60">
            <strong>3. Choose PBSA for First Year:</strong> Purpose-Built Student Accommodations offer single-contract leases with 24/7 security and all bills included without needing a UK guarantor.
          </div>
        </div>
      </div>

      {/* Accommodations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(acc => {
          const isSaved = isItemSaved('accommodationIds', acc.id);

          return (
            <div
              key={acc.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="h-44 relative overflow-hidden bg-slate-100">
                  <img
                    src={acc.image}
                    alt={acc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/90 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md shadow-xs">
                    {acc.type}
                  </div>

                  <button
                    onClick={() => toggleSaveItem('accommodationIds', acc.id)}
                    className="absolute top-3 right-3 p-2 rounded-xl bg-slate-900/80 text-white hover:bg-slate-900 transition-colors"
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Bookmark className="w-4 h-4 text-slate-300" />
                    )}
                  </button>

                  {acc.billsIncluded && (
                    <div className="absolute bottom-3 left-3 bg-emerald-700 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                      <Zap className="w-3 h-3" /> All Utility Bills & Wi-Fi Included
                    </div>
                  )}
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base group-hover:text-blue-700 transition-colors">
                      {acc.name}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> {acc.city} • {acc.distanceToCampus}
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-semibold">Weekly Rent</span>
                      <span className="text-base font-extrabold text-slate-900">
                        {formatCurrency(acc.pricePerWeekGbp)}/wk
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block font-semibold">Monthly Est.</span>
                      <span className="text-xs font-bold text-blue-600">
                        ≈ {formatCurrency(Math.round(acc.pricePerWeekGbp * 4.33))}/mo
                      </span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {acc.amenities.map((am, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-medium"
                      >
                        {am}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 flex items-center gap-2">
                <a
                  href={acc.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors text-center inline-flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span>Book / Enquire</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
