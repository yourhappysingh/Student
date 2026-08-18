import React, { useState } from 'react';
import { useApp, ActiveView } from '../context/AppContext';
import { 
  GraduationCap, Search, Sparkles, Bot, Menu, X, 
  Globe, Compass, ShieldCheck, Heart, UserCircle, 
  ArrowRight, Landmark, Building, MapPin, Briefcase 
} from 'lucide-react';
import { NotificationCenter } from './NotificationCenter';

export const Navbar: React.FC = () => {
  const { 
    activeView, setActiveView, currency, setCurrency, 
    setIsSearchOpen, setIsAIAssistantOpen, currentUser, 
    currentRole, studentProfile 
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { label: string; view: ActiveView; icon?: any }[] = [
    { label: 'Universities', view: 'universities' },
    { label: 'Courses', view: 'courses' },
    { label: 'Visa Hub', view: 'visa_hub' },
    { label: 'Budget', view: 'budget' },
    { label: 'Accommodation', view: 'accommodation' },
    { label: 'Cities', view: 'cities' },
    { label: 'Jobs & CV', view: 'jobs' },
    { label: 'Community', view: 'community' },
  ];

  return (
    <header className="bg-[#F9F8F4] border-b border-[#E5E2D9] text-[#2D2926] sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo */}
          <div 
            onClick={() => setActiveView('landing')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 rounded-full bg-[#4A6741] p-0.5 shadow-xs flex items-center justify-center group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-base sm:text-lg tracking-tight text-[#4A6741] group-hover:text-[#3D5535] transition-colors">
                  UK Student Journey
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-[#E9F0E6] text-[#4A6741] border border-[#CDE0C8] text-[10px] font-bold">
                  UK 🇬🇧 IN 🇮🇳
                </span>
              </div>
              <p className="text-[11px] text-[#706C61] font-medium hidden sm:block">
                India se UK tak — Your Complete Roadmap
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.view}
                id={`nav-link-${link.view}`}
                onClick={() => setActiveView(link.view)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeView === link.view
                    ? 'bg-[#E5E2D9] text-[#4A6741] font-semibold'
                    : 'text-[#706C61] hover:text-[#4A6741] hover:bg-[#F1EFE7]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Global Search Button */}
            <button
              id="btn-nav-search"
              onClick={() => setIsSearchOpen(true)}
              className="px-3.5 py-1.5 rounded-full bg-[#F1EFE7] hover:bg-[#E5E2D9] border border-[#E5E2D9] text-[#706C61] hover:text-[#2D2926] transition-colors flex items-center gap-2 text-xs font-medium"
              title="Search everything (Ctrl+K / Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-[#4A6741]" />
              <span className="hidden md:inline">Search resources...</span>
              <kbd className="hidden md:inline-flex px-1.5 py-0.5 text-[10px] bg-white border border-[#E5E2D9] rounded-md text-[#8C867A] font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Currency Switcher GBP / INR */}
            <button
              id="btn-nav-currency"
              onClick={() => setCurrency(currency === 'GBP' ? 'INR' : 'GBP')}
              className="px-3 py-1.5 rounded-full bg-[#F1EFE7] hover:bg-[#E5E2D9] border border-[#E5E2D9] text-xs font-bold text-[#2D2926] transition-colors flex items-center gap-1.5"
              title="Toggle between British Pounds (GBP) and Indian Rupees (INR)"
            >
              <span className="text-[#D97706] font-bold">{currency === 'GBP' ? '£ GBP' : '₹ INR'}</span>
            </button>

            {/* Ask AI Student Buddy CTA */}
            <button
              id="btn-nav-ai-buddy"
              onClick={() => setIsAIAssistantOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#4A6741] hover:bg-[#3D5535] text-white text-xs font-medium shadow-xs hover:scale-[1.02] transition-all"
            >
              <Bot className="w-3.5 h-3.5 text-[#E9F0E6]" />
              <span>AI Buddy</span>
            </button>

            {/* Notifications */}
            <NotificationCenter />

            {/* Primary Action / Profile */}
            {activeView === 'landing' ? (
              <button
                id="btn-nav-start-journey"
                onClick={() => setActiveView('onboarding')}
                className="px-4 py-1.5 rounded-full bg-[#D97706] hover:bg-[#b45309] text-white text-xs font-medium transition-all shadow-xs flex items-center gap-1"
              >
                <span>Start Journey</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                id="btn-nav-my-dashboard"
                onClick={() => setActiveView('dashboard')}
                className="px-3.5 py-1.5 rounded-full bg-[#4A6741] hover:bg-[#3D5535] text-white text-xs font-medium transition-all flex items-center gap-1.5 shadow-xs"
              >
                <span className="hidden sm:inline">My Dashboard</span>
                <span className="sm:hidden">App</span>
                <span className="px-1.5 py-0.2 rounded-full bg-[#3D5535] text-[10px] text-white">
                  {studentProfile.completionScore}%
                </span>
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#706C61] hover:text-[#2D2926] hover:bg-[#F1EFE7]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F9F8F4] border-b border-[#E5E2D9] px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {navLinks.map((link) => (
              <button
                key={link.view}
                onClick={() => {
                  setActiveView(link.view);
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 rounded-xl text-left text-xs font-medium transition-all ${
                  activeView === link.view
                    ? 'bg-[#E5E2D9] text-[#4A6741] font-semibold'
                    : 'bg-[#F1EFE7] text-[#706C61] hover:bg-[#E5E2D9]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E5E2D9] flex flex-col gap-2">
            <button
              onClick={() => {
                setIsAIAssistantOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-[#4A6741] text-white font-medium text-xs flex items-center justify-center gap-2"
            >
              <Bot className="w-4 h-4 text-[#E9F0E6]" />
              <span>Ask UK Student Buddy (AI Assistant)</span>
            </button>

            <button
              onClick={() => {
                setActiveView('journey');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2 rounded-xl bg-[#F1EFE7] border border-[#E5E2D9] text-[#2D2926] font-medium text-xs flex items-center justify-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-[#4A6741]" />
              <span>View 18-Stage UK Journey Roadmap</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
