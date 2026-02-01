import { useState, useEffect, useCallback } from "react";
import { getMovies, getGenres } from "../services/api";

/**
 * Custom hook for managing movie data and filters
 * @param {Object} initialFilters - Initial filter state
 * @returns {Object} Movies data, loading state, and filter functions
 */
export const useMovies = (initialFilters = {}) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    genre: "All",
    page: 1,
    ...initialFilters,
  });

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await getMovies(filters);
      setMovies(data.movies || []);
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      search: "",
      genre: "All",
      page: 1,
    });
  }, []);

  return {
    movies,
    loading,
    error,
    filters,
    updateFilters,
    resetFilters,
    refetch: fetchMovies,
  };
};

/**
 * Custom hook for managing genres
 * @returns {Object} Genres array and loading state
 */
export const useGenres = () => {
  const [genres, setGenres] = useState(["All"]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const data = await getGenres();
        setGenres(data);
      } catch (err) {
        console.error("Failed to fetch genres:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchGenres();
  }, []);

  return { genres, loading };
};
