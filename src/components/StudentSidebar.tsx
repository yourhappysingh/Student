import React from 'react';
import { useApp, ActiveView } from '../context/AppContext';
import { 
  LayoutDashboard, Compass, GraduationCap, BookOpen, 
  GitCompare, Sparkles, FileCheck, ShieldAlert, 
  FolderLock, Calculator, Award, Building, 
  Plane, Sliders, Briefcase, FileText, 
  Users, MessageSquareQuote, HelpCircle, 
  AlertOctagon, UserCircle, Settings, ShieldCheck, 
  ChevronRight, BadgeCheck
} from 'lucide-react';

export const StudentSidebar: React.FC = () => {
  const { 
    activeView, setActiveView, currentStage, studentProfile, 
    currentRole, tickets 
  } = useApp();

  const openTicketsCount = tickets.filter(t => t.status !== 'Closed' && t.status !== 'Resolved').length;

  const navSections: {
    category: string;
    items: {
      id: ActiveView;
      label: string;
      icon: any;
      badge?: string | number;
      highlight?: boolean;
    }[];
  }[] = [
    {
      category: 'My Progress',
      items: [
        { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard, highlight: true },
        { id: 'journey', label: '18-Stage Timeline', icon: Compass, badge: 'Active' },
        { id: 'profile', label: 'My Profile & Data', icon: UserCircle },
      ]
    },
    {
      category: 'Discovery & Matching',
      items: [
        { id: 'universities', label: 'Universities', icon: GraduationCap },
        { id: 'courses', label: 'Course Search', icon: BookOpen },
        { id: 'compare', label: 'Compare Courses', icon: GitCompare },
        { id: 'quiz_course', label: 'Course Match Quiz', icon: Sparkles },
        { id: 'quiz_city', label: 'City Match Quiz', icon: Sparkles },
      ]
    },
    {
      category: 'Applications & Visa',
      items: [
        { id: 'applications', label: 'Offer & CAS Tracker', icon: FileCheck },
        { id: 'visa_hub', label: 'UK Visa Hub & Rules', icon: ShieldCheck, highlight: true },
        { id: 'document_vault', label: 'Document Vault', icon: FolderLock },
        { id: 'scholarships', label: 'Scholarship Finder', icon: Award },
      ]
    },
    {
      category: 'Finance & Accommodation',
      items: [
        { id: 'budget', label: 'Budget & Cost Calc', icon: Calculator },
        { id: 'accommodation', label: 'Housing & Scam Shield', icon: Building },
        { id: 'cities', label: 'UK City Guides', icon: Compass },
      ]
    },
    {
      category: 'Arrival & UK Settlement',
      items: [
        { id: 'travel_arrival', label: 'First 72h & Packing', icon: Plane },
        { id: 'uk_setup', label: 'SIM, Bank & NHS Setup', icon: Sliders },
        { id: 'jobs', label: 'Part-Time Jobs & CV', icon: Briefcase },
        { id: 'cv_builder', label: 'UK CV Builder', icon: FileText },
      ]
    },
    {
      category: 'Community & Support',
      items: [
        { id: 'community', label: 'Student Community', icon: Users },
        { id: 'support', label: 'Support & Advisor Desk', icon: MessageSquareQuote, badge: openTicketsCount > 0 ? openTicketsCount : undefined },
        { id: 'knowledge_hub', label: 'Knowledge Hub', icon: BookOpen },
        { id: 'faq', label: 'Searchable FAQs', icon: HelpCircle },
        { id: 'emergency', label: 'Emergency Help UK', icon: AlertOctagon },
      ]
    }
  ];

  if (currentRole === 'admin') {
    navSections.unshift({
      category: 'Admin Control',
      items: [
        { id: 'admin', label: 'Admin CMS & Analytics', icon: ShieldAlert, highlight: true }
      ]
    });
  } else if (currentRole === 'advisor') {
    navSections.unshift({
      category: 'Advisor Portal',
      items: [
        { id: 'advisor', label: 'Assigned Students Desk', icon: ShieldCheck, highlight: true }
      ]
    });
  }

  return (
    <aside 
      id="student-main-sidebar"
      className="hidden md:flex flex-col w-64 bg-[#F1EFE7] border-r border-[#E5E2D9] shrink-0 text-[#2D2926] min-h-screen text-xs overflow-y-auto"
    >
      {/* Student Badge Card in Sidebar */}
      <div className="p-4 border-b border-[#E5E2D9] bg-white/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#D9C5B2] flex items-center justify-center text-[#2D2926] font-bold text-sm shadow-2xs">
            {studentProfile.fullName.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-[#2D2926] text-sm truncate">{studentProfile.fullName}</p>
            <p className="text-[11px] text-[#706C61] truncate">
              {studentProfile.targetUniversity || 'Exploring UK'}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#706C61] mb-1">
            <span>Roadmap Progress</span>
            <span className="font-bold text-[#4A6741]">{studentProfile.completionScore}%</span>
          </div>
          <div className="w-full h-1.5 bg-[#E5E2D9] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#4A6741] rounded-full transition-all duration-500"
              style={{ width: `${studentProfile.completionScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* Navigation Sections */}
      <div className="p-4 space-y-6 flex-1">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            <div className="px-3 py-1 text-[10px] uppercase tracking-widest text-[#8C867A] font-bold">
              {section.category}
            </div>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;

              return (
                <button
                  key={item.id}
                  id={`sidebar-link-${item.id}`}
                  onClick={() => setActiveView(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg font-medium transition-all ${
                    isActive
                      ? 'bg-[#E5E2D9] text-[#4A6741] font-semibold shadow-2xs'
                      : 'hover:bg-[#E5E2D9]/60 text-[#706C61] hover:text-[#4A6741]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#4A6741]' : 'text-[#8C867A]'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive 
                        ? 'bg-[#4A6741] text-white' 
                        : 'bg-[#E5E2D9] text-[#706C61]'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Advisor Quick Contact snippet */}
      <div className="p-4 bg-[#E5E2D9] m-3 rounded-2xl text-[#2D2926]">
        <div className="flex items-center gap-2 text-[11px] text-[#706C61] mb-1">
          <BadgeCheck className="w-3.5 h-3.5 text-[#4A6741]" />
          <span className="font-medium">Assigned UK Advisor</span>
        </div>
        <p className="font-semibold text-[#2D2926] text-xs">Dr. Neha Verma</p>
        <p className="text-[10px] text-[#706C61] mt-0.5">Pre-CAS & Visa Guidance</p>
        <button
          onClick={() => setActiveView('support')}
          className="mt-2.5 w-full py-2 bg-[#4A6741] hover:bg-[#3D5535] text-white text-xs font-medium rounded-lg text-center transition-colors shadow-2xs"
        >
          Message Advisor
        </button>
      </div>
    </aside>
  );
};
