import { useState } from 'react';
import type { Property } from '../types';
import { formatPrice, formatArea, getFeatureIcon, cn } from '../lib/utils';
import { 
  X, MapPin, Bed, Bath, Square, Heart, Phone, Mail, 
  Calendar, Star, Camera, ChevronLeft, ChevronRight,
  Users, Home, Shield, Train, GraduationCap
} from 'lucide-react';

interface PropertyDetailModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
  onFavorite?: (propertyId: string) => void;
  isFavorite?: boolean;
}

export function PropertyDetailModal({ 
  property, 
  isOpen, 
  onClose, 
  onFavorite, 
  isFavorite = false 
}: PropertyDetailModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'details' | 'neighborhood' | 'contact'>('overview');

  if (!isOpen) return null;

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleFavoriteClick = () => {
    onFavorite?.(property.id);
  };

  const daysAgo = Math.floor((Date.now() - new Date(property.dateAdded).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-gray-900">{property.title}</h2>
              {property.isFeatured && (
                <span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  Featured
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleFavoriteClick}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Heart 
                  className={cn(
                    "w-5 h-5 transition-colors",
                    isFavorite ? "text-red-500 fill-current" : "text-gray-600"
                  )} 
                />
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
            {/* Image Gallery */}
            <div className="relative">
              <div className="aspect-video overflow-hidden">
                <img
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Image Navigation */}
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70 transition-opacity"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white text-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Camera className="w-4 h-4" />
                    {currentImageIndex + 1} / {property.images.length}
                  </div>

                  {/* Thumbnail Strip */}
                  <div className="absolute bottom-4 left-4 flex gap-2 max-w-xs overflow-x-auto">
                    {property.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={cn(
                          "flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-colors",
                          index === currentImageIndex ? "border-white" : "border-transparent opacity-70 hover:opacity-100"
                        )}
                      >
                        <img
                          src={image}
                          alt={`${property.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Price and Basic Info */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {formatPrice(property.price)}
                    </div>
                    <div className="flex items-center gap-4 text-gray-600">
                      <div className="flex items-center gap-1">
                        <Bed className="w-5 h-5" />
                        <span>{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="w-5 h-5" />
                        <span>{property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Square className="w-5 h-5" />
                        <span>{formatArea(property.area)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Home className="w-5 h-5" />
                        <span className="capitalize">{property.type}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>Listed {daysAgo === 0 ? 'today' : `${daysAgo} days ago`}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-gray-600 mb-4">
                  <MapPin className="w-5 h-5" />
                  <span>{property.address}</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'details', label: 'Property Details' },
                    { id: 'neighborhood', label: 'Neighborhood' },
                    { id: 'contact', label: 'Contact Agent' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={cn(
                        "py-2 px-1 border-b-2 font-medium text-sm transition-colors",
                        activeTab === tab.id
                          ? "border-blue-500 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Description</h3>
                    <p className="text-gray-700 leading-relaxed">{property.description}</p>
                  </div>

                  {property.features.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Features & Amenities</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {property.features.map((feature) => (
                          <div 
                            key={feature}
                            className="flex items-center gap-2 text-gray-700"
                          >
                            <span className="text-lg">{getFeatureIcon(feature)}</span>
                            <span className="text-sm">
                              {feature.charAt(0).toUpperCase() + feature.slice(1).replace(/([A-Z])/g, ' $1')}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {property.virtualTour && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Virtual Tour</h3>
                      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        Start Virtual Tour
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'details' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Property Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Property Type:</span>
                          <span className="font-medium capitalize">{property.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Bedrooms:</span>
                          <span className="font-medium">{property.bedrooms}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Bathrooms:</span>
                          <span className="font-medium">{property.bathrooms}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Area:</span>
                          <span className="font-medium">{formatArea(property.area)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Price per sq ft:</span>
                          <span className="font-medium">{formatPrice(property.price / property.area)}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-3">Additional Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Listed Date:</span>
                          <span className="font-medium">
                            {new Date(property.dateAdded).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Property ID:</span>
                          <span className="font-medium">{property.id}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <span className="font-medium text-green-600">Available</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'neighborhood' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <GraduationCap className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                      <div className="text-2xl font-bold text-gray-900">{property.neighborhood.schoolRating}/10</div>
                      <div className="text-sm text-gray-600">School Rating</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Shield className="w-8 h-8 mx-auto mb-2 text-green-600" />
                      <div className="text-lg font-bold text-gray-900 capitalize">{property.neighborhood.crimeRate}</div>
                      <div className="text-sm text-gray-600">Crime Rate</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Users className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                      <div className="text-2xl font-bold text-gray-900">{property.neighborhood.walkScore}</div>
                      <div className="text-sm text-gray-600">Walk Score</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <Train className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                      <div className="text-lg font-bold text-gray-900">
                        {property.neighborhood.publicTransit ? 'Yes' : 'No'}
                      </div>
                      <div className="text-sm text-gray-600">Public Transit</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Location</h3>
                    <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
                      <p className="text-gray-500">Interactive neighborhood map would appear here</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'contact' && property.agent && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-lg">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-xl">
                        {property.agent.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900">{property.agent.name}</h3>
                      <p className="text-gray-600">Real Estate Agent</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a
                      href={`tel:${property.agent.phone}`}
                      className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      {property.agent.phone}
                    </a>
                    <a
                      href={`mailto:${property.agent.email}`}
                      className="flex items-center justify-center gap-2 bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      Send Email
                    </a>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold mb-3">Send a Message</h4>
                    <form className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="Your Name"
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <input
                          type="email"
                          placeholder="Your Email"
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <input
                        type="tel"
                        placeholder="Your Phone"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <textarea
                        placeholder={`I'm interested in ${property.title}. Please contact me with more information.`}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Send Message
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
