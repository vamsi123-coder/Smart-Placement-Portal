import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import CompanyCard from "../components/CompanyCard";
import { companies, stats, dummyUser } from "../data/dummyData";

// Dashboard Page – shown after login
function DashboardPage({ darkMode, setDarkMode }) {
  // We use the dummyUser as the logged-in user info
  const user = dummyUser;

  return (
    <div className={`min-h-screen ${darkMode ? "bg-gray-950" : "bg-gray-50"}`}>
      {/* ── Sticky Navbar at the top ── */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} user={user} />

      {/* ── Main Content Area ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* ── Welcome Banner ── */}
        <div className={`rounded-3xl p-6 sm:p-8 mb-8 overflow-hidden relative ${
          darkMode
            ? "bg-gradient-to-r from-indigo-900 to-purple-900"
            : "bg-gradient-to-r from-indigo-500 to-purple-600"
        }`}>
          {/* Decorative blurred circle – gives depth to the banner */}
          <div className="absolute -right-10 -top-10 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -left-6 -bottom-8 w-36 h-36 bg-white opacity-5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative">
            <p className="text-indigo-200 text-sm font-medium mb-1">Welcome back 👋</p>
            <h2 className="text-white text-2xl sm:text-3xl font-bold mb-2">
              Hello, {user.name.split(" ")[0]}!
            </h2>
            <p className="text-indigo-200 text-sm">
              {user.branch} &nbsp;•&nbsp; CGPA: {user.cgpa} &nbsp;•&nbsp; {user.email}
            </p>
            <div className="mt-4 inline-block bg-white bg-opacity-20 text-white text-xs font-semibold px-4 py-1.5 rounded-full backdrop-blur-sm">
              🎯 Placement Season 2025–26 is LIVE!
            </div>
          </div>
        </div>

        {/* ── Statistics Section ── */}
        <section className="mb-10">
          <h3 className={`text-xl font-bold mb-4 ${darkMode ? "text-white" : "text-gray-800"}`}>
            📊 Your Placement Stats
          </h3>
          {/* Responsive grid: 1 column → 2 → 4 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat) => (
              <StatsCard key={stat.id} stat={stat} darkMode={darkMode} />
            ))}
          </div>
        </section>

        {/* ── Company Listings Section ── */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>
              🏢 Company Listings
            </h3>
            <span className={`text-sm font-medium px-3 py-1 rounded-full ${
              darkMode ? "bg-indigo-900 text-indigo-300" : "bg-indigo-50 text-indigo-600"
            }`}>
              {companies.length} companies
            </span>
          </div>

          {/* Responsive card grid: 1 col → 2 → 3 → 4 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {companies.map((company) => (
              <CompanyCard key={company.id} company={company} darkMode={darkMode} />
            ))}
          </div>
        </section>

        {/* Footer */}
        <p className={`text-center text-xs mt-12 pb-4 ${darkMode ? "text-gray-600" : "text-gray-400"}`}>
          PlaceMe • Student Placement Portal © 2026 • Built with React + Vite + Tailwind CSS
        </p>
      </main>
    </div>
  );
}

export default DashboardPage;
