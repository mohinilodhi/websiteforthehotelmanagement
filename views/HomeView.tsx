import React, { useEffect, useState } from 'react';
import { Search, Calendar, MapPin, Users, Loader2 } from 'lucide-react';
import { HotelCard } from '../components/HotelCard';
import { Hotel, SearchParams } from '../types';
import { fetchFeaturedHotels } from '../services/geminiService';

interface HomeViewProps {
  onSearch: (params: SearchParams) => void;
  onHotelSelect: (hotel: Hotel) => void;
  favorites: string[];
  onToggleFavorite: (e: React.MouseEvent, hotel: Hotel) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ 
  onSearch, 
  onHotelSelect, 
  favorites, 
  onToggleFavorite 
}) => {
  const [featuredHotels, setFeaturedHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search State
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState('');
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const hotels = await fetchFeaturedHotels();
      setFeaturedHotels(hotels);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleSearchClick = () => {
    onSearch({
        destination: destination || 'Anywhere',
        checkIn: 'Oct 20', // Mock
        checkOut: 'Oct 25', // Mock
        guests
    });
  };

  return (
    <div className="flex flex-col pb-24">
      {/* Hero Section */}
      <div className="relative bg-blue-900 text-white rounded-b-3xl pt-12 pb-24 px-6 overflow-hidden shadow-lg">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Find your perfect <br/> place to stay</h1>
          <p className="text-blue-200 text-sm">Discover premium hotels & resorts.</p>
        </div>
      </div>

      {/* Search Widget */}
      <div className="relative z-20 -mt-16 px-6">
        <div className="bg-white rounded-2xl shadow-xl p-4 border border-slate-100">
          
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3 mb-3">
            <div className="bg-blue-50 p-2 rounded-full text-blue-900">
                <MapPin size={20} />
            </div>
            <input 
                type="text" 
                placeholder="Where to?" 
                className="flex-1 outline-none text-slate-900 placeholder-slate-400 font-medium"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
            />
          </div>

          <div className="flex gap-4 mb-4">
             <div className="flex-1 flex items-center gap-3 border-b border-slate-100 pb-3">
                <div className="bg-blue-50 p-2 rounded-full text-blue-900">
                    <Calendar size={20} />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-slate-400">Dates</span>
                    <input 
                        type="text" 
                        placeholder="Add dates"
                        className="w-full outline-none text-slate-900 text-sm font-medium bg-transparent"
                        value={dates}
                        onChange={(e) => setDates(e.target.value)}
                    />
                </div>
             </div>
             
             <div className="w-1/3 flex items-center gap-2 border-b border-slate-100 pb-3">
                <div className="bg-blue-50 p-2 rounded-full text-blue-900">
                    <Users size={20} />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs text-slate-400">Guests</span>
                    <select 
                        className="outline-none text-slate-900 text-sm font-medium bg-transparent"
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                    >
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                        <option value={3}>3</option>
                        <option value={4}>4+</option>
                    </select>
                </div>
             </div>
          </div>

          <button 
            onClick={handleSearchClick}
            className="w-full bg-blue-900 text-white font-bold py-3.5 rounded-xl hover:bg-blue-800 transition-colors shadow-md active:scale-[0.98]"
          >
            Search Hotels
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 mt-8">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-900">Categories</h2>
            <button className="text-blue-600 text-sm font-medium">See all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {['Luxury', 'Resort', 'Boutique', 'Villa', 'Apartment'].map((cat, i) => (
                <button key={i} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${i === 0 ? 'bg-blue-900 text-white shadow-md' : 'bg-white text-slate-600 border border-slate-200'}`}>
                    {cat}
                </button>
            ))}
        </div>
      </div>

      {/* Featured Carousel */}
      <div className="px-6 mt-8">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-900">Featured Stays</h2>
        </div>
        
        {loading ? (
            <div className="flex justify-center py-10">
                <Loader2 className="animate-spin text-blue-900" size={32} />
            </div>
        ) : (
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6 snap-x">
                {featuredHotels.map(hotel => (
                    <HotelCard 
                        key={hotel.id} 
                        hotel={hotel} 
                        onPress={onHotelSelect} 
                        isFavorite={favorites.includes(hotel.id)}
                        onToggleFavorite={onToggleFavorite}
                    />
                ))}
            </div>
        )}
      </div>
    </div>
  );
};