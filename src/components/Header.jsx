/**
 * Header component - Navigation and branding
 * @param {Function} onLogoClick - Click handler for logo
 */
const Header = ({ onLogoClick }) => {
  return (
    <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
            onClick={onLogoClick}
          >
            <div className="text-3xl">🎬</div>
            <div>
              <h1 className="text-2xl font-bold text-white">CineWatch</h1>
              <p className="text-xs text-gray-400">
                AI-Powered Recommendations
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button className="text-gray-300 hover:text-white transition">
              Home
            </button>
            <button className="text-gray-300 hover:text-white transition">
              Explore
            </button>
            <button className="text-gray-300 hover:text-white transition">
              My List
            </button>
          </nav>

          {/* User section */}
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-gray-800 transition">
              <svg
                className="w-6 h-6 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
              U
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
