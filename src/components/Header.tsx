import { useState } from 'react';
import { Search, Menu, X, Heart, User, Bell, Settings, Home } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps {
  onSearch?: (query: string) => void;
  onMenuToggle?: () => void;
  favoriteCount?: number;
  className?: string;
}

export function Header({ 
  onSearch, 
  onMenuToggle, 
  favoriteCount = 0,
  className = "" 
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    onMenuToggle?.();
  };

  return (
    <header className={cn("glass-card-vibrant border-0 shadow-2xl backdrop-blur-xl relative overflow-hidden", className)}>
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-secondary-500/5 to-accent-500/5 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent pointer-events-none shimmer"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500 rounded-2xl flex items-center justify-center shadow-2xl hover-lift hover-glow pulse-slow">
                <Home className="h-8 w-8 text-white drop-shadow-sm" />
              </div>
              <div>
                <h1 className="text-3xl font-bold gradient-text drop-shadow-sm">
                  AmericanHomes
                </h1>
                <p className="text-sm text-gray-700 mt-1 font-semibold">Find Your Dream Home Across America</p>
              </div>
            </div>
          </div>

          {/* Enhanced Search Bar - Hidden on mobile */}
          <div className="hidden md:block flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="relative group">
              <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                <Search className="h-6 w-6 text-gray-500 group-focus-within:text-primary-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search by city, state, or neighborhood (e.g., 'Miami FL', 'Downtown Austin')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-14 pr-24 py-4 glass-card-vibrant border-0 rounded-2xl leading-5 placeholder-gray-500 focus:placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-primary-500/30 text-gray-900 hover-lift font-medium shadow-xl transition-all duration-300 text-lg"
              />
              <button
                type="submit"
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <div className="btn-gradient text-white px-6 py-3 rounded-xl text-sm font-semibold hover-lift shadow-xl shimmer">
                  Search
                </div>
              </button>
            </form>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => {
                // Handle favorites click
                console.log('Favorites clicked');
              }}
              className="relative p-3 text-gray-700 hover:text-white hover:bg-gradient-to-br hover:from-primary-500 hover:to-secondary-500 rounded-2xl transition-all duration-300 hover-lift glass-card-light hover-glow"
            >
              <Heart className="h-6 w-6" />
              {favoriteCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs rounded-full h-7 w-7 flex items-center justify-center animate-pulse shadow-xl font-bold">
                  {favoriteCount > 9 ? '9+' : favoriteCount}
                </span>
              )}
            </button>
            
            <button 
              onClick={() => {
                // Handle notifications click
                console.log('Notifications clicked');
              }}
              className="p-3 text-gray-700 hover:text-white hover:bg-gradient-to-br hover:from-primary-500 hover:to-secondary-500 rounded-2xl transition-all duration-300 hover-lift glass-card-light hover-glow"
            >
              <Bell className="h-6 w-6" />
            </button>
            
            <button 
              onClick={() => {
                // Handle settings click
                console.log('Settings clicked');
              }}
              className="p-3 text-gray-700 hover:text-white hover:bg-gradient-to-br hover:from-primary-500 hover:to-secondary-500 rounded-2xl transition-all duration-300 hover-lift glass-card-light hover-glow"
            >
              <Settings className="h-6 w-6" />
            </button>
            
            <div className="flex items-center space-x-4 ml-6">
              <button 
                onClick={() => {
                  // Handle profile click
                  console.log('Profile clicked');
                }}
                className="h-12 w-12 bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500 rounded-2xl flex items-center justify-center hover-lift cursor-pointer shadow-2xl hover-glow pulse-slow"
              >
                <User className="h-7 w-7 text-white drop-shadow-sm" />
              </button>
              <div className="hidden lg:block">
                <p className="text-sm font-bold text-gray-800">Welcome Back!</p>
                <p className="text-xs text-gray-600 font-medium">Discover amazing properties</p>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-xl text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 transition-all duration-300 glass-card-light"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4">
          <form onSubmit={handleSearch} className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search cities across America..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-4 py-3 glass-card border-0 rounded-xl leading-5 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent hover-lift"
            />
            <button
              type="submit"
              className="absolute inset-y-0 right-0 pr-4 flex items-center"
            >
              <div className="btn-gradient text-white px-3 py-2 rounded-lg text-sm">
                Go
              </div>
            </button>
          </form>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/20 glass-card-light">
            <div className="px-6 py-6 space-y-4">
              <button 
                onClick={() => {
                  // Handle favorites click
                  console.log('Favorites clicked');
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-4 w-full px-4 py-3 text-left text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 rounded-xl transition-all duration-300 hover-lift glass-card-light"
              >
                <Heart className="h-6 w-6" />
                <span className="font-semibold">Favorites</span>
                {favoriteCount > 0 && (
                  <span className="ml-auto bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                    {favoriteCount > 9 ? '9+' : favoriteCount}
                  </span>
                )}
              </button>
              
              <button 
                onClick={() => {
                  // Handle notifications click
                  console.log('Notifications clicked');
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-4 w-full px-4 py-3 text-left text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 rounded-xl transition-all duration-300 hover-lift glass-card-light"
              >
                <Bell className="h-6 w-6" />
                <span className="font-semibold">Notifications</span>
              </button>
              
              <button 
                onClick={() => {
                  // Handle settings click
                  console.log('Settings clicked');
                  setIsMenuOpen(false);
                }}
                className="flex items-center space-x-4 w-full px-4 py-3 text-left text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 rounded-xl transition-all duration-300 hover-lift glass-card-light"
              >
                <Settings className="h-6 w-6" />
                <span className="font-semibold">Settings</span>
              </button>
              
              <div className="border-t border-white/20 pt-4">
                <div className="flex items-center space-x-4 px-4 py-3">
                  <div className="h-12 w-12 bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg">
                    <User className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-800">Guest User</p>
                    <p className="text-sm text-gray-600">Sign in for more features</p>
                  </div>
                </div>
                
                <div className="mt-4 space-y-3">
                  <button 
                    onClick={() => {
                      // Handle sign in click
                      console.log('Sign in clicked');
                      setIsMenuOpen(false);
                    }}
                    className="w-full btn-gradient text-white py-3 px-6 rounded-xl hover-lift shadow-xl font-semibold shimmer"
                  >
                    Sign In
                  </button>
                  <button 
                    onClick={() => {
                      // Handle create account click
                      console.log('Create account clicked');
                      setIsMenuOpen(false);
                    }}
                    className="w-full btn-outline text-primary-600 py-3 px-6 rounded-xl hover-lift font-semibold"
                  >
                    Create Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
