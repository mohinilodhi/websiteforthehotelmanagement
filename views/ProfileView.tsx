import React from 'react';
import { User, Settings, CreditCard, Bell, Shield, LogOut, ChevronRight } from 'lucide-react';

export const ProfileView = () => {
  const menuItems = [
    { icon: <User size={20} />, label: 'Personal Information' },
    { icon: <CreditCard size={20} />, label: 'Payments and Payouts' },
    { icon: <Bell size={20} />, label: 'Notifications' },
    { icon: <Shield size={20} />, label: 'Security and Privacy' },
    { icon: <Settings size={20} />, label: 'Preferences' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      <div className="bg-white px-6 pt-12 pb-8 shadow-sm mb-6">
        <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center border-4 border-white shadow-md text-3xl">
                👨‍💻
            </div>
            <div>
                <h1 className="text-2xl font-bold text-slate-900">Alex Traveler</h1>
                <p className="text-slate-500 text-sm">Genius Level 3 Member</p>
            </div>
        </div>
      </div>

      <div className="px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
            {menuItems.map((item, i) => (
                <button key={i} className="w-full flex items-center justify-between p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3 text-slate-700">
                        <div className="text-slate-400">{item.icon}</div>
                        <span className="font-medium text-sm">{item.label}</span>
                    </div>
                    <ChevronRight size={16} className="text-slate-300" />
                </button>
            ))}
        </div>

         <button className="w-full flex items-center justify-center gap-2 p-4 text-red-500 font-medium hover:bg-red-50 rounded-xl transition-colors">
            <LogOut size={20} />
            <span>Log Out</span>
        </button>

         <div className="mt-8 text-center">
            <p className="text-xs text-slate-400">Version 1.0.0</p>
            <p className="text-xs text-slate-400">LuxeStay Inc.</p>
        </div>
      </div>
    </div>
  );
};