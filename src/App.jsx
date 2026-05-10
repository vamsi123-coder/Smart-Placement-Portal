import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

// App.jsx – root component
// darkMode state is stored here so both pages share the same theme
function App() {
  // darkMode: true = dark theme, false = light theme
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        {/* "/" redirects to "/login" */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login Page – pass darkMode props so it can toggle the theme */}
        <Route
          path="/login"
          element={<LoginPage darkMode={darkMode} setDarkMode={setDarkMode} />}
        />

        {/* Dashboard Page – shown after clicking Login */}
        <Route
          path="/dashboard"
          element={<DashboardPage darkMode={darkMode} setDarkMode={setDarkMode} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
