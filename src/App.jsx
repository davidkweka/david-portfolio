import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PortfolioSections from "./components/PortfolioSections";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[#F4F2F2] text-[#1D2128] transition-colors duration-300 dark:bg-[#1D2128] dark:text-[#F4F2F2]">
      <Navbar
        darkMode={darkMode}
        toggleTheme={() => setDarkMode((prev) => !prev)}
      />

      <Hero />

      <PortfolioSections />
    </div>
  );
}
