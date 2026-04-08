import React from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav__container">
        <Link to="/" className="nav__title">
          WORLD WONDERS LIBRARY
        </Link>
        <div className="nav__right">
          <ul className="nav__link--list">
            <li className="nav__link">
              <Link to="/" className="nav__link--anchor">
                Home
              </Link>
            </li>
            <li className="nav__link">
              <Link to="/wonders" className="nav__link--anchor">
                All Wonders
              </Link>
            </li>
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
