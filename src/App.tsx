import { useState, useEffect } from 'react';
import type { Property, PropertyFilters } from './types';
import { generateMockProperties } from './lib/utils';
import { Header } from './components/Header';
import { PropertyMap } from './components/PropertyMap';
import { PropertyFiltersComponent } from './components/PropertyFilters';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { Grid, List, Map, SlidersHorizontal } from 'lucide-react';

type ViewMode = 'map' | 'list' | 'grid';

function App() {
  // State management
  const [properties] = useState<Property[]>(() => generateMockProperties(100));
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [isFiltersPanelOpen, setIsFiltersPanelOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState<[number, number]>([39.8283, -98.5795]); // Kansas (center of US)
  const [mapZoom, setMapZoom] = useState(4);

  // Filter properties based on current filters and search query
  const filteredProperties = properties.filter(property => {
    // Search query filter (city/state/address/title)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        property.address.toLowerCase().includes(query) ||
        property.title.toLowerCase().includes(query) ||
        property.description.toLowerCase().includes(query);
      if (!matchesSearch) return false;
    }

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

    return true;
  });

  // Handlers
  const handlePropertySelect = (property: Property) => {
    setSelectedProperty(property);
    setIsDetailModalOpen(true);
  };

  const handleFavoriteToggle = (propertyId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(propertyId)) {
        newFavorites.delete(propertyId);
      } else {
        newFavorites.add(propertyId);
      }
      return newFavorites;
    });
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      // Reset to show all properties and center on US
      setMapCenter([39.8283, -98.5795]);
      setMapZoom(4);
      return;
    }
    
    // Find properties that match the search query
    const matchingProperties = properties.filter(property => {
      const searchTerm = query.toLowerCase();
      return property.address.toLowerCase().includes(searchTerm) ||
             property.title.toLowerCase().includes(searchTerm) ||
             property.description.toLowerCase().includes(searchTerm);
    });
    
    // If we found matching properties, center map on first match
    if (matchingProperties.length > 0) {
      const firstMatch = matchingProperties[0];
      setMapCenter([firstMatch.coordinates.lat, firstMatch.coordinates.lng]);
      setMapZoom(12); // Zoom in to city level
    }
    
    console.log('Searching for:', query, 'Found:', matchingProperties.length, 'properties');
  };

  // Responsive design: Close filters panel on larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsFiltersPanelOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header 
        onSearch={handleSearch}
        favoriteCount={favorites.size}
      />

      <div className="flex h-[calc(100vh-80px)]">
        {/* Filters Sidebar - Desktop */}
        <div className="hidden lg:block w-80 glass-card-vibrant border-r-2 border-white/40 overflow-y-auto backdrop-blur-xl shadow-2xl relative">
          <div className="absolute inset-0 shimmer opacity-30"></div>
          <div className="relative z-10">
            <PropertyFiltersComponent
              filters={filters}
              onFiltersChange={setFilters}
            />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          {/* View Controls */}
          <div className="glass-card-vibrant border-b border-white/20 px-6 py-5 backdrop-blur-xl relative overflow-hidden">
            {/* Background sparkle effect */}
            <div className="absolute inset-0 shimmer opacity-50"></div>
            
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full animate-pulse shadow-lg"></div>
                  <span className="text-lg font-bold text-gray-800 drop-shadow-sm">
                    {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
                  </span>
                </div>
                {searchQuery && (
                  <span className="text-sm text-gray-700 bg-gradient-to-r from-white/80 to-white/60 px-4 py-2 rounded-full border border-white/40 shadow-lg backdrop-blur-sm font-medium">
                    "{searchQuery}"
                  </span>
                )}
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Mobile Filters Button */}
                <button
                  onClick={() => setIsFiltersPanelOpen(true)}
                  className="lg:hidden btn-gradient text-white px-6 py-3 rounded-2xl flex items-center space-x-3 hover-lift shadow-2xl shimmer font-semibold"
                >
                  <SlidersHorizontal className="w-5 h-5" />
                  <span>Filters</span>
                </button>

                {/* View Mode Toggle */}
                <div className="flex rounded-2xl glass-card-vibrant overflow-hidden shadow-2xl border-2 border-white/40">
                  <button
                    onClick={() => setViewMode('map')}
                    className={`px-6 py-3 text-sm font-bold transition-all duration-300 flex items-center space-x-3 ${
                      viewMode === 'map'
                        ? 'bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white shadow-xl hover-glow'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover-lift'
                    }`}
                  >
                    <Map className="w-5 h-5" />
                    <span className="hidden sm:inline">Map</span>
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-6 py-3 text-sm font-bold transition-all duration-300 flex items-center space-x-3 ${
                      viewMode === 'grid'
                        ? 'bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white shadow-xl hover-glow'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover-lift'
                    }`}
                  >
                    <Grid className="w-5 h-5" />
                    <span className="hidden sm:inline">Grid</span>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-6 py-3 text-sm font-bold transition-all duration-300 flex items-center space-x-3 ${
                      viewMode === 'list'
                        ? 'bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 text-white shadow-xl hover-glow'
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 hover-lift'
                    }`}
                  >
                    <List className="w-5 h-5" />
                    <span className="hidden sm:inline">List</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 relative">
            {viewMode === 'map' ? (
              <PropertyMap
                properties={filteredProperties}
                filters={filters}
                onPropertySelect={handlePropertySelect}
                selectedProperty={selectedProperty || undefined}
                center={mapCenter}
                zoom={mapZoom}
                className="h-full"
              />
            ) : (
              <div className="h-full overflow-y-auto p-4">
                <div className={`grid gap-4 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                    : 'grid-cols-1 max-w-4xl mx-auto'
                }`}>
                  {filteredProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      onSelect={handlePropertySelect}
                      onFavorite={handleFavoriteToggle}
                      isFavorite={favorites.has(property.id)}
                      className={viewMode === 'list' ? 'flex-row' : ''}
                    />
                  ))}
                </div>

                {filteredProperties.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                    <div className="text-lg font-medium mb-2">No properties found</div>
                    <div className="text-sm">Try adjusting your filters to see more results</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Panel */}
      {isFiltersPanelOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div 
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setIsFiltersPanelOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-80 bg-white overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Filters</h2>
                <button
                  onClick={() => setIsFiltersPanelOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
            <PropertyFiltersComponent
              filters={filters}
              onFiltersChange={setFilters}
            />
          </div>
        </div>
      )}

      {/* Property Detail Modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedProperty(null);
          }}
          onFavorite={handleFavoriteToggle}
          isFavorite={favorites.has(selectedProperty.id)}
        />
      )}
    </div>
  );
}

export default App;
