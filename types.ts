
export interface Coordinates {
  lat: number;
  lng: number;
}

export interface User {
  name: string;
  email: string;
  avatar?: string;
  isVerified: boolean;
}

export interface Restaurant {
  name: string;
  cuisine: string;
  type: 'Veg' | 'Non-Veg' | 'Local';
  priceCategory: 'Budget' | 'Mid-range' | 'Premium';
  distance: string;
  coords: Coordinates;
  rating: number;
  verified: boolean;
}

export interface Hotel {
  name: string;
  priceRange: string;
  category: 'Budget' | 'Mid-range' | 'Premium';
  distanceToCenter: string;
  safetyTag: string;
  coords: Coordinates;
}

export interface Transport {
  id: string;
  type: 'Taxi' | 'Auto' | 'E-Rickshaw';
  driver: string;
  distance: string;
  phone: string;
  coords: Coordinates;
}

export interface Essential {
  type: 'Police' | 'Hospital' | 'Pharmacy' | 'Help Desk';
  name: string;
  coords: Coordinates;
  status: 'Open' | '24/7';
}

export interface Market {
  name: string;
  specialty: string;
  coords: Coordinates;
  verified: boolean;
}

export interface ItineraryItem {
  placeName: string;
  bestTime: string;
  duration: string;
  safetyRating: string;
  activity: string;
  coords: Coordinates;
  safetyScore: 'Low' | 'Medium' | 'High';
}

export interface DayPlan {
  day: number;
  roadmapSummary: string;
  locations: ItineraryItem[];
  suggestedRestaurants: Restaurant[];
  crowdStatus: 'Low' | 'Medium' | 'High';
}

export interface TripPlan {
  city: string;
  cityCoords: Coordinates;
  totalDays: number;
  routeSummary: string;
  suggestedHotels: Hotel[];
  itinerary: DayPlan[];
}

export interface Friend {
  id: string;
  name: string;
  phone: string;
  status: 'Safe' | 'Delayed' | 'Signal Lost';
  lastSeen: string;
  coords: Coordinates;
}

export enum AppState {
  AUTH = 'auth',
  PLANNER = 'planner',
  MAP = 'map',
  SOS = 'sos',
  FRIENDS = 'friends',
  ROADMAP = 'roadmap'
}
