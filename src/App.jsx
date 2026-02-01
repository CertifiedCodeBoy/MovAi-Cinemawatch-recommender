import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import Footer from "./components/Footer";
import { useMovies, useGenres } from "./hooks/useMovies";

function App() {
  const { movies, loading, filters, updateFilters, resetFilters } = useMovies();
  const { genres, loading: genresLoading } = useGenres();
  const [SELECTEDMOVIE, setSelectedMovie] = useState(null);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    // You can expand this to show a modal or navigate to a detail page
    console.log("Movie clicked:", movie);
  };

  const handleLogoClick = () => {
    resetFilters();
    setSelectedMovie(null);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <Header onLogoClick={handleLogoClick} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12 text-center py-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Discover Your Next Favorite Movie
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Powered by AI recommendations to help you find the perfect movie for
            any mood
          </p>
        </section>

        {/* Search and Filters */}
        <SearchBar
          filters={filters}
          onFilterChange={updateFilters}
          genres={genres}
          loading={genresLoading}
        />

        {/* Results Count */}
        {!loading && movies.length > 0 && (
          <div className="mb-6">
            <p className="text-gray-400">
              Showing{" "}
              <span className="text-white font-semibold">{movies.length}</span>{" "}
              movies
              {filters.genre && filters.genre !== "All" && (
                <>
                  {" "}
                  in{" "}
                  <span className="text-purple-400 font-semibold">
                    {filters.genre}
                  </span>
                </>
              )}
              {filters.search && (
                <>
                  {" "}
                  matching{" "}
                  <span className="text-purple-400 font-semibold">
                    "{filters.search}"
                  </span>
                </>
              )}
            </p>
          </div>
        )}

        {/* Movies Grid */}
        <MovieGrid
          movies={movies}
          loading={loading}
          onMovieClick={handleMovieClick}
        />

        {/* Connection Info Banner */}
        <div className="mt-12 p-6 bg-gradient-to-r from-purple-900/30 to-pink-900/30 rounded-lg border border-purple-500/30">
          <div className="flex items-start gap-4">
            <div className="text-3xl">ℹ️</div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Backend Integration Ready
              </h3>
              <p className="text-gray-300 mb-3">
                This app is configured to connect to your backend at{" "}
                <code className="bg-gray-800 px-2 py-1 rounded text-purple-400">
                  http://localhost:8000/api
                </code>
              </p>
              <ul className="text-sm text-gray-400 space-y-1">
                <li>
                  • Replace mock data in{" "}
                  <code className="bg-gray-800 px-1 rounded">
                    src/services/api.js
                  </code>
                </li>
                <li>
                  • Uncomment the actual API calls and remove mock
                  implementations
                </li>
                <li>
                  • The{" "}
                  <code className="bg-gray-800 px-1 rounded">
                    getRecommendations()
                  </code>{" "}
                  function is ready for your AI recommendation system
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
