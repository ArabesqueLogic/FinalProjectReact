import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__row">
          <div className="footer__title">WORLD WONDERS LIBRARY</div>
          <ul className="footer__links">
            <li className="footer__link">
              <Link to="/">Home</Link>
            </li>
            <li className="footer__link">
              <Link to="/wonders">Wonders</Link>
            </li>
          </ul>
          <div className="footer__copyright">
            &copy; {new Date().getFullYear()} World Wonders Library
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
