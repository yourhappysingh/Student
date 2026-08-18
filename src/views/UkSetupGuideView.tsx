import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, Circle, Clock, ExternalLink, 
  CreditCard, Smartphone, HeartPulse, Train, 
  FileText, ShieldCheck, Building, Sparkles 
} from 'lucide-react';
import { OfficialSourceBadge } from '../components/OfficialSourceBadge';

export const UkSetupGuideView: React.FC = () => {
  const { openAIAssistantWithPrompt } = useApp();

  const steps = [
    {
      id: 1,
      title: 'Airport Immigration & eVisa Verification',
      category: 'Arrival Day 1',
      icon: ShieldCheck,
      description: 'Indian passport holders must join the All Passports / Non-EU queue at Heathrow, Gatwick, or Manchester. Have your CAS statement, university address, accommodation booking confirmation, and return/onward itinerary accessible.',
      actionUrl: 'https://www.gov.uk/uk-border-control',
      actionLabel: 'UK Border Control Rules',
      officialGov: true,
      tips: [
        'Do not put original academic documents in checked baggage; keep them in your carry-on handbag.',
        'If asked by UK Border Force officer, state your course name, university, and campus location clearly.',
        'Keep your university international arrival emergency telephone number saved in your phone.'
      ]
    },
    {
      id: 2,
      title: 'UK SIM Card & International Calling to India',
      category: 'Day 1–2',
      icon: Smartphone,
      description: 'Get connected immediately. Providers like VOXI, giffgaff, Smarty, and Lebara offer rolling monthly contracts (no UK credit check required) with free international calling bundles to India.',
      actionUrl: 'https://www.giffgaff.com',
      actionLabel: 'Order Free SIM Card',
      tips: [
        'Lebara offers 100 to 500 free international minutes to call landlines & mobiles in India per month.',
        'VOXI offers unlimited social media data (Instagram, WhatsApp) without consuming your data allowance.',
        'Avoid 24-month locked phone contracts until you establish a UK credit score.'
      ]
    },
    {
      id: 3,
      title: 'University In-Person Enrollment & Student ID Card',
      category: 'Day 2–4',
      icon: Building,
      description: 'Visit your university student hub to present your passport and visa share code to complete enrollment. Collect your physical Student ID card for campus building access, library borrowing, and student discounts.',
      tips: [
        'Collect your official "Proof of Student Status" letter (Bank Letter) needed for opening bank accounts and Council Tax exemption.',
        'Download your university timetable and canvas/blackboard learning portal app.'
      ]
    },
    {
      id: 4,
      title: 'Opening a UK Student Bank Account (Monzo / Barclays)',
      category: 'Day 3–7',
      icon: CreditCard,
      description: 'Open a digital bank account (Monzo, Revolut, or Chase UK) within minutes using your Indian passport and UK address. Alternatively, open a High Street account at Barclays, NatWest, or HSBC using your university bank letter.',
      actionUrl: 'https://monzo.com',
      actionLabel: 'Explore Monzo Student Account',
      tips: [
        'Monzo/Revolut do not charge foreign exchange fees when spending in Europe or receiving transfers from India via Wise.',
        'High-street branches (Barclays/NatWest) may require an in-person appointment booked 1–2 weeks in advance during September intake.',
        'Keep your UK Sort Code and 8-digit Account Number handy for salary deposits and direct debits.'
      ]
    },
    {
      id: 5,
      title: 'NHS GP Doctor Registration & NHS Number',
      category: 'Week 1–2',
      icon: HeartPulse,
      description: 'Since you paid the Immigration Health Surcharge (IHS), you are entitled to free NHS healthcare (GP consultations, hospital emergency care). Register at a local GP (General Practitioner) surgery near your UK postcode.',
      actionUrl: 'https://www.nhs.uk/service-search/find-a-gp',
      actionLabel: 'Find GP Surgery near your Postcode',
      officialGov: true,
      tips: [
        'Registration is 100% free; you will receive an official 10-digit NHS Number by post.',
        'Prescription medications in England have a standard fixed fee of ~£9.65 (free in Scotland and Wales).',
        'For urgent non-life-threatening medical advice, call NHS 111 anytime (free 24/7 helpline).'
      ]
    },
    {
      id: 6,
      title: '16–25 Railcard & London Student Oyster Card',
      category: 'Week 2',
      icon: Train,
      description: 'Save 33% (1/3rd off) on all National Rail train tickets across the UK. In London, link your Railcard to an 18+ Student Oyster photocard to receive 34% off off-peak Tube, DLR, and Overground fares.',
      actionUrl: 'https://www.16-25railcard.co.uk',
      actionLabel: 'Get 16-25 Railcard (£30/yr)',
      tips: [
        'Cost is £30 for 1 year, which typically pays for itself on a single return trip between Manchester and London.',
        'Available digitally on your phone via the Railcard app.'
      ]
    },
    {
      id: 7,
      title: 'National Insurance (NI) Number for Part-Time Work',
      category: 'Week 2–4',
      icon: FileText,
      description: 'Required by UK employers to deduct taxes and national insurance contributions correctly. You can legally begin working part-time (up to 20 hours/week) while your online application is being processed.',
      actionUrl: 'https://www.gov.uk/apply-national-insurance-number',
      actionLabel: 'Apply for NI Number on GOV.UK',
      officialGov: true,
      tips: [
        'Apply online on GOV.UK with your passport, BRP/eVisa share code, and UK residential address.',
        'Never pay anyone for an NI number; the official government service is completely free.'
      ]
    },
    {
      id: 8,
      title: 'Council Tax Exemption Certificate',
      category: 'Month 1',
      icon: ShieldCheck,
      description: 'In the UK, residential households pay Council Tax to the local borough. However, full-time international students are 100% EXEMPT from paying Council Tax. Download your exemption letter from your university student portal.',
      tips: [
        'If living in a private shared house with other full-time students, submit everyone’s student certificates to the local council to receive a zero bill.',
        'If you share with a non-student working professional, the property may receive a 25% single-occupancy discount rather than full exemption.'
      ]
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>UK Settling-In Protocol</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              First 30 Days in the UK: Arrival Guide
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Step-by-step instructions for airport border clearance, NHS GP registration, Monzo banking, 16-25 Railcard discounts, and NI Number applications.
            </p>
          </div>

          <button
            onClick={() => openAIAssistantWithPrompt("What should I do on my first day landing in the UK?")}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
          >
            <span>Ask AI Arrival Checklist</span>
          </button>
        </div>
      </div>

      {/* Steps List */}
      <div className="space-y-6 max-w-4xl mx-auto">
        {steps.map(step => {
          const IconComp = step.icon;

          return (
            <div
              key={step.id}
              className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 hover:border-blue-300 transition-all"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-black text-base shrink-0">
                    <IconComp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">
                      {step.category}
                    </span>
                    <h3 className="font-extrabold text-slate-900 text-lg mt-0.5">
                      {step.id}. {step.title}
                    </h3>
                  </div>
                </div>

                {step.actionUrl && (
                  <a
                    href={step.actionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                      step.officialGov
                        ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-xs'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <span>{step.actionLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>

              {/* Actionable Tips */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                  Important Action Items & Tips:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {step.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
