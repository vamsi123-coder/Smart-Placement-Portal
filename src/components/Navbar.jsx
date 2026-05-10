// Navbar component – shows logo, dark mode toggle, and profile info
function Navbar({ darkMode, setDarkMode, user }) {
  return (
    <nav className={`sticky top-0 z-50 flex items-center justify-between px-6 py-4 shadow-lg ${
      darkMode
        ? "bg-gray-900 border-b border-gray-700"
        : "bg-white border-b border-indigo-100"
    }`}>
      {/* ── Logo / Title ── */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
          <span className="text-white font-bold text-lg">P</span>
        </div>
        <div>
          <h1 className={`text-lg font-bold leading-none ${darkMode ? "text-white" : "text-gray-800"}`}>
            PlaceMe
          </h1>
          <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            Student Placement Portal
          </p>
        </div>
      </div>

      {/* ── Right Side Controls ── */}
      <div className="flex items-center gap-4">
        {/* Dark / Light Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle dark/light mode"
          className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
            darkMode ? "bg-indigo-600" : "bg-gray-300"
          }`}
        >
          {/* Sliding circle thumb */}
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full shadow flex items-center justify-center text-xs transition-transform duration-300 ${
              darkMode
                ? "translate-x-6 bg-white"
                : "translate-x-0 bg-white"
            }`}
          >
            {darkMode ? "🌙" : "☀️"}
          </span>
        </button>

        {/* Profile pill */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer hover:scale-105 transition-transform ${
          darkMode ? "bg-gray-800 text-gray-200" : "bg-indigo-50 text-gray-700"
        }`}>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-semibold text-xs shadow">
            {/* Show first letter of user's name */}
            {user.name.charAt(0)}
          </div>
          <span className="text-sm font-medium hidden sm:block">{user.name.split(" ")[0]}</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
