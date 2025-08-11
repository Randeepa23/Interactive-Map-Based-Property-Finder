<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Interactive Map-Based Property Finder

This is a modern React TypeScript application for finding and exploring real estate properties with an interactive map interface.

## Tech Stack
- React 18 with TypeScript
- Vite for fast development and building
- Tailwind CSS for styling
- Leaflet.js with react-leaflet for interactive maps
- Lucide React for icons

## Key Features
- Interactive map with property markers and clustering
- Advanced filtering system (price, type, bedrooms, bathrooms, area, features)
- Responsive design for desktop, tablet, and mobile
- Property detail modal with image gallery
- User favorites system
- Real-time search and filtering
- Multiple view modes (map, grid, list)

## Component Structure
- `PropertyMap.tsx` - Interactive map component with Leaflet
- `PropertyFilters.tsx` - Advanced filtering sidebar
- `PropertyCard.tsx` - Property listing card component
- `PropertyDetailModal.tsx` - Detailed property view modal
- `Header.tsx` - Navigation header with search

## Styling Guidelines
- Use Tailwind CSS utility classes
- Primary color scheme: Blue (#3b82f6) and white
- Responsive design with mobile-first approach
- Clean, modern interface with subtle shadows and rounded corners

## Data Types
- All types are defined in `src/types/index.ts`
- Mock data generation in `src/lib/utils.ts`
- Property, PropertyFilters, User, and SearchAlert interfaces

## Best Practices
- Use TypeScript strict mode
- Implement proper error handling
- Follow React hooks best practices
- Ensure accessibility with ARIA labels and keyboard navigation
- Optimize for performance with proper memoization when needed
