import { useState } from "react";

/**
 * SearchBar component - Search and filter movies
 * @param {Object} filters - Current filter values
 * @param {Function} onFilterChange - Filter change handler
 * @param {Array} genres - Available genres
 * @param {boolean} loading - Loading state for genres
 */
const SearchBar = ({
  filters,
  onFilterChange,
  genres,
  loading: genresLoading,
}) => {
  const [searchInput, setSearchInput] = useState(filters.search || "");

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onFilterChange({ search: searchInput });
  };

  const handleGenreChange = (e) => {
    onFilterChange({ genre: e.target.value });
  };

  const handleClearFilters = () => {
    setSearchInput("");
    onFilterChange({ search: "", genre: "All" });
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 mb-8 shadow-lg">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="flex-1">
          <div className="relative">
            <input
              type="text"
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Search movies by title, genre, or description..."
              className="w-full bg-gray-900 text-white px-4 py-3 pl-12 rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition"
            />
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </form>

        {/* Genre Filter */}
        <div className="relative min-w-[200px]">
          <select
            value={filters.genre || "All"}
            onChange={handleGenreChange}
            disabled={genresLoading}
            className="w-full bg-gray-900 text-white px-4 py-3 pr-10 rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition appearance-none cursor-pointer"
          >
            {genresLoading ? (
              <option>Loading...</option>
            ) : (
              genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))
            )}
          </select>
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>

        {/* Clear Filters Button */}
        <button
          onClick={handleClearFilters}
          className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition flex items-center gap-2 justify-center"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          Clear
        </button>
      </div>

      {/* Active Filters Display */}
      {(filters.search || (filters.genre && filters.genre !== "All")) && (
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-sm text-gray-400">Active filters:</span>
          {filters.search && (
            <span className="px-3 py-1 bg-purple-600 text-white text-sm rounded-full">
              Search: "{filters.search}"
            </span>
          )}
          {filters.genre && filters.genre !== "All" && (
            <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
              Genre: {filters.genre}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
