import React from "react";
import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./ThemeContext";
import HomePage from "./pages/HomePage";
import WondersPage from "./pages/WondersPage";
import WonderDetailPage from "./pages/WonderDetailPage";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wonders" element={<WondersPage />} />
          <Route path="/wonder/:id" element={<WonderDetailPage />} />
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;
