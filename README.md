# CineWatch - Movie Recommendation Website

A modern, responsive movie discovery platform built with React + Vite and Tailwind CSS. Features skeleton loading states, search functionality, and a clean API layer ready to connect to your AI recommendation backend.

## 🚀 Features

- **Modern UI**: Dark theme with smooth animations and transitions
- **Skeleton Loaders**: Elegant loading states for better UX
- **Search & Filter**: Real-time search and genre filtering
- **Responsive Design**: Mobile-first approach, works on all devices
- **Backend Ready**: Clean API service layer configured for `localhost:8000`
- **Best Practices**:
  - Component-based architecture
  - Custom React hooks for state management
  - Separation of concerns (UI, logic, services)
  - PropTypes ready structure
  - Performance optimized with lazy loading

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx       # Navigation and branding
│   ├── SearchBar.jsx    # Search and filter controls
│   ├── MovieCard.jsx    # Individual movie display
│   ├── MovieGrid.jsx    # Grid layout for movies
│   ├── Skeleton.jsx     # Loading skeleton
│   └── Footer.jsx       # Footer component
├── services/
│   └── api.js          # API service layer (REPLACE WITH YOUR BACKEND)
├── hooks/
│   └── useMovies.js    # Custom hooks for movie data
├── App.jsx             # Main application
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🔧 Setup & Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🔌 Connecting Your Backend

### 1. Update API Base URL

In `src/services/api.js`, the API is configured for:

```javascript
const API_BASE_URL = "http://localhost:8000/api";
```

### 2. Replace Mock Functions

Each API function has comments showing the real implementation:

```javascript
// CURRENT (Mock):
export const getMovies = async (params = {}) => {
  // Mock implementation with fake data
};

// REPLACE WITH:
export const getMovies = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE_URL}/movies?${queryString}`);
  if (!response.ok) throw new Error("Failed to fetch movies");
  return await response.json();
};
```

### 3. API Endpoints Expected

Your backend should implement these endpoints:

- `GET /api/movies?search=&genre=&page=` - Get all movies with filters
- `GET /api/movies/:id` - Get single movie details
- `GET /api/recommendations/:id` - Get AI recommendations for a movie
- `GET /api/search?q=` - Search movies
- `GET /api/genres` - Get available genres

### 4. Expected Data Format

Movies should have this structure:

```javascript
{
  id: number,
  title: string,
  year: number,
  rating: number,
  genre: string,
  poster: string (URL),
  description: string
}
```

## 🎯 Key Features to Connect

### AI Recommendations

The `getRecommendations()` function in `src/services/api.js` is specifically for your recommendation system:

```javascript
export const getRecommendations = async (movieId) => {
  // This is where your AI recommendation backend connects
  const response = await fetch(`${API_BASE_URL}/recommendations/${movieId}`);
  return await response.json();
};
```

### Search & Filter

The app sends these parameters to your backend:

- `search`: Search query string
- `genre`: Selected genre filter
- `page`: Pagination (if implemented)

## 🛠️ Technologies Used

- **React 19** - Latest React features
- **Vite 7** - Fast build tool
- **Tailwind CSS 4** - Utility-first CSS
- **Custom Hooks** - Reusable logic
- **Fetch API** - HTTP requests

## 📝 Development Notes

### Adding New Features

1. **New Component**: Add to `src/components/`
2. **New API Call**: Add to `src/services/api.js`
3. **State Management**: Use custom hooks in `src/hooks/`

### Best Practices Implemented

- ✅ Component separation
- ✅ Custom hooks for logic
- ✅ Service layer for API calls
- ✅ Loading states with skeletons
- ✅ Error handling
- ✅ Responsive design
- ✅ Semantic HTML
- ✅ Accessibility considerations
- ✅ Performance optimization

## 🎨 Customization

### Colors

Update Tailwind classes in components:

- Primary: `purple-500`, `purple-600`
- Secondary: `pink-500`, `pink-600`
- Background: `gray-950`, `gray-900`, `gray-800`

### Layout

Modify grid columns in `MovieGrid.jsx`:

```jsx
// Current: 1-2-3-4 columns (mobile to desktop)
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
```

## 🚦 Next Steps

1. ✅ Frontend template ready
2. 🔄 Connect your backend API
3. 🔄 Replace mock data in `api.js`
4. 🔄 Test with real movie data
5. 🔄 Deploy!

## 📞 Support

For issues or questions about connecting your backend, check:

- `src/services/api.js` - All API functions with examples
- Console logs - Network requests and responses
- Browser DevTools - Network tab for debugging

---

**Ready to connect!** Just replace the mock implementations in `src/services/api.js` with your actual backend calls.
