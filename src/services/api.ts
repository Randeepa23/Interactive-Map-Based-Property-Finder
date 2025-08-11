import type { Property, PropertyFilters, User, SearchAlert } from '../types';

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiError extends Error {
  public status: number;
  
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Generic API request handler
async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    throw new ApiError(response.status, `API Error: ${response.statusText}`);
  }

  return response.json();
}

// Property API
export const PropertyAPI = {
  // Get properties with optional filters
  async getProperties(filters?: PropertyFilters): Promise<Property[]> {
    const queryParams = new URLSearchParams();
    
    if (filters?.minPrice) queryParams.append('minPrice', filters.minPrice.toString());
    if (filters?.maxPrice) queryParams.append('maxPrice', filters.maxPrice.toString());
    if (filters?.propertyType?.length) {
      filters.propertyType.forEach(type => queryParams.append('type', type));
    }
    if (filters?.bedrooms) queryParams.append('bedrooms', filters.bedrooms.toString());
    if (filters?.bathrooms) queryParams.append('bathrooms', filters.bathrooms.toString());
    if (filters?.minArea) queryParams.append('minArea', filters.minArea.toString());
    if (filters?.maxArea) queryParams.append('maxArea', filters.maxArea.toString());
    if (filters?.features?.length) {
      filters.features.forEach(feature => queryParams.append('features', feature));
    }

    const endpoint = `/properties${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return apiRequest<Property[]>(endpoint);
  },

  // Get a single property by ID
  async getProperty(id: string): Promise<Property> {
    return apiRequest<Property>(`/properties/${id}`);
  },

  // Search properties by text
  async searchProperties(query: string): Promise<Property[]> {
    return apiRequest<Property[]>(`/properties/search?q=${encodeURIComponent(query)}`);
  },

  // Get properties within a geographic bounds
  async getPropertiesInBounds(bounds: {
    north: number;
    south: number;
    east: number;
    west: number;
  }): Promise<Property[]> {
    return apiRequest<Property[]>(`/properties/bounds`, {
      method: 'POST',
      body: JSON.stringify(bounds),
    });
  },
};

// User API
export const UserAPI = {
  // Get current user profile
  async getCurrentUser(): Promise<User> {
    return apiRequest<User>('/user/profile');
  },

  // Update user profile
  async updateUser(updates: Partial<User>): Promise<User> {
    return apiRequest<User>('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  // Get user's favorite properties
  async getFavorites(): Promise<Property[]> {
    return apiRequest<Property[]>('/user/favorites');
  },

  // Add property to favorites
  async addToFavorites(propertyId: string): Promise<void> {
    await apiRequest<void>(`/user/favorites/${propertyId}`, {
      method: 'POST',
    });
  },

  // Remove property from favorites
  async removeFromFavorites(propertyId: string): Promise<void> {
    await apiRequest<void>(`/user/favorites/${propertyId}`, {
      method: 'DELETE',
    });
  },

  // Get user's search alerts
  async getSearchAlerts(): Promise<SearchAlert[]> {
    return apiRequest<SearchAlert[]>('/user/alerts');
  },

  // Create a new search alert
  async createSearchAlert(alert: Omit<SearchAlert, 'id' | 'createdAt'>): Promise<SearchAlert> {
    return apiRequest<SearchAlert>('/user/alerts', {
      method: 'POST',
      body: JSON.stringify(alert),
    });
  },

  // Update a search alert
  async updateSearchAlert(id: string, updates: Partial<SearchAlert>): Promise<SearchAlert> {
    return apiRequest<SearchAlert>(`/user/alerts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  // Delete a search alert
  async deleteSearchAlert(id: string): Promise<void> {
    await apiRequest<void>(`/user/alerts/${id}`, {
      method: 'DELETE',
    });
  },
};

// Authentication API
export const AuthAPI = {
  // Login user
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    return apiRequest<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  // Register new user
  async register(userData: {
    email: string;
    password: string;
    name: string;
  }): Promise<{ user: User; token: string }> {
    return apiRequest<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  // Logout user
  async logout(): Promise<void> {
    await apiRequest<void>('/auth/logout', {
      method: 'POST',
    });
  },

  // Refresh authentication token
  async refreshToken(): Promise<{ token: string }> {
    return apiRequest<{ token: string }>('/auth/refresh', {
      method: 'POST',
    });
  },
};

// Contact API
export const ContactAPI = {
  // Send message to property agent
  async contactAgent(propertyId: string, message: {
    name: string;
    email: string;
    phone?: string;
    message: string;
  }): Promise<void> {
    await apiRequest<void>(`/contact/agent/${propertyId}`, {
      method: 'POST',
      body: JSON.stringify(message),
    });
  },

  // Send general inquiry
  async sendInquiry(inquiry: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<void> {
    await apiRequest<void>('/contact/inquiry', {
      method: 'POST',
      body: JSON.stringify(inquiry),
    });
  },
};

// Mock API for development
export const MockAPI = {
  // Returns mock data when no backend is available
  isAvailable: false,
  
  async checkAvailability(): Promise<boolean> {
    try {
      await fetch(`${API_BASE_URL}/health`);
      this.isAvailable = true;
      return true;
    } catch {
      this.isAvailable = false;
      return false;
    }
  },
};

export { ApiError };
