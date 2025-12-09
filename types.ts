export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  amenities: string[];
  imageUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  reviews: Review[];
}

export interface Booking {
  id: string;
  hotelId: string;
  hotelName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  imageUrl: string;
}

export type ViewState = 'HOME' | 'SEARCH' | 'FAVORITES' | 'BOOKINGS' | 'PROFILE' | 'HOTEL_DETAIL';

export interface SearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}