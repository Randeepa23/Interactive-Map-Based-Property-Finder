import type { Property } from '../types';
import { formatPrice, formatArea, getFeatureIcon, cn } from '../lib/utils';
import { MapPin, Bed, Bath, Square, Heart, Camera, Calendar, Star } from 'lucide-react';
import { useState } from 'react';

interface PropertyCardProps {
  property: Property;
  onSelect: (property: Property) => void;
  onFavorite?: (propertyId: string) => void;
  isFavorite?: boolean;
  className?: string;
}

export function PropertyCard({ 
  property, 
  onSelect, 
  onFavorite, 
  isFavorite = false,
  className = "" 
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFavorite?.(property.id);
  };

  const daysAgo = Math.floor((Date.now() - new Date(property.dateAdded).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div 
      className={cn(
        "glass-card-vibrant rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-white/40 hover-lift hover-glow relative overflow-hidden group",
        property.isFeatured && "ring-2 ring-accent-500 ring-opacity-50",
        className
      )}
      onClick={() => onSelect(property)}
    >
      {/* Image Section */}
      <div className="relative">
        <div className="aspect-video overflow-hidden rounded-t-2xl">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        {/* Image Navigation */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 glass-card-dark text-white rounded-full w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover-lift"
            >
              ‹
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 glass-card-dark text-white rounded-full w-10 h-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover-lift"
            >
              ›
            </button>
            {/* Image Dots */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {property.images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(index);
                  }}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all hover-lift",
                    index === currentImageIndex ? "bg-white shadow-lg" : "bg-white/50 hover:bg-white/70"
                  )}
                />
              ))}
            </div>
          </>
        )}

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {property.isFeatured && (
            <span className="bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs px-3 py-2 rounded-full font-bold flex items-center gap-1 shadow-lg shimmer">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </span>
          )}
          {daysAgo <= 7 && (
            <span className="bg-gradient-to-r from-green-500 to-green-600 text-white text-xs px-3 py-2 rounded-full font-bold shadow-lg">
              🆕 New
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={cn(
            "absolute top-4 right-4 rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 hover-lift",
            isFavorite 
              ? "bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-lg" 
              : "glass-card-light text-gray-600 hover:text-accent-500"
          )}
        >
          <Heart 
            className={cn(
              "w-5 h-5 transition-colors",
              isFavorite && "fill-current"
            )} 
          />
        </button>

        {/* Image Count */}
        {property.images.length > 1 && (
          <div className="absolute bottom-4 right-4 glass-card-dark text-white text-xs px-3 py-2 rounded-full flex items-center gap-1 shadow-lg">
            <Camera className="w-3 h-3" />
            {property.images.length}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 bg-gradient-to-b from-white/95 to-white/90 backdrop-blur-sm">
        {/* Price and Title */}
        <div className="mb-4">
          <div className="flex items-start justify-between">
            <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-2 leading-tight">
              {property.title}
            </h3>
            <div className="ml-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                {formatPrice(property.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-4 text-sm text-gray-700 mb-4">
          <div className="flex items-center gap-1 glass-card-light px-3 py-2 rounded-full hover-lift">
            <Bed className="w-4 h-4 text-primary-600" />
            <span className="font-semibold">{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-1 glass-card-light px-3 py-2 rounded-full hover-lift">
            <Bath className="w-4 h-4 text-primary-600" />
            <span className="font-semibold">{property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-1 glass-card-light px-3 py-2 rounded-full hover-lift">
            <Square className="w-4 h-4 text-primary-600" />
            <span className="font-semibold">{formatArea(property.area)}</span>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4 glass-card-light p-3 rounded-xl">
          <MapPin className="w-4 h-4 flex-shrink-0 text-accent-500" />
          <span className="line-clamp-1 font-medium">{property.address}</span>
        </div>

        {/* Features */}
        {property.features.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-800 mb-2">Features</h4>
            <div className="flex flex-wrap gap-2">
              {property.features.slice(0, 4).map((feature) => (
                <button
                  key={feature}
                  className="inline-flex items-center gap-2 text-xs bg-gradient-to-r from-primary-50 to-accent-50 text-primary-700 px-3 py-2 rounded-full border border-primary-200 hover:from-primary-100 hover:to-accent-100 transition-all hover-lift cursor-pointer"
                  title={feature.charAt(0).toUpperCase() + feature.slice(1).replace(/([A-Z])/g, ' $1')}
                >
                  <span>{getFeatureIcon(feature)}</span>
                  <span className="font-medium">
                    {feature.charAt(0).toUpperCase() + feature.slice(1).replace(/([A-Z])/g, ' $1')}
                  </span>
                </button>
              ))}
              {property.features.length > 4 && (
                <button className="text-xs bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 px-3 py-2 rounded-full font-medium hover:from-gray-200 hover:to-gray-300 transition-all hover-lift cursor-pointer">
                  +{property.features.length - 4} more
                </button>
              )}
            </div>
          </div>
        )}

        {/* Neighborhood Info */}
        <div className="flex items-center justify-between text-xs text-gray-600 mb-4 glass-card-light p-3 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="text-primary-600">🏫</span>
              <span className="font-medium">School: {property.neighborhood.schoolRating}/10</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <span className="text-accent-600">🚶</span>
              <span className="font-medium">Walk Score: {property.neighborhood.walkScore}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-gradient-to-r from-primary-100 to-accent-100 px-2 py-1 rounded-full">
            <Calendar className="w-3 h-3 text-primary-600" />
            <span className="font-medium">{daysAgo === 0 ? 'Today' : `${daysAgo}d ago`}</span>
          </div>
        </div>

        {/* Agent Info */}
        {property.agent && (
          <div className="pt-4 border-t border-gradient-to-r from-primary-200 to-accent-200">
            <button className="flex items-center gap-3 w-full group hover-lift">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">
                  {property.agent.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{property.agent.name}</p>
                <p className="text-xs text-gray-600 font-medium">{property.agent.phone}</p>
              </div>
              <div className="ml-auto text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
                →
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
