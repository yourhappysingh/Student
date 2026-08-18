import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Check, Clock, ExternalLink, Trash2 } from 'lucide-react';
import { ActiveView } from '../context/AppContext';

export const NotificationCenter: React.FC = () => {
  const { notifications, markNotificationRead, clearAllNotifications, setActiveView } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="relative">
      <button
        id="btn-notifications-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full text-[#706C61] hover:text-[#2D2926] hover:bg-[#F1EFE7] transition-colors relative"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#D97706] text-white text-[10px] font-bold flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div 
            id="notifications-dropdown-menu"
            className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#F9F8F4] rounded-2xl shadow-2xl border border-[#E5E2D9] z-50 overflow-hidden text-[#2D2926] animate-in fade-in zoom-in-95 duration-100"
          >
            <div className="p-3 bg-[#F1EFE7] border-b border-[#E5E2D9] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm text-[#2D2926]">Notifications</span>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#E9F0E6] text-[#4A6741] text-xs font-semibold">
                    {unreadCount} new
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  onClick={clearAllNotifications}
                  className="text-xs text-[#4A6741] hover:text-[#3D5535] font-medium"
                >
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[#E5E2D9]">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-[#8C867A] text-sm">
                  No notifications yet
                </div>
              ) : (
                notifications.map(n => (
                  <div
                    key={n.id}
                    onClick={() => {
                      markNotificationRead(n.id);
                      if (n.actionUrl) {
                        setActiveView(n.actionUrl as ActiveView);
                        setIsOpen(false);
                      }
                    }}
                    className={`p-3.5 hover:bg-[#F1EFE7] transition-colors cursor-pointer flex gap-3 items-start ${
                      !n.read ? 'bg-[#E9F0E6]/50' : ''
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${!n.read ? 'bg-[#4A6741]' : 'bg-transparent'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#2D2926]">{n.title}</p>
                      <p className="text-xs text-[#706C61] mt-0.5 line-clamp-2">{n.message}</p>
                      <span className="text-[10px] text-[#8C867A] mt-1 block flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" /> {n.timestamp}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-2.5 bg-[#F1EFE7] border-t border-[#E5E2D9] text-center">
              <button
                onClick={() => {
                  setActiveView('dashboard');
                  setIsOpen(false);
                }}
                className="text-xs font-semibold text-[#4A6741] hover:text-[#3D5535]"
              >
                View Dashboard Journey & Tasks
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
