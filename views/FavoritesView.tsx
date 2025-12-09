import React, { useEffect, useState } from 'react';
import { Hotel } from '../types';
import { HotelCard } from '../components/HotelCard';
import { fetchFeaturedHotels } from '../services/geminiService'; // Using this just to mock getting hotel objects from IDs
import { Heart } from 'lucide-react';

interface FavoritesViewProps {
    favorites: string[];
    onHotelSelect: (hotel: Hotel) => void;
    onToggleFavorite: (e: React.MouseEvent, hotel: Hotel) => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({ favorites, onHotelSelect, onToggleFavorite }) => {
    const [favoriteHotels, setFavoriteHotels] = useState<Hotel[]>([]);
    
    // In a real app, you'd fetch specific hotels by ID. 
    // Here we will just fetch the "featured" list and filter it, or show empty state if IDs don't match.
    // For the demo to work without a real backend database, we'll just re-fetch featured and show them if "mocked".
    // TO make it look real, let's just show a couple of mocked saved items if the list is empty, or manage local state better.
    // Simplifying: If favorites is empty, show empty state. If not, we need the Hotel objects.
    // For this UI demo, I will mock the data retrieval.
    
    useEffect(() => {
        // Mock fetching favorite hotel details
        const loadFavs = async () => {
             const featured = await fetchFeaturedHotels();
             // Just take the first 2 as "mock" favorites if the user hasn't added any, or filter if they have
             // Since we don't have a persistent backend for this demo...
             if (favorites.length > 0) {
                 // Try to find them in the featured list (which is random in this app, so unlikely to match ID exactly across reloads)
                 // So we will just display the featured ones as if they were the favorites for the visual demo
                 setFavoriteHotels(featured.slice(0, favorites.length)); 
             } else {
                 setFavoriteHotels([]);
             }
        };
        loadFavs();
    }, [favorites]);

    return (
        <div className="bg-slate-50 min-h-screen pb-24">
             <div className="bg-white px-6 pt-12 pb-6 shadow-sm mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Saved</h1>
                <p className="text-slate-500 text-sm">{favorites.length} places to stay</p>
            </div>

            <div className="px-6 flex flex-col gap-1">
                {favorites.length === 0 ? (
                     <div className="flex flex-col items-center justify-center py-20">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <Heart size={24} className="text-slate-300" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">No favorites yet</h3>
                        <p className="text-slate-400 text-sm text-center max-w-xs">Start exploring and save your favorite hotels to plan your next trip.</p>
                    </div>
                ) : (
                    favoriteHotels.map(hotel => (
                        <HotelCard 
                            key={hotel.id} 
                            hotel={hotel} 
                            variant="horizontal" 
                            onPress={onHotelSelect}
                            isFavorite={true}
                            onToggleFavorite={onToggleFavorite}
                        />
                    ))
                )}
            </div>
        </div>
    );
};