export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number; // in square feet
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  images: string[];
  amenities: string[];
  virtualTour?: string;
  agent?: {
    name: string;
    phone: string;
    email: string;
    avatar?: string;
  };
  features: PropertyFeature[];
  dateAdded: string;
  isFeatured: boolean;
  neighborhood: {
    schoolRating: number;
    crimeRate: 'low' | 'medium' | 'high';
    walkScore: number;
    publicTransit: boolean;
  };
}

export type PropertyType = 'apartment' | 'house' | 'condo' | 'townhouse' | 'commercial' | 'land';

export type PropertyFeature = 
  | 'pool'
  | 'garage'
  | 'garden'
  | 'balcony'
  | 'fireplace'
  | 'airConditioning'
  | 'heating'
  | 'parking'
  | 'elevator'
  | 'gym'
  | 'security'
  | 'petFriendly'
  | 'furnished'
  | 'newConstruction'
  | 'renovated';

export interface PropertyFilters {
  minPrice?: number;
  maxPrice?: number;
  propertyType?: PropertyType[];
  bedrooms?: number;
  bathrooms?: number;
  minArea?: number;
  maxArea?: number;
  features?: PropertyFeature[];
  location?: {
    center: {
      lat: number;
      lng: number;
    };
    radius: number; // in km
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  favorites: string[]; // property IDs
  searchAlerts: SearchAlert[];
  preferences: UserPreferences;
}

export interface SearchAlert {
  id: string;
  name: string;
  filters: PropertyFilters;
  frequency: 'immediate' | 'daily' | 'weekly';
  isActive: boolean;
  createdAt: string;
}

export interface UserPreferences {
  mapStyle: 'standard' | 'satellite' | 'terrain';
  notifications: {
    email: boolean;
    push: boolean;
  };
  currency: 'USD' | 'EUR' | 'GBP';
  units: 'metric' | 'imperial';
}
