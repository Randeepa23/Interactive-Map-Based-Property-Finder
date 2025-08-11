# 🚀 Deployment Guide

This guide covers various deployment options for the PropertyFinder application.

## Quick Deployment Options

### 1. Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel --prod
```

### 2. Netlify
```bash
# Build the project
npm run build

# Upload the `dist` folder to Netlify
```

### 3. GitHub Pages
```bash
# Build the project
npm run build

# The dist folder contains all static files ready for hosting
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_APP_TITLE=PropertyFinder
VITE_MAPBOX_TOKEN=your_mapbox_token_here
VITE_API_URL=https://your-api.com
```

## Production Optimizations

### Build Command
```bash
npm run build
```

### Preview Build Locally
```bash
npm run preview
```

### Performance Optimizations
- Images are optimized with modern formats
- Code splitting is enabled by default
- Tree shaking removes unused code
- Gzip compression is recommended

## Server Configuration

### Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Apache Configuration
```apache
<VirtualHost *:80>
    ServerName your-domain.com
    DocumentRoot /path/to/dist
    
    <Directory /path/to/dist>
        AllowOverride All
        Require all granted
    </Directory>
    
    # Fallback to index.html for SPA
    FallbackResource /index.html
</VirtualHost>
```

## Docker Deployment

### Dockerfile
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  property-finder:
    build: .
    ports:
      - "3000:80"
    environment:
      - NODE_ENV=production
```

## CDN Configuration

Recommended CDN providers:
- Cloudflare
- AWS CloudFront
- Vercel Edge Network

## Monitoring and Analytics

Add these to your deployment:
- Google Analytics
- Error tracking (Sentry)
- Performance monitoring
- Uptime monitoring

## Security Headers

Add these headers for production:
```
Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline'
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```
