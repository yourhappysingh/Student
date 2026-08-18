import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, ShieldCheck, PhoneCall, ExternalLink, 
  MapPin, Heart, Mail, HelpCircle 
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <footer className="bg-[#F1EFE7] text-[#706C61] border-t border-[#E5E2D9] text-xs mt-auto">
      {/* Official Government & Partner Sources Bar */}
      <div className="bg-[#E5E2D9]/80 border-b border-[#E5E2D9] py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#2D2926]">
            <ShieldCheck className="w-4 h-4 text-[#4A6741] shrink-0" />
            <span className="font-semibold text-[#2D2926]">Official Regulatory Resources:</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href="https://www.gov.uk/student-visa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#706C61] hover:text-[#4A6741] inline-flex items-center gap-1 transition-colors"
            >
              UK Visas & Immigration (GOV.UK) <ExternalLink className="w-3 h-3 text-[#8C867A]" />
            </a>
            <a
              href="https://www.ukcisa.org.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#706C61] hover:text-[#4A6741] inline-flex items-center gap-1 transition-colors"
            >
              UKCISA Advice <ExternalLink className="w-3 h-3 text-[#8C867A]" />
            </a>
            <a
              href="https://www.britishcouncil.in/study-uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#706C61] hover:text-[#4A6741] inline-flex items-center gap-1 transition-colors"
            >
              British Council India <ExternalLink className="w-3 h-3 text-[#8C867A]" />
            </a>
            <a
              href="https://www.hcilondon.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#706C61] hover:text-[#4A6741] inline-flex items-center gap-1 transition-colors"
            >
              High Commission of India (London) <ExternalLink className="w-3 h-3 text-[#8C867A]" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Col 1: Brand & Mission */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#4A6741] flex items-center justify-center text-white shadow-2xs">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="font-semibold text-[#2D2926] text-base">UK Student Journey</span>
          </div>
          <p className="text-[#706C61] leading-relaxed pr-6">
            “India se UK tak” — The complete technology platform guiding Indian students from course discovery, offer acceptance, and CAS tracking to UK student visa, flight arrival, and settlement.
          </p>
          <div className="pt-2 flex items-center gap-3 text-xs text-[#2D2926]">
            <div className="px-3 py-1.5 rounded-xl bg-white border border-[#E5E2D9] flex items-center gap-1.5 shadow-2xs">
              <PhoneCall className="w-3.5 h-3.5 text-[#4A6741]" />
              <span>UK Emergency: <strong className="text-[#2D2926]">999</strong> | NHS: <strong className="text-[#2D2926]">111</strong></span>
            </div>
          </div>
        </div>

        {/* Col 2: Journey Stages */}
        <div className="space-y-2.5">
          <p className="font-bold text-[#8C867A] uppercase tracking-widest text-[10px]">Journey Stages</p>
          <ul className="space-y-1.5 text-xs">
            <li><button onClick={() => setActiveView('universities')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">University Discovery</button></li>
            <li><button onClick={() => setActiveView('courses')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Course Search & Filters</button></li>
            <li><button onClick={() => setActiveView('compare')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Course Comparison</button></li>
            <li><button onClick={() => setActiveView('applications')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Offer & CAS Tracker</button></li>
            <li><button onClick={() => setActiveView('visa_hub')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">UK Student Visa Hub</button></li>
            <li><button onClick={() => setActiveView('document_vault')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Document Vault</button></li>
          </ul>
        </div>

        {/* Col 3: Finance & Living */}
        <div className="space-y-2.5">
          <p className="font-bold text-[#8C867A] uppercase tracking-widest text-[10px]">Finance & Living</p>
          <ul className="space-y-1.5 text-xs">
            <li><button onClick={() => setActiveView('budget')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Budget Calculator (GBP & INR)</button></li>
            <li><button onClick={() => setActiveView('scholarships')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Scholarship Finder</button></li>
            <li><button onClick={() => setActiveView('accommodation')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Accommodation & Housing</button></li>
            <li><button onClick={() => setActiveView('cities')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">UK City Guides</button></li>
            <li><button onClick={() => setActiveView('travel_arrival')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">First 72h Arrival Guide</button></li>
            <li><button onClick={() => setActiveView('uk_setup')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">SIM, Bank & NHS Setup</button></li>
          </ul>
        </div>

        {/* Col 4: Careers & Support */}
        <div className="space-y-2.5">
          <p className="font-bold text-[#8C867A] uppercase tracking-widest text-[10px]">Careers & Help</p>
          <ul className="space-y-1.5 text-xs">
            <li><button onClick={() => setActiveView('jobs')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Part-Time Jobs (20h rule)</button></li>
            <li><button onClick={() => setActiveView('cv_builder')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">UK-Style CV Builder</button></li>
            <li><button onClick={() => setActiveView('community')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Indian Student Community</button></li>
            <li><button onClick={() => setActiveView('support')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Support & Advisor Tickets</button></li>
            <li><button onClick={() => setActiveView('faq')} className="text-[#706C61] hover:text-[#4A6741] transition-colors">Searchable FAQs</button></li>
            <li><button onClick={() => setActiveView('emergency')} className="text-[#9B1C1C] hover:underline font-semibold">Emergency Contacts UK</button></li>
          </ul>
        </div>
      </div>

      {/* Legal & Educational Disclaimer */}
      <div className="border-t border-[#E5E2D9] bg-[#F9F8F4] px-4 sm:px-6 py-6">
        <div className="max-w-7xl mx-auto space-y-2 text-[11px] text-[#8C867A] leading-relaxed">
          <p>
            <strong className="text-[#706C61]">Important Disclaimer:</strong> UK Student Journey is an educational and informational planning platform designed for Indian students. We do not provide regulated immigration advice under the Immigration and Asylum Act 1999 (OISC). All visa guidance is referenced directly from current UK Visas and Immigration (UKVI / GOV.UK) publications. Users must verify individual requirements with their licensed student sponsor university or an OISC-registered adviser before submitting legal visa applications.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E5E2D9] text-[#8C867A]">
            <p>© {new Date().getFullYear()} UK Student Journey Platform. All rights reserved.</p>
            <p className="flex items-center gap-1 text-[#706C61]">
              Built with care for international students travelling from India to the United Kingdom 🇮🇳 🇬🇧
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
