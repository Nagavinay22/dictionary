import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Search from "./components/Search";
import ResultPage from "./components/ResultPage";
import RecentSearches from "./components/RecentSearches";
import Favorites from "./components/Favorites";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  return (
    <Router>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Routes>
        <Route path="/" element={<Search/>} />
        <Route path="/result/:word" element={<ResultPage />} />
      </Routes>
      <RecentSearches />
      <Favorites />
    </Router>
  );
}

export default App;