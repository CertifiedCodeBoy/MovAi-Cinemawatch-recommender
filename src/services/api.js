// API Service Layer - Replace with your backend URL
const API_BASE_URL = "http://localhost:8000/api";

// Mock data for development (remove when connecting to real backend)
const MOCK_MOVIES = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    year: 1994,
    rating: 9.3,
    genre: "Drama",
    poster: "https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Movie+1",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
  },
  {
    id: 2,
    title: "The Godfather",
    year: 1972,
    rating: 9.2,
    genre: "Crime",
    poster: "https://via.placeholder.com/300x450/2a2a2a/ffffff?text=Movie+2",
    description:
      "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    genre: "Action",
    poster: "https://via.placeholder.com/300x450/3a3a3a/ffffff?text=Movie+3",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
  },
  {
    id: 4,
    title: "Pulp Fiction",
    year: 1994,
    rating: 8.9,
    genre: "Crime",
    poster: "https://via.placeholder.com/300x450/4a4a4a/ffffff?text=Movie+4",
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
  },
  {
    id: 5,
    title: "Forrest Gump",
    year: 1994,
    rating: 8.8,
    genre: "Drama",
    poster: "https://via.placeholder.com/300x450/5a5a5a/ffffff?text=Movie+5",
    description:
      "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man.",
  },
  {
    id: 6,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    genre: "Sci-Fi",
    poster: "https://via.placeholder.com/300x450/6a6a6a/ffffff?text=Movie+6",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.",
  },
  {
    id: 7,
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    genre: "Sci-Fi",
    poster: "https://via.placeholder.com/300x450/7a7a7a/ffffff?text=Movie+7",
    description:
      "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
  },
  {
    id: 8,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    genre: "Sci-Fi",
    poster: "https://via.placeholder.com/300x450/8a8a8a/ffffff?text=Movie+8",
    description:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
  },
];

/**
 * Fetch all movies from the backend
 * @param {Object} params - Query parameters (genre, search, page, etc.)
 * @returns {Promise<Object>} Movies data with pagination info
 */
export const getMovies = async (params = {}) => {
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // MOCK IMPLEMENTATION - Replace this with actual API call:
    /*
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/movies?${queryString}`);
    if (!response.ok) throw new Error('Failed to fetch movies');
    return await response.json();
    */

    // Filter mock data based on params
    let filtered = [...MOCK_MOVIES];

    if (params.search) {
      filtered = filtered.filter(
        (movie) =>
          movie.title.toLowerCase().includes(params.search.toLowerCase()) ||
          movie.description.toLowerCase().includes(params.search.toLowerCase()),
      );
    }

    if (params.genre && params.genre !== "All") {
      filtered = filtered.filter((movie) => movie.genre === params.genre);
    }

    return {
      movies: filtered,
      total: filtered.length,
      page: params.page || 1,
      totalPages: Math.ceil(filtered.length / (params.limit || 10)),
    };
  } catch (error) {
    console.error("Error fetching movies:", error);
    throw error;
  }
};

/**
 * Fetch a single movie by ID
 * @param {number} movieId - The movie ID
 * @returns {Promise<Object>} Movie details
 */
export const getMovieById = async (movieId) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    // MOCK IMPLEMENTATION - Replace with:
    /*
    const response = await fetch(`${API_BASE_URL}/movies/${movieId}`);
    if (!response.ok) throw new Error('Failed to fetch movie');
    return await response.json();
    */

    const movie = MOCK_MOVIES.find((m) => m.id === parseInt(movieId));
    if (!movie) throw new Error("Movie not found");
    return movie;
  } catch (error) {
    console.error("Error fetching movie:", error);
    throw error;
  }
};

/**
 * Get movie recommendations based on a movie ID
 * @param {number} movieId - The movie ID to get recommendations for
 * @returns {Promise<Array>} Array of recommended movies
 */
export const getRecommendations = async (movieId) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 600));

    // REPLACE THIS ENTIRE FUNCTION WITH YOUR BACKEND RECOMMENDATION SYSTEM
    /*
    const response = await fetch(`${API_BASE_URL}/recommendations/${movieId}`);
    if (!response.ok) throw new Error('Failed to fetch recommendations');
    return await response.json();
    */

    // Mock: return random movies excluding the current one
    const recommendations = MOCK_MOVIES.filter(
      (m) => m.id !== parseInt(movieId),
    ).slice(0, 4);

    return recommendations;
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    throw error;
  }
};

/**
 * Search movies by query
 * @param {string} query - Search query
 * @returns {Promise<Array>} Array of matching movies
 */
export const searchMovies = async (query) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 400));

    // MOCK IMPLEMENTATION - Replace with:
    /*
    const response = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Search failed');
    return await response.json();
    */

    if (!query.trim()) return [];

    const results = MOCK_MOVIES.filter(
      (movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.genre.toLowerCase().includes(query.toLowerCase()) ||
        movie.description.toLowerCase().includes(query.toLowerCase()),
    );

    return results;
  } catch (error) {
    console.error("Error searching movies:", error);
    throw error;
  }
};

/**
 * Get available genres
 * @returns {Promise<Array>} Array of genre strings
 */
export const getGenres = async () => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));

    // MOCK IMPLEMENTATION - Replace with:
    /*
    const response = await fetch(`${API_BASE_URL}/genres`);
    if (!response.ok) throw new Error('Failed to fetch genres');
    return await response.json();
    */

    const genres = [...new Set(MOCK_MOVIES.map((m) => m.genre))];
    return ["All", ...genres];
  } catch (error) {
    console.error("Error fetching genres:", error);
    throw error;
  }
};
