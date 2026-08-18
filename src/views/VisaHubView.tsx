import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, Calculator, AlertTriangle, CheckCircle2, 
  Clock, ExternalLink, FileText, Landmark, MapPin, 
  HelpCircle, UserCheck, PhoneCall, Info 
} from 'lucide-react';
import { OfficialSourceBadge } from '../components/OfficialSourceBadge';
import { DisclaimerBox } from '../components/DisclaimerBox';

export const VisaHubView: React.FC = () => {
  const { formatCurrency, currency, exchangeRateGbpToInr, studentProfile, openAIAssistantWithPrompt } = useApp();

  // 28-day calculator state
  const [locationType, setLocationType] = useState<'outside' | 'inside'>('outside');
  const [unpaidTuitionGbp, setUnpaidTuitionGbp] = useState(24000); // e.g. 26000 - 2000 deposit
  const [courseDurationMonths, setCourseDurationMonths] = useState(12);
  const [ihsDurationYears, setIhsDurationYears] = useState(1.5); // Master's + wrap-up period
  const [selectedCityTb, setSelectedCityTb] = useState('New Delhi');

  // Living costs constants (UKVI official rates)
  const monthlyRate = locationType === 'inside' ? 1334 : 1023;
  const livingMonthsRequired = Math.min(9, courseDurationMonths);
  const totalLivingRequiredGbp = monthlyRate * livingMonthsRequired;
  const totalVisaFundsRequiredGbp = totalLivingRequiredGbp + unpaidTuitionGbp;

  // Fees
  const visaApplicationFeeGbp = 490;
  const ihsPerYearGbp = 776;
  const totalIhsFeeGbp = Math.round(ihsDurationYears * ihsPerYearGbp);

  const tbClinics = [
    { city: 'New Delhi', clinic: 'Max Medcentre', address: 'N-110, Panchsheel Park, New Delhi', phone: '+91 11 4609 7200' },
    { city: 'Mumbai', clinic: 'Rele Clinic', address: '10 A, Gita Building, A Road, Marine Drive, Mumbai', phone: '+91 22 2201 2345' },
    { city: 'Bengaluru', clinic: 'Elbit Diagnostics', address: 'Queens Road, Tasker Town, Bengaluru', phone: '+91 80 4011 1222' },
    { city: 'Hyderabad', clinic: 'Centre for Migration Medicine', address: 'Road No 12, Banjara Hills, Hyderabad', phone: '+91 40 2360 7770' },
    { city: 'Chennai', clinic: 'Apollo Hospitals', address: 'Greams Lane, Thousand Lights, Chennai', phone: '+91 44 2829 0200' },
    { city: 'Kolkata', clinic: 'Pulse Diagnostics', address: 'Lansdowne Road, Kolkata', phone: '+91 33 2464 6666' },
    { city: 'Ahmedabad', clinic: 'Apollo Hospitals International', address: 'Plot 1A, GIDC Estate, Bhat, Ahmedabad', phone: '+91 79 6670 1800' },
    { city: 'Chandigarh', clinic: 'Max Super Speciality Hospital', address: 'Phase 6, Mohali, Punjab', phone: '+91 172 665 2000' }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/80 border border-blue-700 text-cyan-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Official UK Student Visa Hub (Sub-route of Points-Based System)</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              UK Student Visa & Financial Guide
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm">
              Comprehensive breakdown of the 70-point visa requirement, the mandatory 28-day financial holding rule, TB clearance, and IHS surcharge.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OfficialSourceBadge
              name="GOV.UK Student Visa"
              url="https://www.gov.uk/student-visa"
              lastChecked="February 2025"
            />
          </div>
        </div>
      </div>

      <DisclaimerBox type="visa" />

      {/* 70 Points Requirement Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              The 70-Point UK Student Visa System
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              All international applicants must score 70 mandatory points to be granted a Student Visa.
            </p>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs">
            70 / 70 Points Required
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-blue-950 text-base">50 Points</span>
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-bold text-blue-900 text-xs uppercase tracking-wider">
              Valid CAS (Study Requirement)
            </h3>
            <p className="text-xs text-blue-800 leading-relaxed">
              Confirmation of Acceptance for Studies issued by a licensed Student Sponsor university in the UK.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-emerald-950 text-base">10 Points</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-bold text-emerald-900 text-xs uppercase tracking-wider">
              Financial Requirement
            </h3>
            <p className="text-xs text-emerald-800 leading-relaxed">
              Proof of funds held continuously for 28 consecutive days to cover unpaid tuition + 9 months living costs.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-purple-50 border border-purple-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-purple-950 text-base">10 Points</span>
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-bold text-purple-900 text-xs uppercase tracking-wider">
              English Language (CEFR B2)
            </h3>
            <p className="text-xs text-purple-800 leading-relaxed">
              Approved Secure English Language Test (SELT like IELTS/PTE) or Sponsor Higher Education Institution assessment.
            </p>
          </div>
        </div>
      </div>

      {/* 28-Day Financial Requirement Calculator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-extrabold text-slate-900">
                28-Day Visa Financial Funds Calculator
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Calculate the exact amount required in your Indian bank account before applying.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setLocationType('outside')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                locationType === 'outside'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Outside London (£1,023/mo)
            </button>
            <button
              onClick={() => setLocationType('inside')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                locationType === 'inside'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Inside London (£1,334/mo)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Inputs */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Remaining Unpaid Tuition Fee (after deducting deposit) (£)
              </label>
              <input
                type="number"
                value={unpaidTuitionGbp}
                onChange={(e) => setUnpaidTuitionGbp(Number(e.target.value) || 0)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                If your total tuition is £26,000 and you paid a £2,000 deposit, enter <strong>24000</strong>.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Course Duration (Months)
              </label>
              <input
                type="number"
                value={courseDurationMonths}
                onChange={(e) => setCourseDurationMonths(Number(e.target.value) || 12)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:bg-white"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                UKVI caps living cost requirements at a maximum of <strong>9 months</strong> ({locationType === 'inside' ? '£12,006' : '£9,207'}).
              </p>
            </div>

            {/* Crucial 28-day golden rules box */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2 text-xs text-amber-950">
              <h4 className="font-extrabold text-amber-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>The Golden 28-Day Holding Rules (Zero Tolerance by UKVI)</span>
              </h4>
              <ul className="space-y-1.5 list-disc pl-4 leading-relaxed">
                <li>
                  The closing balance on your bank statement must be dated within <strong>31 days</strong> of your online visa fee payment date.
                </li>
                <li>
                  Your balance must <strong>NEVER dip below {formatCurrency(totalVisaFundsRequiredGbp)}</strong> for even one single day during the 28-day cycle. If it dips by even ₹1, the 28-day timer resets.
                </li>
                <li>
                  <strong>Sanctioned Education Loans</strong> from Indian nationalized/commercial banks do <em>not</em> need the 28-day hold if the loan disbursement letter states funds are unconditionally available for your studies.
                </li>
                <li>
                  If using a parent's bank account, you MUST provide their original Indian Birth Certificate, consent affidavit, and passport/Aadhaar copy.
                </li>
              </ul>
            </div>
          </div>

          {/* Results Summary Box */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 flex flex-col justify-between space-y-6 shadow-md">
            <div className="space-y-4">
              <span className="text-xs text-blue-300 font-bold uppercase tracking-wider">
                Total Required Funds Proof
              </span>

              <div>
                <div className="text-3xl font-extrabold text-cyan-300">
                  {formatCurrency(totalVisaFundsRequiredGbp)}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {currency === 'GBP' 
                    ? `≈ ₹${Math.round(totalVisaFundsRequiredGbp * exchangeRateGbpToInr).toLocaleString('en-IN')}`
                    : `≈ £${totalVisaFundsRequiredGbp.toLocaleString('en-GB')}`}
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>9 Months Living ({locationType === 'inside' ? 'London' : 'Outside'}):</span>
                  <span className="font-bold text-white">{formatCurrency(totalLivingRequiredGbp)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Unpaid Tuition Balance:</span>
                  <span className="font-bold text-white">{formatCurrency(unpaidTuitionGbp)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Student Visa Fee:</span>
                  <span className="font-bold text-white">{formatCurrency(visaApplicationFeeGbp)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>IHS Health Surcharge (~1.5 yr):</span>
                  <span className="font-bold text-white">{formatCurrency(totalIhsFeeGbp)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => openAIAssistantWithPrompt(`Explain how to prepare my 28-day bank statement for ${formatCurrency(totalVisaFundsRequiredGbp)} in India`)}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors text-center shadow-xs"
            >
              Ask AI Buddy about 28-Day Rules
            </button>
          </div>
        </div>
      </div>

      {/* TB Testing Centres in India */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Approved Tuberculosis (TB) Clinics in India
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              UKVI mandates an official TB certificate from an approved clinic for Indian residents staying over 6 months. Valid for 6 months.
            </p>
          </div>

          <select
            value={selectedCityTb}
            onChange={(e) => setSelectedCityTb(e.target.value)}
            className="px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
          >
            {tbClinics.map(c => (
              <option key={c.city} value={c.city}>{c.city}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tbClinics.map(clinic => {
            const isSelected = clinic.city === selectedCityTb;
            return (
              <div
                key={clinic.city}
                className={`p-5 rounded-2xl border transition-all space-y-2 ${
                  isSelected
                    ? 'bg-blue-50/70 border-blue-400 shadow-sm'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-900 text-sm">{clinic.city}</span>
                  <MapPin className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                </div>
                <p className="font-bold text-xs text-blue-900">{clinic.clinic}</p>
                <p className="text-[11px] text-slate-600 leading-tight">{clinic.address}</p>
                <div className="pt-2 flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{clinic.phone}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
          <span>Fee in India: Approx ₹2,200 – ₹2,500. Carry 3 passport photos and original Indian passport.</span>
          <a
            href="https://www.gov.uk/government/publications/tuberculosis-test-for-a-uk-visa-clinics-in-india/tuberculosis-testing-in-india"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-bold underline inline-flex items-center gap-1 shrink-0"
          >
            GOV.UK TB Clinic Directory <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Critical Visa Updates & eVisa Transition */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* eVisa transition */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-slate-900 text-base">eVisa & Digital Status (Replacing BRP)</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            The UK government has phased out physical Biometric Residence Permits (BRP cards). All new visas are now issued digitally via your online <strong>UKVI account</strong>. You can generate instant <em>share codes</em> for your university, landlord, or employer without needing a physical card.
          </p>
          <a
            href="https://www.gov.uk/evisa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 underline inline-flex items-center gap-1"
          >
            Learn how to access your UK eVisa on GOV.UK <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Dependants & Post-Study Work (PSW) */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-purple-600" />
            <h3 className="font-extrabold text-slate-900 text-base">Dependants & Graduate Route (PSW)</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong>Dependants:</strong> Since Jan 2024, international students on taught postgraduate Master's courses cannot bring dependants (spouses/children) unless enrolled in a postgraduate research program (PhD / Master's by Research).<br />
            <strong>Graduate Route:</strong> You remain eligible for the <strong>2-Year Graduate Route (PSW) work visa</strong> upon successful graduation.
          </p>
          <a
            href="https://www.gov.uk/graduate-visa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-purple-600 hover:text-purple-800 underline inline-flex items-center gap-1"
          >
            Official Graduate Route Visa Details <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
