// StatsCard – displays a single placement statistic (e.g. "Total Companies: 48")
function StatsCard({ stat, darkMode }) {
  // Choose a ring / accent color based on the stat's color field
  const colorMap = {
    indigo: "from-indigo-500 to-indigo-600",
    blue: "from-blue-500 to-blue-600",
    emerald: "from-emerald-500 to-emerald-600",
    amber: "from-amber-400 to-amber-500",
  };

  const gradient = colorMap[stat.color] || "from-indigo-500 to-indigo-600";

  return (
    <div
      className={`rounded-2xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 ${
        darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"
      }`}
    >
      {/* Colored icon bubble */}
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-2xl shadow-lg flex-shrink-0`}>
        {stat.icon}
      </div>

      {/* Text */}
      <div>
        <p className={`text-sm font-medium ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
          {stat.label}
        </p>
        <p className="text-2xl font-bold mt-0.5">{stat.value}</p>
      </div>
    </div>
  );
}

export default StatsCard;
