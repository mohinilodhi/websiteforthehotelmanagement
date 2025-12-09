import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomeView } from './views/HomeView';
import { SearchView } from './views/SearchView';
import { HotelDetailView } from './views/HotelDetailView';
import { BookingsView } from './views/BookingsView';
import { FavoritesView } from './views/FavoritesView';
import { ProfileView } from './views/ProfileView';
import { Hotel, ViewState, SearchParams } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [searchParams, setSearchParams] = useState<SearchParams | undefined>(undefined);
  const [favorites, setFavorites] = useState<string[]>([]);

  const handleHotelSelect = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setCurrentView('HOTEL_DETAIL');
  };

  const handleSearch = (params: SearchParams) => {
    setSearchParams(params);
    setCurrentView('SEARCH');
  };

  const handleBack = () => {
    if (currentView === 'HOTEL_DETAIL') {
      // If we came from search, go back to search, else home
      if (searchParams) {
          setCurrentView('SEARCH');
      } else {
          setCurrentView('HOME');
      }
      setSelectedHotel(null);
    } else if (currentView === 'SEARCH') {
      setCurrentView('HOME');
    }
  };

  const toggleFavorite = (e: React.MouseEvent, hotel: Hotel) => {
    e.stopPropagation();
    setFavorites(prev => {
        if (prev.includes(hotel.id)) {
            return prev.filter(id => id !== hotel.id);
        }
        return [...prev, hotel.id];
    });
  };

  const handleBook = (hotel: Hotel) => {
      alert(`Booking initiated for ${hotel.name}! In a real app, this would open a checkout flow.`);
  };

  const renderView = () => {
    switch (currentView) {
      case 'HOME':
        return (
            <HomeView 
                onSearch={handleSearch} 
                onHotelSelect={handleHotelSelect} 
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
            />
        );
      case 'SEARCH':
        return (
            <SearchView 
                initialQuery={searchParams} 
                onHotelSelect={handleHotelSelect} 
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onBack={handleBack}
            />
        );
      case 'HOTEL_DETAIL':
        if (!selectedHotel) return null;
        return (
            <HotelDetailView 
                hotel={selectedHotel} 
                onBack={handleBack} 
                isFavorite={favorites.includes(selectedHotel.id)}
                onToggleFavorite={toggleFavorite}
                onBook={handleBook}
            />
        );
      case 'BOOKINGS':
        return <BookingsView />;
      case 'FAVORITES':
        return (
            <FavoritesView 
                favorites={favorites} 
                onHotelSelect={handleHotelSelect} 
                onToggleFavorite={toggleFavorite}
            />
        );
      case 'PROFILE':
        return <ProfileView />;
      default:
        return <HomeView onSearch={handleSearch} onHotelSelect={handleHotelSelect} favorites={favorites} onToggleFavorite={toggleFavorite} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen w-full max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-slate-200">
      {renderView()}
      
      {/* Show Bottom Nav unless in Hotel Detail view */}
      {currentView !== 'HOTEL_DETAIL' && (
        <Navigation currentView={currentView} onChangeView={setCurrentView} />
      )}
    </div>
  );
}