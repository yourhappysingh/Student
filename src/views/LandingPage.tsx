import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, Compass, ShieldCheck, ArrowRight, 
  Sparkles, CheckCircle2, Building, Plane, 
  FileCheck, Calculator, Users, Bot, 
  MapPin, Clock, Star, ExternalLink, HelpCircle, PhoneCall
} from 'lucide-react';
import { DisclaimerBox } from '../components/DisclaimerBox';

export const LandingPage: React.FC = () => {
  const { setActiveView, universities, courses, formatCurrency } = useApp();

  const journeySteps = [
    { step: 1, title: 'India 🇮🇳', desc: 'Profile & Dream' },
    { step: 2, title: 'University 🎓', desc: 'Find & Match' },
    { step: 3, title: 'Offer 📄', desc: 'Accept Conditions' },
    { step: 4, title: 'CAS 🔖', desc: 'Deposit & Pre-CAS' },
    { step: 5, title: 'Visa 🛂', desc: '28-Day Rule & VFS' },
    { step: 6, title: 'Flight ✈️', desc: 'Pack & Transit' },
    { step: 7, title: 'UK Arrival 🇬🇧', desc: 'First 72 Hours' },
    { step: 8, title: 'Accommodation 🏠', desc: 'Safe PBSA & Halls' },
    { step: 9, title: 'Settlement 🏛️', desc: 'SIM, Bank & GP' },
    { step: 10, title: 'Career 💼', desc: '20h Jobs & PSW' }
  ];

  const valuePillars = [
    {
      icon: GraduationCap,
      title: 'University & Course Matching',
      desc: 'Explore top Russell Group and UK universities with transparent Indian entry requirements, CGPA benchmarks, and verified tuition fees.'
    },
    {
      icon: ShieldCheck,
      title: 'UK Student Visa Hub',
      desc: 'Master the 28-day financial rule, CAS verification checklist, TB testing, and IHS surcharge with zero confusion.'
    },
    {
      icon: Calculator,
      title: 'Dual Currency Budget Calculator',
      desc: 'Calculate your exact first-year costs and monthly living expenses with live GBP (£) and INR (₹) estimates.'
    },
    {
      icon: Building,
      title: 'Accommodation & Scam Shield',
      desc: 'Browse verified student halls in Manchester, London, Leeds, and Birmingham while learning how to stay 100% safe from housing scams.'
    },
    {
      icon: Plane,
      title: 'First 72h UK Arrival Guide',
      desc: 'Step-by-step guidance from landing at Heathrow/Manchester to getting your UK eSIM, opening a bank account, and registering with the NHS.'
    },
    {
      icon: Bot,
      title: 'UK Student Buddy (AI Concierge)',
      desc: '24/7 intelligent assistance trained on official GOV.UK regulations, supporting English and Hinglish inquiries seamlessly.'
    }
  ];

  return (
    <div className="bg-[#F9F8F4] min-h-screen text-[#2D2926]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#2D2926] text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        {/* Background texture & soft sage accent glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#4A6741]/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3D3833] border border-[#4E4841] text-[#E9F0E6] text-xs font-semibold shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#4A6741] animate-pulse" />
            <span>Dedicated Platform for Indian Students Travelling to the UK</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal tracking-tight text-[#F9F8F4] max-w-4xl mx-auto leading-tight">
            Your Complete Roadmap from <span className="italic text-[#CDE0C8]">India to the UK</span>.
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl text-[#D9C5B2] max-w-3xl mx-auto font-normal leading-relaxed">
            “India se UK tak” — Find the right course, master your student visa, plan your finances in INR, book accommodation, and get settled in the UK. All in one place.
          </p>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              id="hero-btn-start"
              onClick={() => setActiveView('onboarding')}
              className="px-6 py-3.5 rounded-full bg-[#4A6741] hover:bg-[#3D5535] text-white font-medium text-sm sm:text-base shadow-lg hover:scale-105 transition-all flex items-center gap-2"
            >
              <span>Start My UK Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-btn-explore"
              onClick={() => setActiveView('universities')}
              className="px-6 py-3.5 rounded-full bg-[#3D3833] hover:bg-[#4E4841] border border-[#4E4841] text-[#F9F8F4] font-medium text-sm sm:text-base transition-all flex items-center gap-2"
            >
              <GraduationCap className="w-4 h-4 text-[#CDE0C8]" />
              <span>Explore Universities</span>
            </button>

            <button
              id="hero-btn-eligibility"
              onClick={() => setActiveView('quiz_course')}
              className="px-5 py-3.5 rounded-full bg-[#4A6741]/30 hover:bg-[#4A6741]/50 border border-[#4A6741] text-[#E9F0E6] font-medium text-sm transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-[#CDE0C8]" />
              <span>Check Eligibility</span>
            </button>
          </div>

          {/* Interactive Visual Journey Bar */}
          <div className="pt-12">
            <p className="text-xs uppercase tracking-widest text-[#8C867A] font-bold mb-4">
              Your 10-Stage Milestone Journey Map
            </p>

            <div className="bg-[#3D3833]/90 border border-[#4E4841] rounded-3xl p-4 sm:p-6 overflow-x-auto shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between min-w-[760px] gap-2">
                {journeySteps.map((step, idx) => (
                  <div key={idx} className="flex items-center flex-1">
                    <div 
                      onClick={() => setActiveView('journey')}
                      className="flex flex-col items-center text-center cursor-pointer group flex-1"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#2D2926] border border-[#4E4841] text-[#CDE0C8] group-hover:border-[#4A6741] group-hover:bg-[#4A6741] group-hover:text-white flex items-center justify-center font-bold text-xs transition-all shadow-xs">
                        {step.step}
                      </div>
                      <span className="text-xs font-semibold text-[#F9F8F4] mt-1.5 group-hover:text-[#CDE0C8] transition-colors whitespace-nowrap">
                        {step.title}
                      </span>
                      <span className="text-[10px] text-[#8C867A] whitespace-nowrap">
                        {step.desc}
                      </span>
                    </div>

                    {idx < journeySteps.length - 1 && (
                      <div className="h-0.5 w-6 bg-[#4E4841] mx-1 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Disclaimer Notice */}
        <DisclaimerBox type="visa" />

        {/* Why UK Student Journey Pillars */}
        <section className="space-y-6">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#2D2926]">
              Why Indian Students Choose UK Student Journey
            </h2>
            <p className="text-[#706C61] text-sm mt-2">
              Instead of navigating dozens of confusing websites, portals, and conflicting blogs, access everything inside one unified, student-centered platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {valuePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-[#E5E2D9] hover:border-[#4A6741] hover:shadow-md transition-all space-y-3 group shadow-2xs"
                >
                  <div className="w-12 h-12 rounded-full bg-[#E9F0E6] border border-[#CDE0C8] flex items-center justify-center text-[#4A6741] group-hover:bg-[#4A6741] group-hover:text-white transition-all shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-[#2D2926]">{pillar.title}</h3>
                  <p className="text-xs text-[#706C61] leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How it Works: 8 Simple Steps */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E5E2D9] shadow-2xs space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-[#E9F0E6] text-[#4A6741] text-xs font-bold uppercase tracking-wider">
              Step-by-Step Clarity
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#2D2926]">
              How UK Student Journey Works
            </h2>
            <p className="text-[#706C61] text-sm">
              We guide you from your initial research in India all the way to graduation and your Graduate Route (PSW) work visa in the UK.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Tell us about yourself', desc: 'Complete our 2-minute onboarding with your degree, scores, budget, and preferred intake.' },
              { step: '02', title: 'Match courses & uni', desc: 'Filter courses by Indian academic requirements, placement options, and scholarships.' },
              { step: '03', title: 'Track offers & CAS', desc: 'Manage your conditional offers, deposit deadlines, and university CAS questionnaires.' },
              { step: '04', title: 'Prepare student visa', desc: 'Follow our 28-day financial holding tracker and TB test clinic checklists.' },
              { step: '05', title: 'Book accommodation', desc: 'Secure student halls in safe areas with all bills included and scam-protection guarantees.' },
              { step: '06', title: 'Fly & arrive safely', desc: 'Use our 72-hour arrival plan, packing checklist, and transit directions.' },
              { step: '07', title: 'Get settled in UK', desc: 'Set up your UK SIM card, open a digital bank account, register with a GP, and start university.' },
              { step: '08', title: 'Build your career', desc: 'Use our UK-style CV builder and find 20h/week visa-compliant student jobs.' },
            ].map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#E5E2D9] space-y-2">
                <span className="text-xl font-bold text-[#4A6741]">{item.step}</span>
                <h4 className="font-semibold text-[#2D2926] text-sm">{item.title}</h4>
                <p className="text-xs text-[#706C61] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 text-center">
            <button
              onClick={() => setActiveView('onboarding')}
              className="px-8 py-3.5 rounded-full bg-[#4A6741] hover:bg-[#3D5535] text-white font-medium text-sm shadow-md transition-all inline-flex items-center gap-2"
            >
              <span>Get Started in 2 Minutes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Featured Universities Preview */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-serif font-normal text-[#2D2926]">Popular UK Universities for Indian Students</h2>
              <p className="text-[#706C61] text-xs mt-1">World-leading institutions with active Indian student societies and strong global rankings.</p>
            </div>
            <button
              onClick={() => setActiveView('universities')}
              className="text-xs font-semibold text-[#4A6741] hover:text-[#3D5535] flex items-center gap-1"
            >
              <span>View all universities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {universities.slice(0, 3).map((uni) => (
              <div
                key={uni.id}
                onClick={() => setActiveView('universities')}
                className="bg-white rounded-2xl border border-[#E5E2D9] overflow-hidden hover:shadow-md transition-all cursor-pointer group flex flex-col shadow-2xs"
              >
                <div className="h-40 relative overflow-hidden bg-[#F1EFE7]">
                  <img src={uni.image} alt={uni.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute top-3 left-3 bg-[#2D2926]/90 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                    UK Rank #{uni.rankingUk}
                  </div>
                  {uni.russellGroup && (
                    <div className="absolute top-3 right-3 bg-[#4A6741] text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      Russell Group
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-semibold text-[#2D2926] text-base group-hover:text-[#4A6741] transition-colors">{uni.name}</h3>
                    <p className="text-xs text-[#706C61] flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#8C867A]" /> {uni.city}, {uni.country}
                    </p>
                    <p className="text-xs text-[#706C61] mt-2.5 line-clamp-2">{uni.description}</p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E2D9] flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[11px] text-[#8C867A] block">Avg. Tuition</span>
                      <span className="font-bold text-[#2D2926]">{formatCurrency(uni.avgTuitionGbp)}/yr</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-[#8C867A] block">IELTS Min</span>
                      <span className="font-bold text-[#4A6741]">{uni.ieltsMin}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials from Indian Alumni */}
        <section className="bg-[#2D2926] text-white rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-[#3D3833] border border-[#4E4841] text-[#CDE0C8] text-xs font-bold uppercase">
              Student Stories
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#F9F8F4]">
              From Delhi, Mumbai & Bengaluru to UK Campuses
            </h2>
            <p className="text-[#D9C5B2] text-xs">
              Hear how students used UK Student Journey to manage their applications, finances, and first weeks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Karan Mehra',
                origin: 'Mumbai → University of Manchester (MSc Data Science)',
                quote: 'The 28-day visa funds calculator saved me from a major mistake with my bank statement date. Arrived in Manchester in Sept and already working a campus job!',
                stars: 5
              },
              {
                name: 'Ananya Deshmukh',
                origin: 'Pune → UCL London (MSc Banking & Digital Finance)',
                quote: 'Finding student halls in London was terrifying until I used the accommodation scam checklist. Got an ensuite near Bloomsbury with all bills included.',
                stars: 5
              },
              {
                name: 'Rohan Saxena',
                origin: 'Delhi → University of Leeds (MSc Advanced CS)',
                quote: 'The First 72h guide helped me set up my Monzo bank account and giffgaff eSIM before I even stepped out of Manchester airport. Incredible resource!',
                stars: 5
              }
            ].map((t, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#3D3833] border border-[#4E4841] space-y-3">
                <div className="flex text-[#D97706] gap-1">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D97706]" />
                  ))}
                </div>
                <p className="text-xs text-[#D9C5B2] italic leading-relaxed">“{t.quote}”</p>
                <div className="pt-2 border-t border-[#4E4841]">
                  <p className="font-semibold text-white text-xs">{t.name}</p>
                  <p className="text-[11px] text-[#CDE0C8]">{t.origin}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="bg-[#4A6741] rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-serif font-normal tracking-tight">
            Ready to Begin Your UK Journey?
          </h2>
          <p className="text-[#E9F0E6] text-sm sm:text-base max-w-2xl mx-auto">
            Create your free student profile, get a personalized timeline, and take confident steps toward your British degree.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setActiveView('onboarding')}
              className="px-8 py-4 rounded-full bg-[#FAF9F6] hover:bg-white text-[#2D2926] font-semibold text-sm sm:text-base shadow-lg hover:scale-105 transition-all inline-flex items-center gap-2"
            >
              <span>Start My Journey Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
