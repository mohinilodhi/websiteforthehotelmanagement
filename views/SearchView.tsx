import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown, Search as SearchIcon, Loader2, ArrowLeft } from 'lucide-react';
import { Hotel, SearchParams } from '../types';
import { HotelCard } from '../components/HotelCard';
import { searchHotels } from '../services/geminiService';

interface SearchViewProps {
  initialQuery?: SearchParams;
  onHotelSelect: (hotel: Hotel) => void;
  favorites: string[];
  onToggleFavorite: (e: React.MouseEvent, hotel: Hotel) => void;
  onBack: () => void;
}

export const SearchView: React.FC<SearchViewProps> = ({ 
  initialQuery, 
  onHotelSelect, 
  favorites, 
  onToggleFavorite,
  onBack
}) => {
  const [results, setResults] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(initialQuery?.destination || '');

  // Fetch results when component mounts or query changes
  useEffect(() => {
    const performSearch = async () => {
      setLoading(true);
      const data = await searchHotels(searchTerm || 'luxury hotels');
      setResults(data);
      setLoading(false);
    };

    // Debounce or just run once on mount if term exists
    if (searchTerm) {
        performSearch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount mostly, real app would have more complex effect deps

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const data = await searchHotels(searchTerm);
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm sticky top-0 z-30">
        <div className="flex items-center gap-3 mb-4">
             <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-100">
                <ArrowLeft size={24} className="text-slate-900" />
            </button>
            <form onSubmit={handleSearchSubmit} className="flex-1 relative">
                <SearchIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                    type="text" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Where to next?" 
                    className="w-full bg-slate-100 rounded-xl py-3 pl-10 pr-4 outline-none text-slate-900 font-medium"
                />
            </form>
            <button className="bg-slate-100 p-3 rounded-xl">
                <Filter size={20} className="text-slate-900" />
            </button>
        </div>
        
        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {['Price', 'Rating', 'Amenities', 'Type'].map((filter) => (
                <button key={filter} className="flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-600 whitespace-nowrap">
                    {filter} <ChevronDown size={12} />
                </button>
            ))}
        </div>
      </div>

      {/* Results */}
      <div className="px-6 py-4">
        <div className="flex justify-between items-baseline mb-4">
            <h2 className="font-bold text-lg text-slate-900">
                {loading ? 'Searching...' : `${results.length} properties found`}
            </h2>
            <span className="text-xs text-slate-500">Sorted by Recommended</span>
        </div>

        {loading ? (
             <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="animate-spin text-blue-900 mb-4" size={40} />
                <p className="text-slate-400">Finding best deals...</p>
            </div>
        ) : (
            <div className="flex flex-col gap-1">
                {results.map(hotel => (
                    <HotelCard 
                        key={hotel.id} 
                        hotel={hotel} 
                        variant="horizontal" 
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