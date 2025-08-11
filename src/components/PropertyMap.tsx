import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import type { Property, PropertyFilters } from '../types';
import { formatPrice, formatArea } from '../lib/utils';
import { MapPin, Bed, Bath, Square } from 'lucide-react';

// Fix for default markers in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface PropertyMapProps {
  properties: Property[];
  filters: PropertyFilters;
  onPropertySelect: (property: Property) => void;
  selectedProperty?: Property;
  center?: [number, number];
  zoom?: number;
  className?: string;
}

// Custom marker icons
const createPropertyIcon = (property: Property, isSelected: boolean = false) => {
  const iconHtml = `
    <div class="relative">
      <div class="${isSelected ? 'bg-red-500' : 'bg-blue-500'} text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold shadow-lg border-2 border-white">
        ${property.price >= 1000000 ? '💰' : '🏠'}
      </div>
      <div class="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent ${isSelected ? 'border-t-red-500' : 'border-t-blue-500'}"></div>
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-property-marker',
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40],
  });
};

// Component to handle map events
function MapController({ onBoundsChange }: { onBoundsChange: (bounds: L.LatLngBounds) => void }) {
  const map = useMap();

  useMapEvents({
    moveend: () => {
      onBoundsChange(map.getBounds());
    },
    zoomend: () => {
      onBoundsChange(map.getBounds());
    },
  });

  return null;
}

// Component to update map center when filters change
function MapUpdater({ center, zoom }: { center?: [number, number]; zoom?: number }) {
  const map = useMap();

  useEffect(() => {
    if (center) {
      map.setView(center, zoom || map.getZoom());
    }
  }, [center, zoom, map]);

  return null;
}

export function PropertyMap({ 
  properties, 
  filters, 
  onPropertySelect, 
  selectedProperty,
  center,
  zoom,
  className = ""
}: PropertyMapProps) {
  const [mapBounds, setMapBounds] = useState<L.LatLngBounds | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  // Default center (Center of USA - Kansas)
  const defaultCenter: [number, number] = [39.8283, -98.5795];
  const defaultZoom = 4; // Show entire USA

  // Use passed center/zoom or defaults
  const mapCenter = center || defaultCenter;
  const mapZoom = zoom || defaultZoom;

  // US bounds to restrict map view
  const usBounds: L.LatLngBoundsExpression = [
    [20.0, -130.0], // Southwest corner (includes Hawaii)
    [50.0, -60.0]   // Northeast corner
  ];

  // Filter properties based on current filters and map bounds
  const filteredProperties = properties.filter(property => {
    // Price filter
    if (filters.minPrice && property.price < filters.minPrice) return false;
    if (filters.maxPrice && property.price > filters.maxPrice) return false;

    // Property type filter
    if (filters.propertyType && filters.propertyType.length > 0) {
      if (!filters.propertyType.includes(property.type)) return false;
    }

    // Bedrooms filter
    if (filters.bedrooms && property.bedrooms < filters.bedrooms) return false;

    // Bathrooms filter
    if (filters.bathrooms && property.bathrooms < filters.bathrooms) return false;

    // Area filter
    if (filters.minArea && property.area < filters.minArea) return false;
    if (filters.maxArea && property.area > filters.maxArea) return false;

    // Features filter
    if (filters.features && filters.features.length > 0) {
      const hasAllFeatures = filters.features.every(feature => 
        property.features.includes(feature)
      );
      if (!hasAllFeatures) return false;
    }

    // Map bounds filter (only show properties visible on current map)
    if (mapBounds) {
      const propertyLatLng = L.latLng(property.coordinates.lat, property.coordinates.lng);
      if (!mapBounds.contains(propertyLatLng)) return false;
    }

    return true;
  });

  const handleBoundsChange = (bounds: L.LatLngBounds) => {
    setMapBounds(bounds);
  };

  return (
    <div className={`relative h-full w-full ${className}`}>
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
        className="z-0"
        maxBounds={usBounds}
        maxBoundsViscosity={1.0}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={18}
          minZoom={3}
        />
        
        <MapController onBoundsChange={handleBoundsChange} />
        <MapUpdater center={center} zoom={zoom} />

        {filteredProperties.map((property) => (
          <Marker
            key={property.id}
            position={[property.coordinates.lat, property.coordinates.lng]}
            icon={createPropertyIcon(property, selectedProperty?.id === property.id)}
            eventHandlers={{
              click: () => onPropertySelect(property),
            }}
          >
            <Popup>
              <div className="p-2 min-w-[250px]">
                <div className="mb-2">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                </div>
                <h3 className="font-bold text-lg mb-1">{property.title}</h3>
                <p className="text-2xl font-bold text-blue-600 mb-2">
                  {formatPrice(property.price)}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span>{property.bedrooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    <span>{property.bathrooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Square className="w-4 h-4" />
                    <span>{formatArea(property.area)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{property.address}</span>
                </div>
                <button
                  onClick={() => onPropertySelect(property)}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map Statistics Overlay */}
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-lg z-10">
        <div className="text-sm text-gray-600">
          Showing <span className="font-bold text-blue-600">{filteredProperties.length}</span> of{' '}
          <span className="font-bold">{properties.length}</span> properties
        </div>
      </div>
    </div>
  );
}
