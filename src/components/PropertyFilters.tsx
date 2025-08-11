import { useState } from 'react';
import type { PropertyFilters, PropertyType, PropertyFeature } from '../types';
import { Search, SlidersHorizontal, X, DollarSign, Home, Users, Bath, Square, MapPin } from 'lucide-react';
import { cn, formatPrice, getPropertyTypeLabel } from '../lib/utils';

interface PropertyFiltersProps {
  filters: PropertyFilters;
  onFiltersChange: (filters: PropertyFilters) => void;
  className?: string;
}

const propertyTypes: PropertyType[] = ['apartment', 'house', 'condo', 'townhouse', 'commercial', 'land'];

const propertyFeatures: PropertyFeature[] = [
  'pool', 'garage', 'garden', 'balcony', 'fireplace', 'airConditioning', 
  'heating', 'parking', 'elevator', 'gym', 'security', 'petFriendly', 
  'furnished', 'newConstruction', 'renovated'
];

export function PropertyFiltersComponent({ 
  filters, 
  onFiltersChange, 
  className = "" 
}: PropertyFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchLocation, setSearchLocation] = useState('');

  const updateFilter = (key: keyof PropertyFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const togglePropertyType = (type: PropertyType) => {
    const currentTypes = filters.propertyType || [];
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter(t => t !== type)
      : [...currentTypes, type];
    updateFilter('propertyType', newTypes);
  };

  const toggleFeature = (feature: PropertyFeature) => {
    const currentFeatures = filters.features || [];
    const newFeatures = currentFeatures.includes(feature)
      ? currentFeatures.filter(f => f !== feature)
      : [...currentFeatures, feature];
    updateFilter('features', newFeatures);
  };

  const clearAllFilters = () => {
    onFiltersChange({});
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.minPrice || filters.maxPrice) count++;
    if (filters.propertyType && filters.propertyType.length > 0) count++;
    if (filters.bedrooms) count++;
    if (filters.bathrooms) count++;
    if (filters.minArea || filters.maxArea) count++;
    if (filters.features && filters.features.length > 0) count++;
    return count;
  };

  return (
    <div className={cn("glass-card-vibrant rounded-2xl shadow-xl border-2 border-white/40", className)}>
      {/* Header */}
      <div className="p-6 border-b border-gradient-to-r from-primary-200 to-accent-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="glass-card-light p-2 rounded-xl">
              <SlidersHorizontal className="w-5 h-5 text-primary-600" />
            </div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">Filters</h2>
            {getActiveFiltersCount() > 0 && (
              <span className="bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg shimmer">
                {getActiveFiltersCount()}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            {getActiveFiltersCount() > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-gray-600 hover:text-accent-600 font-medium transition-colors hover-lift"
              >
                Clear all
              </button>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="lg:hidden glass-card-light p-2 rounded-xl hover-lift"
            >
              {isExpanded ? <X className="w-5 h-5 text-gray-600" /> : <SlidersHorizontal className="w-5 h-5 text-gray-600" />}
            </button>
          </div>
        </div>
      </div>

      {/* Filters Content */}
      <div className={cn(
        "p-6 space-y-6 bg-gradient-to-b from-white/95 to-white/90 backdrop-blur-sm rounded-b-2xl",
        !isExpanded && "hidden lg:block"
      )}>
        {/* Location Search */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-gray-800 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-accent-500" />
            Location
          </label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Enter city, neighborhood, or address"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              className="w-full pl-12 pr-4 py-3 glass-card-light rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent border-0 font-medium placeholder-gray-500"
            />
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-gray-800 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-accent-500" />
            Price Range
          </label>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Min price"
              value={filters.minPrice || ''}
              onChange={(e) => updateFilter('minPrice', e.target.value ? Number(e.target.value) : undefined)}
              className="flex-1 px-4 py-3 glass-card-light rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent border-0 font-medium placeholder-gray-500"
            />
            <span className="self-center text-gray-500 font-bold">to</span>
            <input
              type="number"
              placeholder="Max price"
              value={filters.maxPrice || ''}
              onChange={(e) => updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
              className="flex-1 px-4 py-3 glass-card-light rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent border-0 font-medium placeholder-gray-500"
            />
          </div>
          {(filters.minPrice || filters.maxPrice) && (
            <div className="text-sm text-gray-700 glass-card-light p-3 rounded-xl font-medium">
              💰 {filters.minPrice ? formatPrice(filters.minPrice) : 'Any'} - {filters.maxPrice ? formatPrice(filters.maxPrice) : 'Any'}
            </div>
          )}
        </div>

        {/* Property Type */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-gray-800 flex items-center gap-2">
            <Home className="w-4 h-4 text-accent-500" />
            Property Type
          </label>
          <div className="flex flex-wrap gap-3">
            {propertyTypes.map((type) => (
              <button
                key={type}
                onClick={() => togglePropertyType(type)}
                className={cn(
                  "px-4 py-3 text-sm font-bold rounded-xl border-2 transition-all duration-300 hover-lift",
                  filters.propertyType?.includes(type)
                    ? "bg-gradient-to-r from-primary-500 to-accent-500 border-primary-500 text-white shadow-lg"
                    : "glass-card-light border-primary-200 text-gray-700 hover:border-primary-400 hover:text-primary-700"
                )}
              >
                🏠 {getPropertyTypeLabel(type)}
              </button>
            ))}
          </div>
        </div>

        {/* Bedrooms & Bathrooms */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-800 flex items-center gap-2">
              <Users className="w-4 h-4 text-accent-500" />
              Bedrooms
            </label>
            <select
              value={filters.bedrooms || ''}
              onChange={(e) => updateFilter('bedrooms', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-4 py-3 glass-card-light rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent border-0 font-medium appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDE0IDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNyA3TDEzIDEiIHN0cm9rZT0iIzZCNzI4MCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==')] bg-no-repeat bg-right-3 bg-center"
            >
              <option value="">Any</option>
              <option value="1">1+ Bedroom</option>
              <option value="2">2+ Bedrooms</option>
              <option value="3">3+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
              <option value="5">5+ Bedrooms</option>
            </select>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-800 flex items-center gap-2">
              <Bath className="w-4 h-4 text-accent-500" />
              Bathrooms
            </label>
            <select
              value={filters.bathrooms || ''}
              onChange={(e) => updateFilter('bathrooms', e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-4 py-3 glass-card-light rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent border-0 font-medium appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDE0IDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNyA3TDEzIDEiIHN0cm9rZT0iIzZCNzI4MCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+Cg==')] bg-no-repeat bg-right-3 bg-center"
            >
              <option value="">Any</option>
              <option value="1">1+ Bathroom</option>
              <option value="2">2+ Bathrooms</option>
              <option value="3">3+ Bathrooms</option>
              <option value="4">4+ Bathrooms</option>
            </select>
          </div>
        </div>

        {/* Area Range */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-gray-800 flex items-center gap-2">
            <Square className="w-4 h-4 text-accent-500" />
            Area (sq ft)
          </label>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Min area"
              value={filters.minArea || ''}
              onChange={(e) => updateFilter('minArea', e.target.value ? Number(e.target.value) : undefined)}
              className="flex-1 px-4 py-3 glass-card-light rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent border-0 font-medium placeholder-gray-500"
            />
            <span className="self-center text-gray-500 font-bold">to</span>
            <input
              type="number"
              placeholder="Max area"
              value={filters.maxArea || ''}
              onChange={(e) => updateFilter('maxArea', e.target.value ? Number(e.target.value) : undefined)}
              className="flex-1 px-4 py-3 glass-card-light rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent border-0 font-medium placeholder-gray-500"
            />
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-gray-800 flex items-center gap-2">
            <span className="text-accent-500">✨</span>
            Features & Amenities
          </label>
          <div className="flex flex-wrap gap-2">
            {propertyFeatures.map((feature) => (
              <button
                key={feature}
                onClick={() => toggleFeature(feature)}
                className={cn(
                  "px-3 py-2 text-xs font-bold rounded-full border-2 transition-all duration-300 hover-lift",
                  filters.features?.includes(feature)
                    ? "bg-gradient-to-r from-primary-500 to-accent-500 border-primary-500 text-white shadow-lg"
                    : "glass-card-light border-primary-200 text-gray-700 hover:border-primary-400 hover:text-primary-700"
                )}
              >
                {feature.charAt(0).toUpperCase() + feature.slice(1).replace(/([A-Z])/g, ' $1')}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
