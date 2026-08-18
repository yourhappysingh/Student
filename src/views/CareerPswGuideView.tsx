import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Briefcase, CheckCircle2, AlertTriangle, ExternalLink, 
  Clock, ShieldCheck, DollarSign, Award, FileText, 
  HelpCircle, Sparkles, Building 
} from 'lucide-react';
import { OfficialSourceBadge } from '../components/OfficialSourceBadge';
import { DisclaimerBox } from '../components/DisclaimerBox';

export const CareerPswGuideView: React.FC = () => {
  const { openAIAssistantWithPrompt } = useApp();

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/80 border border-blue-700 text-cyan-300 text-xs font-semibold">
              <Briefcase className="w-4 h-4" />
              <span>UK Work Rights & Graduate Employment</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              Graduate Route (PSW) & UK Career Guide
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm">
              Complete regulations for student part-time work limits (20 hrs/week), 2-year post-study work visa, UK CV formatting standards, and Skilled Worker sponsorship.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <OfficialSourceBadge
              name="GOV.UK Graduate Visa"
              url="https://www.gov.uk/graduate-visa"
              lastChecked="February 2025"
            />
          </div>
        </div>
      </div>

      <DisclaimerBox type="visa" />

      {/* Part-Time Work Regulations Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-extrabold text-slate-900">
              Student Visa Work Entitlement (Term-Time vs Vacations)
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-extrabold">
            National Minimum Wage: £11.44 / hr
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>During Official Term-Time: Max 20 Hours / Week</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              The 20-hour limit is strictly calculated per rolling 7-day Monday–Sunday week. Exceeding 20 hours is a breach of visa conditions and can lead to visa cancellation.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <h3 className="font-bold text-emerald-950 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Official University Vacations: Full-Time (40+ Hours)</span>
            </h3>
            <p className="text-xs text-emerald-900 leading-relaxed">
              During official Christmas breaks, Easter holidays, and after official course completion date stated on your CAS, you may work full-time hours.
            </p>
          </div>
        </div>

        {/* Prohibited work types */}
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-950 space-y-1.5">
          <p className="font-bold text-rose-900 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-rose-700" />
            <span>Strictly Prohibited Student Visa Work Activities:</span>
          </p>
          <p>
            ❌ <strong>No Self-Employment / Freelancing:</strong> You cannot work as a sole trader, register a UK limited company, or do gig deliveries (e.g. Deliveroo/UberEats as independent contractor).<br />
            ❌ <strong>No Professional Sports or Entertainment:</strong> You cannot work as a professional sportsperson, coach, or entertainer.
          </p>
        </div>
      </div>

      {/* The 2-Year Graduate Route (PSW) Visa */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              The 2-Year Graduate Route (Post-Study Work) Visa
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Work or look for work in the UK at any skill level without requiring an employer sponsorship license.
            </p>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs">
            2 Years (3 Years for PhD)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Eligibility</span>
            <p className="font-bold text-slate-900 text-sm">Successful Course Completion</p>
            <p className="text-slate-600">
              Your university must formally notify the UKVI that you have successfully passed all degree credits.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="text-slate-400 font-bold uppercase text-[10px]">No Job Offer Required</span>
            <p className="font-bold text-slate-900 text-sm">Unrestricted Work Rights</p>
            <p className="text-slate-600">
              You can work full-time in any industry, freelance, switch jobs freely, or build your own startup.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Application Location</span>
            <p className="font-bold text-slate-900 text-sm">Must Apply Inside the UK</p>
            <p className="text-slate-600">
              You must submit your online Graduate Visa application while physically present in the UK before your student visa expires.
            </p>
          </div>
        </div>
      </div>

      {/* UK CV / Resume Formatting Standards (Differences from India) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              UK CV Standards vs. Indian Resume Format
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              UK recruiters strictly discard CVs containing personal identifying information to comply with the Equality Act 2010.
            </p>
          </div>
          <button
            onClick={() => openAIAssistantWithPrompt("Review my UK CV format and give tips on tailoring it for UK tech and finance recruiters.")}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI UK CV Check</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          {/* Forbidden on UK CV */}
          <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-3">
            <h3 className="font-extrabold text-rose-950 text-sm flex items-center gap-2">
              <span className="text-rose-600 text-base font-black">❌</span>
              <span>Never Include on a UK CV:</span>
            </h3>
            <ul className="space-y-2 text-rose-900 leading-relaxed">
              <li>• <strong>No Photograph / Headshot</strong> (prevents unconscious visual bias).</li>
              <li>• <strong>No Date of Birth or Age</strong> (prevents age discrimination).</li>
              <li>• <strong>No Marital Status, Religion, or Gender</strong>.</li>
              <li>• <strong>No Full Home Address / House Number</strong> (just write "Manchester, UK" or "London, UK").</li>
              <li>• <strong>No Indian Nationality / Father’s Name</strong>.</li>
            </ul>
          </div>

          {/* Mandatory on UK CV */}
          <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
            <h3 className="font-extrabold text-emerald-950 text-sm flex items-center gap-2">
              <span className="text-emerald-600 text-base font-black">✅</span>
              <span>Mandatory UK CV Formatting:</span>
            </h3>
            <ul className="space-y-2 text-emerald-900 leading-relaxed">
              <li>• <strong>1 to 2 Pages Maximum</strong> in clean, modern typography.</li>
              <li>• <strong>Quantified Action Bullet Points</strong> (e.g. "Built RESTful API in Node.js reducing latency by 40%").</li>
              <li>• <strong>Links to GitHub / Portfolio & LinkedIn</strong> at the very top.</li>
              <li>• <strong>Key Technical Skills Summary</strong> grouped by Languages, Frameworks, and Tools.</li>
              <li>• <strong>Work Rights Tagline:</strong> "Eligible for 2-Year Graduate Route (PSW) Visa with full UK work rights."</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
