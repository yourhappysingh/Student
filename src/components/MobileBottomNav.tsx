import React from 'react';
import { useApp, ActiveView } from '../context/AppContext';
import { LayoutDashboard, Compass, BookOpen, MessageSquareQuote, UserCircle } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { activeView, setActiveView } = useApp();

  const tabs: { id: ActiveView; label: string; icon: any }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'journey', label: 'Journey', icon: Compass },
    { id: 'courses', label: 'Explore', icon: BookOpen },
    { id: 'support', label: 'Support', icon: MessageSquareQuote },
    { id: 'profile', label: 'Profile', icon: UserCircle },
  ];

  return (
    <div 
      id="mobile-bottom-navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 bg-[#F1EFE7]/95 backdrop-blur-md border-t border-[#E5E2D9] text-[#706C61] z-40 px-2 py-1.5 flex items-center justify-around shadow-lg"
    >
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeView === tab.id;

        return (
          <button
            key={tab.id}
            id={`mobile-tab-${tab.id}`}
            onClick={() => setActiveView(tab.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${
              isActive
                ? 'text-[#4A6741] font-bold scale-105'
                : 'text-[#706C61] hover:text-[#2D2926]'
            }`}
          >
            <Icon className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
