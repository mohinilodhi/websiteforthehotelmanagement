import React from 'react';
import { Star, MapPin, Heart } from 'lucide-react';
import { Hotel } from '../types';

interface HotelCardProps {
  hotel: Hotel;
  onPress: (hotel: Hotel) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (e: React.MouseEvent, hotel: Hotel) => void;
  variant?: 'vertical' | 'horizontal';
}

export const HotelCard: React.FC<HotelCardProps> = ({ 
  hotel, 
  onPress, 
  isFavorite = false, 
  onToggleFavorite,
  variant = 'vertical' 
}) => {
  if (variant === 'horizontal') {
    return (
      <div 
        onClick={() => onPress(hotel)}
        className="flex bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-4 cursor-pointer active:scale-[0.98] transition-transform duration-200"
      >
        <div className="w-1/3 relative">
          <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-full object-cover" />
        </div>
        <div className="w-2/3 p-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-slate-900 text-lg leading-tight mb-1">{hotel.name}</h3>
              <div className="flex items-center text-slate-500 text-sm">
                <MapPin size={14} className="mr-1" />
                <span className="truncate max-w-[150px]">{hotel.location}</span>
              </div>
            </div>
             <button 
                onClick={(e) => onToggleFavorite && onToggleFavorite(e, hotel)}
                className="p-1.5 rounded-full bg-slate-50 hover:bg-slate-100"
              >
                <Heart size={18} className={isFavorite ? "fill-red-500 text-red-500" : "text-slate-400"} />
              </button>
          </div>
          
          <div className="flex items-center gap-1 mt-2 mb-2">
            <Star size={14} className="text-amber-500 fill-amber-500" />
            <span className="font-semibold text-slate-900 text-sm">{hotel.rating}</span>
            <span className="text-slate-400 text-xs">({hotel.reviewsCount} reviews)</span>
          </div>

          <div className="flex justify-between items-end mt-1">
            <div className="flex flex-col">
              <span className="text-xs text-slate-400">Start from</span>
              <div className="flex items-baseline gap-1">
                <span className="text-blue-900 font-bold text-lg">${hotel.price}</span>
                <span className="text-slate-400 text-sm">/night</span>
              </div>
            </div>
            <button className="bg-blue-50 text-blue-900 text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
              View
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Vertical (Card) Variant
  return (
    <div 
      onClick={() => onPress(hotel)}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden min-w-[280px] w-[280px] cursor-pointer snap-start mx-1 first:ml-0 active:scale-[0.98] transition-transform duration-200"
    >
      <div className="relative h-40">
        <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-full object-cover" />
        <button 
          onClick={(e) => onToggleFavorite && onToggleFavorite(e, hotel)}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm"
        >
          <Heart size={18} className={isFavorite ? "fill-red-500 text-red-500" : "text-slate-400"} />
        </button>
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
          <Star size={12} className="text-amber-500 fill-amber-500" />
          <span className="text-xs font-bold text-slate-900">{hotel.rating}</span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-slate-900 text-lg mb-1 truncate">{hotel.name}</h3>
        <div className="flex items-center text-slate-500 text-sm mb-3">
          <MapPin size={14} className="mr-1" />
          <span className="truncate">{hotel.location}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <div>
            <span className="text-blue-900 font-bold text-xl">${hotel.price}</span>
            <span className="text-slate-400 text-sm">/night</span>
          </div>
           <span className="text-blue-600 text-sm font-medium">Details &rarr;</span>
        </div>
      </div>
    </div>
  );
};