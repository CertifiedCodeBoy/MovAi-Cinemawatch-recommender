/**
 * MovieCard component - Displays movie information
 * @param {Object} movie - Movie data object
 * @param {Function} onClick - Optional click handler
 */
const MovieCard = ({ movie, onClick }) => {
  return (
    <div
      className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
      onClick={onClick}
    >
      {/* Movie Poster */}
      <div className="aspect-[2/3] relative overflow-hidden bg-gray-700">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=No+Image";
          }}
        />

        {/* Rating badge */}
        <div className="absolute top-2 right-2 bg-yellow-500 text-black font-bold px-2 py-1 rounded text-sm">
          ⭐ {movie.rating}
        </div>
      </div>

      {/* Movie Info */}
      <div className="p-4">
        <h3
          className="text-lg font-bold text-white mb-2 line-clamp-1"
          title={movie.title}
        >
          {movie.title}
        </h3>

        <div className="flex items-center gap-3 text-sm text-gray-400 mb-3">
          <span>{movie.year}</span>
          <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
          <span className="px-2 py-0.5 bg-gray-700 rounded text-xs">
            {movie.genre}
          </span>
        </div>

        <p className="text-sm text-gray-300 line-clamp-2">
          {movie.description}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
