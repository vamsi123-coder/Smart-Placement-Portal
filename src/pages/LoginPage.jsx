import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Login Page – simple email + password form, no real authentication
function LoginPage({ darkMode, setDarkMode }) {
  // State for form fields and error message
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // useNavigate lets us redirect to the dashboard after login
  const navigate = useNavigate();

  // Called when the Login button is clicked
  function handleLogin(e) {
    e.preventDefault(); // prevent page refresh

    // Simple dummy validation – just check fields are not empty
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    // Clear any old error and navigate to Dashboard
    setError("");
    navigate("/dashboard");
  }

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 ${
        darkMode
          ? "bg-gray-950"
          : "bg-gradient-to-br from-indigo-50 via-white to-purple-50"
      }`}
    >
      {/* ── Card Container ── */}
      <div
        className={`w-full max-w-md rounded-3xl shadow-2xl p-8 sm:p-10 ${
          darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-800"
        }`}
      >
        {/* Header */}
        <div className="text-center mb-8">
          {/* Logo badge */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4 shadow-lg">
            P
          </div>
          <h2 className="text-3xl font-bold">PlaceMe</h2>
          <p className={`mt-1 text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            Student Placement Portal
          </p>
        </div>

        {/* ── Login Form ── */}
        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          {/* Email Field */}
          <div className="flex flex-col gap-1.5">
            <label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="you@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                darkMode
                  ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                  : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400"
              }`}
            />
          </div>

          {/* Password Field */}
          <div className="flex flex-col gap-1.5">
            <label className={`text-sm font-medium ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              Password
            </label>
            <input
              id="login-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                darkMode
                  ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
                  : "bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400"
              }`}
            />
          </div>

          {/* Error Message – only shown when error state is not empty */}
          {error && (
            <p className="text-red-500 text-sm text-center -mt-1">{error}</p>
          )}

          {/* Login Button */}
          <button
            id="login-btn"
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-sm hover:from-indigo-600 hover:to-purple-700 hover:shadow-lg active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            Login →
          </button>
        </form>

        {/* Hint text */}
        <p className={`text-center text-xs mt-6 ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
          Enter any email &amp; password to continue (demo mode)
        </p>

        {/* Dark mode toggle at bottom */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <span className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-400"}`}>
            {darkMode ? "Dark Mode" : "Light Mode"}
          </span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${
              darkMode ? "bg-indigo-600" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${
                darkMode ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
