import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calculator, DollarSign, PieChart, ArrowRight, 
  Sparkles, ShieldCheck, HelpCircle, Building, 
  Plane, Sliders, Briefcase, RefreshCw 
} from 'lucide-react';
import { DisclaimerBox } from '../components/DisclaimerBox';

export const BudgetCalculatorView: React.FC = () => {
  const { currency, setCurrency, formatCurrency, exchangeRateGbpToInr } = useApp();

  // First Year Fixed Costs
  const [tuitionFee, setTuitionFee] = useState(26000);
  const [scholarshipDeduction, setScholarshipDeduction] = useState(3000);
  const [visaFee, setVisaFee] = useState(490);
  const [ihsFee, setIhsFee] = useState(1164); // 1.5 yr student IHS
  const [flightsReturn, setFlightsReturn] = useState(850);
  const [initialSetupCost, setInitialSetupCost] = useState(700); // Winter clothes, bedding, cookware, phone

  // Monthly Variable Costs
  const [cityTier, setCityTier] = useState<'London' | 'Manchester_Leeds' | 'Regional'>('Manchester_Leeds');
  const [lifestyleTier, setLifestyleTier] = useState<'Thrifty' | 'Moderate' | 'Comfortable'>('Moderate');

  // Dynamic monthly rates based on city & lifestyle
  const getMonthlyCosts = () => {
    let rent = 650;
    let food = 200;
    let transport = 60;
    let utilities = 40;
    let personal = 100;

    if (cityTier === 'London') {
      rent = lifestyleTier === 'Thrifty' ? 850 : lifestyleTier === 'Moderate' ? 1100 : 1500;
      food = lifestyleTier === 'Thrifty' ? 220 : lifestyleTier === 'Moderate' ? 280 : 380;
      transport = 140; // London Zone 1-2 Oyster/Contactless student
      utilities = 50;
      personal = lifestyleTier === 'Thrifty' ? 100 : lifestyleTier === 'Moderate' ? 160 : 250;
    } else if (cityTier === 'Manchester_Leeds') {
      rent = lifestyleTier === 'Thrifty' ? 500 : lifestyleTier === 'Moderate' ? 680 : 920;
      food = lifestyleTier === 'Thrifty' ? 160 : lifestyleTier === 'Moderate' ? 220 : 300;
      transport = 65;
      utilities = 35;
      personal = lifestyleTier === 'Thrifty' ? 80 : lifestyleTier === 'Moderate' ? 120 : 180;
    } else {
      // Regional (Sheffield, Newcastle, Coventry)
      rent = lifestyleTier === 'Thrifty' ? 420 : lifestyleTier === 'Moderate' ? 560 : 750;
      food = lifestyleTier === 'Thrifty' ? 140 : lifestyleTier === 'Moderate' ? 190 : 250;
      transport = 50;
      utilities = 30;
      personal = lifestyleTier === 'Thrifty' ? 70 : lifestyleTier === 'Moderate' ? 100 : 150;
    }

    const totalMonth = rent + food + transport + utilities + personal;
    return { rent, food, transport, utilities, personal, totalMonth };
  };

  const monthly = getMonthlyCosts();
  const yearlyLivingCost = monthly.totalMonth * 12;
  const netTuition = Math.max(0, tuitionFee - scholarshipDeduction);
  const totalFirstYearAllInclusive = netTuition + yearlyLivingCost + visaFee + ihsFee + flightsReturn + initialSetupCost;

  // Potential Part-time Job earnings (20h/week at National Minimum Wage £11.44/hr)
  const [workHoursPerWeek, setWorkHoursPerWeek] = useState(15);
  const hourlyWage = 11.44;
  const weeklyEarnings = workHoursPerWeek * hourlyWage;
  const monthlyEarnings = weeklyEarnings * 4.33;
  const annualEarnings = monthlyEarnings * 10; // assuming 10 months work

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Dual Currency Planning Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              UK Study & Living Cost Calculator
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Switch seamlessly between British Pounds (GBP) and Indian Rupees (INR) at real-time rates (1 GBP ≈ ₹{exchangeRateGbpToInr}).
            </p>
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl">
            <button
              onClick={() => setCurrency('GBP')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currency === 'GBP'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              British Pounds (£ GBP)
            </button>
            <button
              onClick={() => setCurrency('INR')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currency === 'INR'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Indian Rupees (₹ INR)
            </button>
          </div>
        </div>
      </div>

      <DisclaimerBox type="finance" />

      {/* Main Budget Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Inputs: Tuition, Visa, Living Variables */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: University Tuition & Fixed Pre-Departure Costs */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Building className="w-4 h-4 text-blue-600" />
              <span>1. Tuition & Initial Pre-Departure Costs</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Annual Course Tuition (£)</label>
                <input
                  type="number"
                  value={tuitionFee}
                  onChange={(e) => setTuitionFee(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Scholarship Award / Waiver (£)</label>
                <input
                  type="number"
                  value={scholarshipDeduction}
                  onChange={(e) => setScholarshipDeduction(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-emerald-600 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Visa Application Fee (£)</label>
                <input
                  type="number"
                  value={visaFee}
                  onChange={(e) => setVisaFee(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">IHS Health Surcharge (~1.5 yr) (£)</label>
                <input
                  type="number"
                  value={ihsFee}
                  onChange={(e) => setIhsFee(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Return Airfare India–UK (£)</label>
                <input
                  type="number"
                  value={flightsReturn}
                  onChange={(e) => setFlightsReturn(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Winter Clothing & Setup (£)</label>
                <input
                  type="number"
                  value={initialSetupCost}
                  onChange={(e) => setInitialSetupCost(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Monthly Living Expenses Builder */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-5">
            <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-600" />
              <span>2. Living Cost Breakdown by City & Lifestyle</span>
            </h2>

            {/* City Tier Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Select Study City</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'Manchester_Leeds', label: 'Manchester / Leeds / B\'ham' },
                  { id: 'London', label: 'London (Inner & Outer Zones)' },
                  { id: 'Regional', label: 'Regional (Sheffield / Newcastle)' }
                ].map(ct => (
                  <button
                    key={ct.id}
                    onClick={() => setCityTier(ct.id as any)}
                    className={`p-3 rounded-2xl border text-xs font-bold transition-all ${
                      cityTier === ct.id
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {ct.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Lifestyle Tier */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Spending Lifestyle</label>
              <div className="grid grid-cols-3 gap-2.5">
                {(['Thrifty', 'Moderate', 'Comfortable'] as const).map(lt => (
                  <button
                    key={lt}
                    onClick={() => setLifestyleTier(lt)}
                    className={`p-2.5 rounded-2xl border text-xs font-bold transition-all ${
                      lifestyleTier === lt
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {lt}
                  </button>
                ))}
              </div>
            </div>

            {/* Itemized Monthly Table */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block font-semibold">Rent (Monthly)</span>
                <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{formatCurrency(monthly.rent)}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block font-semibold">Groceries</span>
                <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{formatCurrency(monthly.food)}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block font-semibold">Transport</span>
                <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{formatCurrency(monthly.transport)}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block font-semibold">Bills/Wi-Fi</span>
                <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{formatCurrency(monthly.utilities)}</span>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                <span className="text-[10px] text-slate-400 block font-semibold">Personal</span>
                <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{formatCurrency(monthly.personal)}</span>
              </div>
            </div>
          </div>

          {/* Section 3: Part-Time Offset Calculator */}
          <div className="bg-emerald-50/70 rounded-3xl p-6 border border-emerald-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-700" />
                <h2 className="text-sm font-extrabold text-emerald-950">
                  3. Part-Time Work Earnings Offset (20h/week Visa Allowance)
                </h2>
              </div>
              <span className="text-xs font-bold text-emerald-800">
                UK Min Wage: £{hourlyWage}/hr
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-emerald-900 font-semibold">
                <span>Working Hours / Week: <strong>{workHoursPerWeek} hrs</strong></span>
                <span>Est. Monthly Earnings: <strong>{formatCurrency(monthlyEarnings)}</strong></span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                step="1"
                value={workHoursPerWeek}
                onChange={(e) => setWorkHoursPerWeek(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>
            <p className="text-[11px] text-emerald-800">
              Working {workHoursPerWeek}h/week can offset up to <strong>{Math.round((monthlyEarnings / monthly.totalMonth) * 100)}%</strong> of your monthly living expenses ({formatCurrency(monthly.totalMonth)}/month).
            </p>
          </div>
        </div>

        {/* Right Grand Total Card */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6 sticky top-24">
            <div>
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-widest">
                First Year All-Inclusive Budget
              </span>
              <div className="text-3xl sm:text-4xl font-black text-white mt-1">
                {formatCurrency(totalFirstYearAllInclusive)}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {currency === 'GBP'
                  ? `≈ ₹${Math.round(totalFirstYearAllInclusive * exchangeRateGbpToInr).toLocaleString('en-IN')}`
                  : `≈ £${totalFirstYearAllInclusive.toLocaleString('en-GB')}`}
              </p>
            </div>

            {/* Breakdown List */}
            <div className="space-y-2.5 pt-4 border-t border-slate-800 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Net Tuition Fee:</span>
                <span className="font-bold text-white">{formatCurrency(netTuition)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>12 Months Living Cost:</span>
                <span className="font-bold text-white">{formatCurrency(yearlyLivingCost)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Visa & IHS Health Surcharge:</span>
                <span className="font-bold text-white">{formatCurrency(visaFee + ihsFee)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Flights & Setup Kit:</span>
                <span className="font-bold text-white">{formatCurrency(flightsReturn + initialSetupCost)}</span>
              </div>
            </div>

            {/* Offset calculation */}
            {workHoursPerWeek > 0 && (
              <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 text-xs space-y-1">
                <span className="text-emerald-300 font-bold block">Annual Part-Time Offset:</span>
                <div className="text-base font-extrabold text-emerald-400">
                  - {formatCurrency(annualEarnings)}
                </div>
                <div className="flex justify-between text-[11px] text-slate-300 pt-1 border-t border-emerald-800/40">
                  <span>Net Out-of-Pocket Expense:</span>
                  <span className="font-bold text-white">
                    {formatCurrency(Math.max(0, totalFirstYearAllInclusive - annualEarnings))}
                  </span>
                </div>
              </div>
            )}

            <div className="pt-2">
              <button
                onClick={() => window.print()}
                className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors text-center"
              >
                Print / Save Budget PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
