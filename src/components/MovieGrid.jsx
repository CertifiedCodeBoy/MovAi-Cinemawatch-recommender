import MovieCard from "./MovieCard";
import Skeleton from "./Skeleton";

/**
 * MovieGrid component - Displays a grid of movies or skeletons
 * @param {Array} movies - Array of movie objects
 * @param {boolean} loading - Loading state
 * @param {Function} onMovieClick - Click handler for movie cards
 */
const MovieGrid = ({ movies, loading, onMovieClick }) => {
  // Show skeletons while loading
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} />
        ))}
      </div>
    );
  }

  // Show message if no movies found
  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🎬</div>
        <h3 className="text-2xl font-bold text-gray-300 mb-2">
          No Movies Found
        </h3>
        <p className="text-gray-500">
          Try adjusting your filters or search query
        </p>
      </div>
    );
  }

  // Render movie grid
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={() => onMovieClick && onMovieClick(movie)}
        />
      ))}
    </div>
  );
};

export default MovieGrid;
