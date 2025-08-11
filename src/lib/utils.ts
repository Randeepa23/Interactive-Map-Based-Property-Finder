import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Property, PropertyType, PropertyFeature } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatArea(area: number, units: 'metric' | 'imperial' = 'imperial'): string {
  if (units === 'metric') {
    const sqm = Math.round(area * 0.092903);
    return `${sqm.toLocaleString()} m²`;
  }
  return `${area.toLocaleString()} sq ft`;
}

export function getPropertyTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    apartment: 'Apartment',
    house: 'House',
    condo: 'Condo',
    townhouse: 'Townhouse',
    commercial: 'Commercial',
    land: 'Land',
  };
  return labels[type] || type;
}

export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: number;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function getFeatureIcon(feature: string): string {
  const icons: Record<string, string> = {
    pool: '🏊',
    garage: '🚗',
    garden: '🌳',
    balcony: '🏠',
    fireplace: '🔥',
    airConditioning: '❄️',
    heating: '🔥',
    parking: '🅿️',
    elevator: '🛗',
    gym: '💪',
    security: '🛡️',
    petFriendly: '🐕',
    furnished: '🪑',
    newConstruction: '🏗️',
    renovated: '🔧',
  };
  return icons[feature] || '📋';
}

export function generateMockProperties(count: number = 50): Property[] {
  const properties: Property[] = [];
  const types: PropertyType[] = ['apartment', 'house', 'condo', 'townhouse'];
  const features: PropertyFeature[] = ['pool', 'garage', 'garden', 'balcony', 'fireplace', 'airConditioning', 'parking', 'gym', 'security', 'petFriendly', 'furnished'];
  
  // Premium property titles by type
  const propertyTitles = {
    apartment: [
      'Luxury Penthouse with City Views',
      'Modern Loft in Historic Building',
      'Sleek Studio in Prime Location',
      'Executive Apartment with Amenities',
      'Contemporary High-Rise Living',
      'Designer Apartment with Terrace'
    ],
    house: [
      'Stunning Colonial Estate',
      'Modern Farmhouse with Character',
      'Elegant Victorian Mansion',
      'Contemporary Dream Home',
      'Charming Craftsman Bungalow',
      'Luxury Single-Family Residence'
    ],
    condo: [
      'Waterfront Condo with Marina Views',
      'Ultra-Modern Condominium',
      'Resort-Style Condo Living',
      'Downtown Luxury Condo',
      'Beachfront Paradise Condo',
      'Metropolitan Condo with Skyline Views'
    ],
    townhouse: [
      'Elegant Townhome Community',
      'Modern Townhouse with Garage',
      'Historic Townhome Restoration',
      'Family-Friendly Townhouse',
      'Luxury End-Unit Townhome',
      'Contemporary Townhouse Living'
    ]
  };

  // Attractive descriptions by city
  const cityDescriptions = {
    'New York': 'Experience the heartbeat of America in this vibrant metropolis. Steps from world-class dining, Broadway shows, and Central Park.',
    'Los Angeles': 'Live the California dream with year-round sunshine, beaches, and Hollywood glamour at your doorstep.',
    'San Francisco': 'Enjoy iconic views, tech innovation, and cultural diversity in this stunning Bay Area location.',
    'Miami': 'Tropical paradise living with pristine beaches, vibrant nightlife, and Art Deco architecture.',
    'Chicago': 'Architectural marvels and lakefront beauty define this sophisticated Midwest gem.',
    'Austin': 'Keep it weird in this creative hub with live music, food trucks, and tech opportunities.',
    'Seattle': 'Pacific Northwest charm with coffee culture, mountain views, and tech innovation.',
    'Denver': 'Mile-high living with outdoor adventures and craft brewery culture.',
    'Boston': 'Historic charm meets modern innovation in this prestigious New England city.',
    'default': 'Prime location offering the perfect blend of urban convenience and residential tranquility.'
  };
  
  // Major US cities with their coordinates
  const usCities = [
    { name: 'New York', state: 'NY', lat: 40.7128, lng: -74.0060 },
    { name: 'Los Angeles', state: 'CA', lat: 34.0522, lng: -118.2437 },
    { name: 'Chicago', state: 'IL', lat: 41.8781, lng: -87.6298 },
    { name: 'Houston', state: 'TX', lat: 29.7604, lng: -95.3698 },
    { name: 'Phoenix', state: 'AZ', lat: 33.4484, lng: -112.0740 },
    { name: 'Philadelphia', state: 'PA', lat: 39.9526, lng: -75.1652 },
    { name: 'San Antonio', state: 'TX', lat: 29.4241, lng: -98.4936 },
    { name: 'San Diego', state: 'CA', lat: 32.7157, lng: -117.1611 },
    { name: 'Dallas', state: 'TX', lat: 32.7767, lng: -96.7970 },
    { name: 'San Jose', state: 'CA', lat: 37.3382, lng: -121.8863 },
    { name: 'Austin', state: 'TX', lat: 30.2672, lng: -97.7431 },
    { name: 'Jacksonville', state: 'FL', lat: 30.3322, lng: -81.6557 },
    { name: 'Fort Worth', state: 'TX', lat: 32.7555, lng: -97.3308 },
    { name: 'Columbus', state: 'OH', lat: 39.9612, lng: -82.9988 },
    { name: 'Charlotte', state: 'NC', lat: 35.2271, lng: -80.8431 },
    { name: 'San Francisco', state: 'CA', lat: 37.7749, lng: -122.4194 },
    { name: 'Indianapolis', state: 'IN', lat: 39.7684, lng: -86.1581 },
    { name: 'Seattle', state: 'WA', lat: 47.6062, lng: -122.3321 },
    { name: 'Denver', state: 'CO', lat: 39.7392, lng: -104.9903 },
    { name: 'Boston', state: 'MA', lat: 42.3601, lng: -71.0589 },
    { name: 'El Paso', state: 'TX', lat: 31.7619, lng: -106.4850 },
    { name: 'Nashville', state: 'TN', lat: 36.1627, lng: -86.7816 },
    { name: 'Detroit', state: 'MI', lat: 42.3314, lng: -83.0458 },
    { name: 'Oklahoma City', state: 'OK', lat: 35.4676, lng: -97.5164 },
    { name: 'Portland', state: 'OR', lat: 45.5152, lng: -122.6784 },
    { name: 'Las Vegas', state: 'NV', lat: 36.1699, lng: -115.1398 },
    { name: 'Memphis', state: 'TN', lat: 35.1495, lng: -90.0490 },
    { name: 'Louisville', state: 'KY', lat: 38.2527, lng: -85.7585 },
    { name: 'Baltimore', state: 'MD', lat: 39.2904, lng: -76.6122 },
    { name: 'Milwaukee', state: 'WI', lat: 43.0389, lng: -87.9065 },
    { name: 'Albuquerque', state: 'NM', lat: 35.0844, lng: -106.6504 },
    { name: 'Tucson', state: 'AZ', lat: 32.2226, lng: -110.9747 },
    { name: 'Fresno', state: 'CA', lat: 36.7378, lng: -119.7871 },
    { name: 'Sacramento', state: 'CA', lat: 38.5816, lng: -121.4944 },
    { name: 'Mesa', state: 'AZ', lat: 33.4152, lng: -111.8315 },
    { name: 'Kansas City', state: 'MO', lat: 39.0997, lng: -94.5786 },
    { name: 'Atlanta', state: 'GA', lat: 33.7490, lng: -84.3880 },
    { name: 'Long Beach', state: 'CA', lat: 33.7701, lng: -118.1937 },
    { name: 'Colorado Springs', state: 'CO', lat: 38.8339, lng: -104.8214 },
    { name: 'Raleigh', state: 'NC', lat: 35.7796, lng: -78.6382 },
    { name: 'Miami', state: 'FL', lat: 25.7617, lng: -80.1918 },
    { name: 'Virginia Beach', state: 'VA', lat: 36.8529, lng: -75.9780 },
    { name: 'Omaha', state: 'NE', lat: 41.2565, lng: -95.9345 },
    { name: 'Oakland', state: 'CA', lat: 37.8044, lng: -122.2711 },
    { name: 'Minneapolis', state: 'MN', lat: 44.9778, lng: -93.2650 },
    { name: 'Tulsa', state: 'OK', lat: 36.1540, lng: -95.9928 },
    { name: 'Arlington', state: 'TX', lat: 32.7357, lng: -97.1081 },
    { name: 'New Orleans', state: 'LA', lat: 29.9511, lng: -90.0715 },
    { name: 'Wichita', state: 'KS', lat: 37.6872, lng: -97.3301 },
    { name: 'Cleveland', state: 'OH', lat: 41.4993, lng: -81.6944 }
  ];

  const neighborhoods = [
    'Downtown', 'Midtown', 'Uptown', 'Riverside', 'Hillside', 'Oakwood', 
    'Maple Heights', 'Sunset District', 'Garden District', 'Historic District',
    'Waterfront', 'University Area', 'Arts District', 'Financial District'
  ];

  // Premium amenities for different property types
  const premiumAmenities = [
    'Rooftop Terrace', 'Wine Cellar', 'Home Theater', 'Smart Home System',
    'Marble Countertops', 'Hardwood Floors', 'Stainless Steel Appliances',
    'Walk-in Closets', 'Spa Bathroom', 'Chef\'s Kitchen', 'Private Balcony',
    'Concierge Service', '24/7 Security', 'Valet Parking'
  ];

  // High-quality property images by type
  const propertyImages = {
    apartment: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&h=600&fit=crop&q=80'
    ],
    house: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop&q=80'
    ],
    condo: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop&q=80'
    ],
    townhouse: [
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&h=600&fit=crop&q=80'
    ]
  };

  for (let i = 0; i < count; i++) {
    const city = usCities[Math.floor(Math.random() * usCities.length)];
    const propertyType = types[Math.floor(Math.random() * types.length)];
    
    // Add some random offset around the city center (within ~10 miles)
    const latOffset = (Math.random() - 0.5) * 0.2; // ~11 miles
    const lngOffset = (Math.random() - 0.5) * 0.2;
    const lat = city.lat + latOffset;
    const lng = city.lng + lngOffset;
    
    const neighborhood = neighborhoods[Math.floor(Math.random() * neighborhoods.length)];
    const streetNumber = Math.floor(Math.random() * 9999) + 1;
    const streetNames = ['Main St', 'Oak Ave', 'Park Blvd', 'First St', 'Second Ave', 'Elm St', 'Maple Dr', 'Cedar Ln', 'Pine St', 'Washington Ave'];
    const streetName = streetNames[Math.floor(Math.random() * streetNames.length)];

    // Generate realistic pricing based on city and type
    const basePrices = {
      'New York': { min: 800000, max: 3500000 },
      'San Francisco': { min: 700000, max: 2800000 },
      'Los Angeles': { min: 600000, max: 2200000 },
      'Miami': { min: 400000, max: 1800000 },
      'Boston': { min: 500000, max: 2000000 },
      'Seattle': { min: 450000, max: 1600000 },
      'Chicago': { min: 300000, max: 1200000 },
      'Austin': { min: 350000, max: 1000000 },
      'Denver': { min: 400000, max: 900000 },
      'default': { min: 250000, max: 800000 }
    };

    const cityPricing = basePrices[city.name as keyof typeof basePrices] || basePrices.default;
    const price = Math.floor(Math.random() * (cityPricing.max - cityPricing.min)) + cityPricing.min;

    // Generate bedrooms and bathrooms based on property type
    const bedroomOptions = propertyType === 'apartment' ? [1, 2, 3] : [2, 3, 4, 5];
    const bedrooms = bedroomOptions[Math.floor(Math.random() * bedroomOptions.length)];
    const bathrooms = Math.min(bedrooms, Math.floor(Math.random() * 3) + 1);

    // Generate area based on type and bedrooms
    const areaMultiplier: Record<string, number> = { apartment: 600, house: 1200, condo: 800, townhouse: 1000 };
    const baseArea = areaMultiplier[propertyType] || 800;
    const area = baseArea + (bedrooms * 200) + Math.floor(Math.random() * 500);

    // Select appropriate images for property type
    const typeImages = propertyImages[propertyType as keyof typeof propertyImages] || propertyImages.apartment;
    const selectedImages = typeImages.slice(0, Math.floor(Math.random() * 2) + 2);

    // Generate premium features
    const selectedFeatures = features.slice(0, Math.floor(Math.random() * 4) + 3);
    const selectedAmenities = premiumAmenities.slice(0, Math.floor(Math.random() * 6) + 4);

    // Get city-specific description
    const cityDesc = cityDescriptions[city.name as keyof typeof cityDescriptions] || cityDescriptions.default;

    const property: Property = {
      id: `prop-${i + 1}`,
      title: propertyTitles[propertyType as keyof typeof propertyTitles]?.[Math.floor(Math.random() * propertyTitles[propertyType as keyof typeof propertyTitles].length)] || `Beautiful ${propertyType} in ${neighborhood}`,
      description: `${cityDesc} This exceptional ${propertyType} features premium finishes, modern amenities, and an unbeatable location in ${neighborhood}. Perfect for discerning buyers seeking luxury and convenience.`,
      price,
      type: propertyType,
      bedrooms,
      bathrooms,
      area,
      address: `${streetNumber} ${streetName}, ${neighborhood}, ${city.name}, ${city.state}`,
      coordinates: { lat, lng },
      images: selectedImages,
      amenities: selectedAmenities,
      agent: {
        name: ['John Smith', 'Sarah Johnson', 'Mike Brown', 'Lisa Davis', 'Robert Wilson', 'Emma Garcia', 'David Miller', 'Jessica Rodriguez'][Math.floor(Math.random() * 8)],
        phone: `+1 (${Math.floor(Math.random() * 800) + 200}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
        email: 'agent@americanrealty.com',
        avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=100&h=100&fit=crop&q=80`
      },
      features: selectedFeatures as PropertyFeature[],
      dateAdded: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString(),
      isFeatured: Math.random() > 0.75, // 25% chance of being featured
      neighborhood: {
        schoolRating: Math.floor(Math.random() * 4) + 7, // 7-10 rating
        crimeRate: (['low', 'medium', 'high'][Math.floor(Math.random() * 3)]) as 'low' | 'medium' | 'high',
        walkScore: Math.floor(Math.random() * 50) + 50, // 50-100 score
        publicTransit: Math.random() > 0.2,
      },
    };
    
    properties.push(property);
  }
  
  return properties;
}
