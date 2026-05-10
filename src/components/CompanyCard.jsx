import { useState } from "react";

// CompanyCard – shows one company's info and an Apply button
function CompanyCard({ company, darkMode }) {
  // Track whether the student has clicked "Apply"
  const [applied, setApplied] = useState(false);

  return (
    <div
      className={`rounded-2xl p-5 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4 ${
        darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"
      }`}
    >
      {/* ── Header: Logo + Company Name ── */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-2xl shadow-inner">
          {company.logo}
        </div>
        <div>
          <h3 className="font-bold text-lg leading-tight">{company.name}</h3>
          <p className={`text-sm ${darkMode ? "text-indigo-400" : "text-indigo-600"} font-medium`}>
            {company.role}
          </p>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className={`h-px ${darkMode ? "bg-gray-700" : "bg-gray-100"}`} />

      {/* ── Details: Package & Eligibility ── */}
      <div className="flex justify-between text-sm">
        <div>
          <p className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}>Package</p>
          <p className="font-semibold text-emerald-500 text-base">{company.package}</p>
        </div>
        <div className="text-right">
          <p className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}>Min. CGPA</p>
          <p className="font-semibold text-base">{company.cgpa}</p>
        </div>
      </div>

      {/* ── Apply Button ──
           Once clicked, changes to "Applied ✓" and turns green.
           setApplied(true) is called on first click. */}
      <button
        onClick={() => setApplied(true)}
        disabled={applied}
        className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
          applied
            ? "bg-emerald-500 text-white cursor-not-allowed opacity-80"
            : "bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 hover:shadow-lg active:scale-95"
        }`}
      >
        {applied ? "✓ Applied" : "Apply Now"}
      </button>
    </div>
  );
}

export default CompanyCard;
