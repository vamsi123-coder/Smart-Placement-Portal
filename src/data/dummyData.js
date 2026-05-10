// ─── Dummy Companies Data ────────────────────────────────────────────────────
// Each object represents one company card shown on the Dashboard.
export const companies = [
  {
    id: 1,
    name: "Google",
    role: "Software Engineer",
    package: "45 LPA",
    cgpa: 8.5,
    logo: "🔵",
  },
  {
    id: 2,
    name: "Microsoft",
    role: "Frontend Developer",
    package: "38 LPA",
    cgpa: 8.0,
    logo: "🟦",
  },
  {
    id: 3,
    name: "Amazon",
    role: "SDE – I",
    package: "32 LPA",
    cgpa: 7.5,
    logo: "🟠",
  },
  {
    id: 4,
    name: "Infosys",
    role: "Systems Engineer",
    package: "7 LPA",
    cgpa: 6.5,
    logo: "🟢",
  },
  {
    id: 5,
    name: "TCS",
    role: "Assistant Consultant",
    package: "9 LPA",
    cgpa: 6.0,
    logo: "🔷",
  },
  {
    id: 6,
    name: "Wipro",
    role: "Project Engineer",
    package: "6.5 LPA",
    cgpa: 6.0,
    logo: "🟣",
  },
  {
    id: 7,
    name: "Flipkart",
    role: "Backend Developer",
    package: "28 LPA",
    cgpa: 8.0,
    logo: "🟡",
  },
  {
    id: 8,
    name: "Zomato",
    role: "Full Stack Developer",
    package: "22 LPA",
    cgpa: 7.5,
    logo: "🔴",
  },
];

// ─── Placement Stats ─────────────────────────────────────────────────────────
// Numbers shown on the Dashboard stats cards.
export const stats = [
  { id: 1, label: "Total Companies", value: "48", icon: "🏢", color: "indigo" },
  { id: 2, label: "Applications Sent", value: "12", icon: "📨", color: "blue" },
  { id: 3, label: "Offers Received", value: "3", icon: "🎉", color: "emerald" },
  { id: 4, label: "Highest Package", value: "45 LPA", icon: "💰", color: "amber" },
];

// ─── Dummy User ───────────────────────────────────────────────────────────────
// Used to show the logged-in user's name on the dashboard.
export const dummyUser = {
  name: "Vedant Sharma",
  email: "vedant@college.edu",
  branch: "Computer Science",
  cgpa: 8.2,
};
