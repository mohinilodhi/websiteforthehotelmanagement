import React from 'react';
import { Home, Search, Heart, Briefcase, User } from 'lucide-react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  const getIconColor = (view: ViewState) => 
    (currentView === view || (currentView === 'HOTEL_DETAIL' && view === 'SEARCH')) 
      ? "text-blue-900" 
      : "text-gray-400";

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-3 px-6 pb-6 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-between items-center max-w-md mx-auto">
        <button onClick={() => onChangeView('HOME')} className="flex flex-col items-center gap-1">
          <Home size={24} className={getIconColor('HOME')} fill={currentView === 'HOME' ? "currentColor" : "none"} />
          <span className={`text-xs font-medium ${currentView === 'HOME' ? 'text-blue-900' : 'text-gray-400'}`}>Home</span>
        </button>
        
        <button onClick={() => onChangeView('SEARCH')} className="flex flex-col items-center gap-1">
          <Search size={24} className={getIconColor('SEARCH')} />
          <span className={`text-xs font-medium ${currentView === 'SEARCH' || currentView === 'HOTEL_DETAIL' ? 'text-blue-900' : 'text-gray-400'}`}>Search</span>
        </button>
        
        <button onClick={() => onChangeView('FAVORITES')} className="flex flex-col items-center gap-1">
          <Heart size={24} className={getIconColor('FAVORITES')} fill={currentView === 'FAVORITES' ? "currentColor" : "none"} />
          <span className={`text-xs font-medium ${currentView === 'FAVORITES' ? 'text-blue-900' : 'text-gray-400'}`}>Saved</span>
        </button>
        
        <button onClick={() => onChangeView('BOOKINGS')} className="flex flex-col items-center gap-1">
          <Briefcase size={24} className={getIconColor('BOOKINGS')} fill={currentView === 'BOOKINGS' ? "currentColor" : "none"} />
          <span className={`text-xs font-medium ${currentView === 'BOOKINGS' ? 'text-blue-900' : 'text-gray-400'}`}>Trips</span>
        </button>
        
        <button onClick={() => onChangeView('PROFILE')} className="flex flex-col items-center gap-1">
          <User size={24} className={getIconColor('PROFILE')} fill={currentView === 'PROFILE' ? "currentColor" : "none"} />
          <span className={`text-xs font-medium ${currentView === 'PROFILE' ? 'text-blue-900' : 'text-gray-400'}`}>Profile</span>
        </button>
      </div>
    </div>
  );
};