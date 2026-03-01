# Global Biodiversity Management System - Frontend

A production-ready Next.js 14 frontend for managing and exploring global biodiversity data. Built with Next.js App Router, Tailwind CSS, Recharts, and React Leaflet for comprehensive species tracking and analytics.

## Features

- **Home Page**: Hero section with statistics, biodiversity introduction, and CTAs
- **Animals Page**: Browse all species with search functionality and conservation status filtering
- **Species Details**: Dynamic routing with comprehensive information and conservation actions
- **Analytics Dashboard**: Interactive charts (bar, pie, line) with population trends and statistics
- **Hotspots Map**: Interactive global map with 6 major biodiversity hotspots using React Leaflet
- **Admin Panel**: Form to add new species with validation and success/error alerts
- **Responsive Navbar**: Sticky navigation with mobile hamburger menu
- **Modern UI**: Glassmorphism effects, gradients, and smooth transitions

## Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **Recharts** - Data visualization library
- **React Leaflet** - Interactive maps (with Leaflet)
- **Lucide React** - Icon library
- **TypeScript** - Type safety

## Project Structure

```
app/
├── layout.tsx               # Root layout with Navbar
├── page.tsx                 # Home page
├── animals/
│   ├── page.tsx            # Animals listing page
│   └── [id]/
│       └── page.tsx        # Dynamic species details page
├── admin/
│   └── page.tsx            # Admin form for adding species
├── analytics/
│   └── page.tsx            # Analytics dashboard
├── hotspots/
│   └── page.tsx            # Biodiversity hotspots page
└── globals.css             # Global Tailwind styles
components/
├── Navbar.tsx              # Sticky navigation bar
├── AnimalCard.tsx          # Species card component
├── LoadingSpinner.tsx      # Loading spinner
└── HotspotsMap.tsx         # Leaflet map component
lib/
└── api.ts                  # Axios API instance
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or pnpm package manager

### Steps

1. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and set your API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

   The app will run at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

### Required
- `NEXT_PUBLIC_API_URL` - Backend API base URL (default: `http://localhost:5000`)

Example `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## API Integration

The frontend connects to a Node.js + Express backend API. All requests are made through the Axios instance in `lib/api.ts`.

### Expected API Endpoints

- `GET /api/species` - Get all species
- `GET /api/species/:id` - Get single species
- `POST /api/species` - Add new species

### Response Format

Species object:
```json
{
  "_id": "unique-id",
  "commonName": "Bengal Tiger",
  "scientificName": "Panthera tigris tigris",
  "conservationStatus": "Endangered",
  "region": "Asia, South India",
  "populationTrend": "Decreasing",
  "overview": "Detailed description..."
}
```

## Design System

### Color Palette
- **Primary**: Cyan (#06b6d4)
- **Secondary**: Emerald (#22c55e)
- **Accent**: Blue (#0284c7)
- **Background**: Dark Slate (gradient)

### Component Features
- **Glassmorphism**: Semi-transparent frosted glass effect
- **Smooth Transitions**: Hover effects and transitions
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessible**: Semantic HTML and ARIA labels

## Key Components

### Navbar
- Sticky navigation with mobile hamburger menu
- Links to all main pages
- Logo and branding

### AnimalCard
- Conservation status badge
- Species name and scientific name
- Brief overview text
- Hover effects and animations
- Link to detailed page

### LoadingSpinner
- Animated gradient spinner
- Centered on screen
- Reusable across pages

### Charts (Analytics)
- Bar chart: Species by conservation status
- Pie chart: Distribution across categories
- Line chart: Top regions by species count

### Map (Hotspots)
- Interactive React Leaflet map
- 6 major biodiversity hotspots
- Markers with popup information
- Dark theme styling

## Features in Detail

### Home Page
- Hero section with gradient text
- Statistics cards showing total species, endangered count, extinct count, and regions
- Biodiversity introduction with key benefits
- Call-to-action buttons

### Animals Page
- Grid display of species cards
- Search functionality (common name, scientific name)
- Filter by conservation status
- Real-time result count

### Species Detail Page
- Full species information
- Conservation status badge
- Population trend indicator
- Region, scientific name, overview
- Conservation action suggestions
- Back navigation

### Admin Panel
- Form to add new species
- Input fields for all required data
- Dropdown selects for conservation status and population trend
- Success/error alert notifications
- Form validation
- Loading state on submit button

### Analytics Dashboard
- Multiple chart types using Recharts
- Species distribution by conservation status
- Regional biodiversity analysis
- Interactive tooltips and legends
- Summary statistics cards

### Hotspots Page
- Interactive map with markers
- 6 global biodiversity hotspots
- Marker popups with details
- Card layout showing hotspot information
- Key species for each region
- Coordinates display

## Styling Approach

- **Tailwind CSS** for all styling
- **Custom CSS classes** for complex effects (glassmorphism, gradient-text)
- **CSS transitions** for smooth interactions
- **Responsive breakpoints**: mobile-first design
- **Color system** built on Tailwind theme

## Performance Optimizations

- Component-based architecture
- Lazy loading with React Router
- Optimized API requests with Axios
- Image optimization recommendations
- CSS minification in production build

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] User authentication system
- [ ] Favorite/bookmark species
- [ ] Advanced filtering options
- [ ] Download species data as CSV/PDF
- [ ] Species comparison tool
- [ ] Social sharing features
- [ ] Real-time notifications
- [ ] Dark/light theme toggle

## Troubleshooting

### API Connection Issues
1. Verify backend API is running
2. Check `VITE_API_URL` environment variable
3. Check browser console for CORS errors
4. Ensure backend allows requests from frontend origin

### Build Issues
1. Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
2. Clear Vite cache: `rm -rf dist`
3. Check Node.js version compatibility

### Styling Issues
1. Clear browser cache
2. Rebuild with `npm run build`
3. Check Tailwind config in `tailwind.config.js`

## Contributing

To contribute to this project:
1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions, please open an issue in the repository or contact the development team.

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

**Built with ❤️ for global biodiversity conservation**
