import React from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

export const BookingsView = () => {
  // Mock bookings
  const bookings = [
    {
      id: '123',
      hotelName: 'Grand Plaza Hotel',
      dates: 'Oct 20 - Oct 25',
      status: 'Upcoming',
      image: 'https://picsum.photos/seed/123/200/200'
    },
    {
      id: '456',
      hotelName: 'Seaside Resort',
      dates: 'Sep 10 - Sep 15',
      status: 'Completed',
      image: 'https://picsum.photos/seed/456/200/200'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Trips</h1>
        <div className="flex mt-6 bg-slate-100 p-1 rounded-xl">
            <button className="flex-1 py-2 bg-white rounded-lg shadow-sm text-sm font-semibold text-slate-900">Upcoming</button>
            <button className="flex-1 py-2 text-sm font-medium text-slate-500">Past</button>
            <button className="flex-1 py-2 text-sm font-medium text-slate-500">Cancelled</button>
        </div>
      </div>

      <div className="px-6 flex flex-col gap-4">
        {bookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex gap-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-200">
                    <img src={booking.image} alt={booking.hotelName} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-slate-900">{booking.hotelName}</h3>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${booking.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                            {booking.status}
                        </span>
                    </div>
                    <div className="flex items-center text-slate-500 text-xs mb-2">
                        <Calendar size={12} className="mr-1" />
                        {booking.dates}
                    </div>
                    {booking.status === 'Upcoming' && (
                         <div className="flex gap-2 mt-1">
                            <button className="flex-1 bg-blue-900 text-white text-xs font-medium py-1.5 rounded-lg">Manage</button>
                         </div>
                    )}
                     {booking.status === 'Completed' && (
                         <div className="flex gap-2 mt-1">
                            <button className="flex-1 border border-slate-200 text-slate-600 text-xs font-medium py-1.5 rounded-lg">Write Review</button>
                         </div>
                    )}
                </div>
            </div>
        ))}
        
        {bookings.length === 0 && (
             <div className="flex flex-col items-center justify-center py-20 opacity-50">
                <Briefcase size={48} className="mb-4 text-slate-400" />
                <p>No trips booked yet.</p>
            </div>
        )}
      </div>
    </div>
  );
};