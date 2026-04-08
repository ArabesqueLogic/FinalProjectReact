import React from "react";
import { useTheme } from "../ThemeContext";
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      <div className="theme-toggle__slider">
        {isDarkMode ? (
          <i className="fa-solid fa-sun"></i>
        ) : (
          <i className="fa-solid fa-moon"></i>
        )}
      </div>
      <span className="theme-toggle__text">
        {isDarkMode ? "Light" : "Dark"}
      </span>
    </button>
  );
};

export default ThemeToggle;
