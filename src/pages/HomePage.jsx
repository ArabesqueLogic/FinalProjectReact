import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./HomePage.css";

function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [allWonders, setAllWonders] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(true);
  const searchBoxRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWonders = async () => {
      try {
        const response = await fetch(
          "https://www.world-wonders-api.org/v0/wonders",
        );
        if (response.ok) {
          const data = await response.json();
          setAllWonders(data);
        }
      } catch (err) {
        console.error("Error fetching wonders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchWonders();
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim()) {
      const filtered = allWonders.filter(
        (wonder) =>
          wonder.name?.toLowerCase().includes(value.toLowerCase()) ||
          wonder.location?.toLowerCase().includes(value.toLowerCase()) ||
          wonder.time_period?.toLowerCase().includes(value.toLowerCase()),
      );
      setSuggestions(filtered.slice(0, 8));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && searchTerm.trim()) {
      setShowSuggestions(false);
      navigate(`/wonders?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleSuggestionClick = (wonder) => {
    setSearchTerm(wonder.name);
    setShowSuggestions(false);
    const wonderSlug = wonder.name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");
    navigate(`/wonder/${wonderSlug}`);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const SuggestionSkeleton = () => (
    <div className="search-suggestions">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="suggestion-item skeleton-suggestion">
          <div className="suggestion-icon skeleton-shimmer"></div>
          <div className="suggestion-content">
            <div className="skeleton-text-short shimmer"></div>
            <div className="skeleton-text-tiny shimmer"></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <Navbar />
      <main className="homepage">
        <div className="hero">
          <div className="container">
            <div className="hero__wrapper">
              <div className="hero__content">
                <div className="search__wrapper">
                  <h1 className="search__title">DISCOVER WORLD WONDERS</h1>
                  <div className="search__box" ref={searchBoxRef}>
                    <input
                      className="search-bar"
                      type="text"
                      placeholder="Search wonders by name, location, or time period..."
                      value={searchTerm}
                      onChange={handleSearchChange}
                      onKeyPress={handleKeyPress}
                      onFocus={() =>
                        searchTerm.trim() && setShowSuggestions(true)
                      }
                    />
                    <i className="fa-solid fa-magnifying-glass"></i>

                    {loading && showSuggestions && <SuggestionSkeleton />}

                    {!loading && showSuggestions && suggestions.length > 0 && (
                      <div className="search-suggestions">
                        {suggestions.map((wonder, index) => (
                          <div
                            key={index}
                            className="suggestion-item"
                            onClick={() => handleSuggestionClick(wonder)}
                          >
                            <div className="suggestion-icon">
                              <i className="fas fa-landmark"></i>
                            </div>
                            <div className="suggestion-content">
                              <div className="suggestion-name">
                                {wonder.name}
                              </div>
                              <div className="suggestion-location">
                                <i className="fas fa-map-marker-alt"></i>{" "}
                                {wonder.location}
                              </div>
                            </div>
                            <div className="suggestion-arrow">
                              <i className="fas fa-arrow-right"></i>
                            </div>
                          </div>
                        ))}
                        <div className="suggestion-footer">
                          Press Enter to see all results
                        </div>
                      </div>
                    )}

                    {!loading &&
                      showSuggestions &&
                      searchTerm.trim() &&
                      suggestions.length === 0 && (
                        <div className="search-suggestions">
                          <div className="suggestion-item no-results">
                            <div className="suggestion-icon">
                              <i className="fas fa-search"></i>
                            </div>
                            <div className="suggestion-content">
                              <div className="suggestion-name">
                                No wonders found
                              </div>
                              <div className="suggestion-location">
                                Try "Great Wall", "Colosseum", or "Pyramid"
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                  </div>
                  <div className="search-hint">
                    <span>
                      ✨ Try: "Great Wall", "Colosseum", "Machu Picchu"
                    </span>
                  </div>
                </div>
              </div>
              <div className="hero__image">
                <img
                  className="hero__img"
                  src="https://cdn.contexttravel.com/image/upload/w_1500,q_60/v1661526757/blog/%207%20Wonders%20of%20the%20Modern%20World/7_wonders_christ.jpg"
                  alt="World wonders collage"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
