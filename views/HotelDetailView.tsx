import React from 'react';
import { Star, MapPin, Wifi, Coffee, Award, ShieldCheck, ChevronLeft, Heart, Share2 } from 'lucide-react';
import { Hotel } from '../types';

interface HotelDetailViewProps {
  hotel: Hotel;
  onBack: () => void;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent, hotel: Hotel) => void;
  onBook: (hotel: Hotel) => void;
}

export const HotelDetailView: React.FC<HotelDetailViewProps> = ({ 
  hotel, 
  onBack, 
  isFavorite, 
  onToggleFavorite,
  onBook
}) => {
  return (
    <div className="bg-white min-h-screen pb-28 relative">
      {/* Image Gallery / Hero */}
      <div className="relative h-[45vh]">
        <img src={hotel.imageUrl} alt={hotel.name} className="w-full h-full object-cover" />
        
        {/* Top Nav Overlay */}
        <div className="absolute top-0 left-0 w-full p-6 pt-12 flex justify-between items-center z-10 bg-gradient-to-b from-black/50 to-transparent">
          <button onClick={onBack} className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-3">
             <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors">
                <Share2 size={20} />
            </button>
             <button 
                onClick={(e) => onToggleFavorite(e, hotel)}
                className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30 transition-colors"
            >
                <Heart size={20} className={isFavorite ? "fill-red-500 text-red-500" : "text-white"} />
            </button>
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative -mt-10 bg-white rounded-t-3xl px-6 pt-8">
        {/* Header Info */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">{hotel.name}</h1>
          <div className="flex items-center text-slate-500 text-sm mb-4">
             <MapPin size={16} className="text-blue-900 mr-1" />
             <span>{hotel.location}</span>
          </div>
          
          <div className="flex justify-between items-center border-b border-slate-100 pb-6">
            <div className="flex flex-col items-center px-4 border-r border-slate-100 flex-1">
                <div className="flex items-center gap-1 mb-1">
                    <Star size={16} className="text-amber-500 fill-amber-500" />
                    <span className="font-bold text-slate-900">{hotel.rating}</span>
                </div>
                <span className="text-xs text-slate-400">{hotel.reviewsCount} reviews</span>
            </div>
             <div className="flex flex-col items-center px-4 border-r border-slate-100 flex-1">
                <Award size={20} className="text-blue-900 mb-1" />
                <span className="text-xs text-slate-400">Top Choice</span>
            </div>
             <div className="flex flex-col items-center px-4 flex-1">
                <ShieldCheck size={20} className="text-blue-900 mb-1" />
                <span className="text-xs text-slate-400">Verified</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-3">About</h2>
            <p className="text-slate-600 leading-relaxed text-sm">
                {hotel.description}
            </p>
        </div>

        {/* Amenities */}
        <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Amenities</h2>
            <div className="grid grid-cols-4 gap-4">
                {hotel.amenities.slice(0, 4).map((amenity, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <div className="bg-slate-50 p-3 rounded-xl text-slate-600">
                             {i % 2 === 0 ? <Wifi size={20} /> : <Coffee size={20} />}
                        </div>
                        <span className="text-xs text-slate-500 text-center truncate w-full">{amenity}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Location / Map Placeholder */}
        <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Location</h2>
            <div className="w-full h-40 bg-slate-200 rounded-2xl relative overflow-hidden flex items-center justify-center">
                 <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/-74.5,40,13/800x400?access_token=YOUR_ACCESS_TOKEN')] bg-cover bg-center opacity-50"></div>
                 <button className="relative z-10 bg-white px-4 py-2 rounded-full shadow-md text-sm font-semibold text-blue-900">
                    View on Map
                 </button>
            </div>
        </div>

        {/* Reviews */}
        <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
                 <h2 className="text-lg font-bold text-slate-900">Reviews</h2>
                 <button className="text-blue-900 text-sm font-semibold">See All</button>
            </div>
            
            {hotel.reviews && hotel.reviews.length > 0 ? (
                hotel.reviews.map((review, i) => (
                    <div key={i} className="bg-slate-50 p-4 rounded-xl mb-3">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center text-blue-900 font-bold text-xs">
                                    {review.author.charAt(0)}
                                </div>
                                <span className="font-semibold text-sm text-slate-900">{review.author}</span>
                            </div>
                            <div className="flex bg-white px-2 py-1 rounded-md shadow-sm">
                                <Star size={10} className="text-amber-500 fill-amber-500 mr-1" />
                                <span className="text-xs font-bold">{review.rating}</span>
                            </div>
                        </div>
                        <p className="text-slate-600 text-sm italic">"{review.text}"</p>
                    </div>
                ))
            ) : (
                <p className="text-slate-400 text-sm">No reviews yet.</p>
            )}
        </div>
      </div>

      {/* Bottom Floating Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 px-6 pb-8 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-40">
        <div className="max-w-md mx-auto flex items-center justify-between">
            <div className="flex flex-col">
                <span className="text-xs text-slate-400 mb-0.5">Total Price</span>
                <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-blue-900">${hotel.price}</span>
                    <span className="text-sm text-slate-500">/night</span>
                </div>
            </div>
            <button 
                onClick={() => onBook(hotel)}
                className="bg-blue-900 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-blue-900/20 active:scale-95 transition-transform"
            >
                Book Now
            </button>
        </div>
      </div>
    </div>
  );
};