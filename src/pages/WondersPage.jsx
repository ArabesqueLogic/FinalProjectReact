import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./WondersPage.css";

function WondersPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [wonders, setWonders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const wondersPerPage = 14;

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchQuery = params.get("search");
    if (searchQuery) {
      setSearchTerm(searchQuery);
      setCurrentPage(1);
    }
  }, [location]);

  useEffect(() => {
    const fetchWonders = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://www.world-wonders-api.org/v0/wonders",
        );
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setWonders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchWonders();
  }, []);

  const filteredWonders = wonders.filter(
    (wonder) =>
      (wonder.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (wonder.location || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      (wonder.time_period || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
  );

  const totalWonders = filteredWonders.length;
  const totalPages = Math.ceil(totalWonders / wondersPerPage);
  const indexOfLastWonder = currentPage * wondersPerPage;
  const indexOfFirstWonder = indexOfLastWonder - wondersPerPage;
  const currentWonders = filteredWonders.slice(
    indexOfFirstWonder,
    indexOfLastWonder,
  );

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage + 1 < maxPagesToShow) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    return pageNumbers;
  };

  const SkeletonCard = () => (
    <div className="skeleton-card">
      <div className="skeleton-image shimmer"></div>
      <div className="skeleton-description">
        <div className="skeleton-title shimmer"></div>
        <div className="skeleton-text shimmer"></div>
        <div className="skeleton-text shimmer"></div>
        <div className="skeleton-text shimmer"></div>
        <div className="skeleton-button shimmer"></div>
      </div>
    </div>
  );

  if (error) {
    return (
      <>
        <Navbar />
        <main className="wonders-page">
          <div className="container">
            <div className="error-container">
              <h2>Unable to Load Wonders</h2>
              <p>{error}</p>
              <button onClick={() => window.location.reload()}>
                Try Again
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="wonders-page">
        <div className="container">
          <div className="wonders-header">
            <div className="wonders-title-section">
              <h1 className="wonders-title">All Wonders</h1>
              {!loading && (
                <span className="wonders-count">({totalWonders} wonders)</span>
              )}
            </div>
            <input
              type="text"
              placeholder="Search wonders..."
              className="wonders-search"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              disabled={loading}
            />
          </div>

          {searchTerm && !loading && (
            <div className="search-results-message">
              <i className="fas fa-search"></i>
              Showing results for: <strong>"{searchTerm}"</strong>
              <span className="results-count">({totalWonders} found)</span>
              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                Clear <i className="fas fa-times"></i>
              </button>
            </div>
          )}

          {loading ? (
            <div className="wonders__grid">
              {[...Array(14)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <>
              <div className="wonders__grid">
                {currentWonders.map((wonder, index) => {
                  const wonderSlug = wonder.name
                    .toLowerCase()
                    .replace(/\s+/g, "-")
                    .replace(/[^\w-]/g, "");
                  return (
                    <Link
                      to={`/wonder/${wonderSlug}`}
                      key={index}
                      className="wonder-card-link"
                    >
                      <div className="wonder-card">
                        <div className="wonder-card__image">
                          <img
                            src={
                              wonder.links?.images?.[0] ||
                              "https://via.placeholder.com/300x200?text=No+Image"
                            }
                            alt={wonder.name}
                            onError={(e) => {
                              e.target.src =
                                "https://via.placeholder.com/300x200?text=Image+Not+Found";
                            }}
                          />
                        </div>
                        <div className="wonder-card__info">
                          <h3>{wonder.name}</h3>
                          <p className="location">
                            <i className="fas fa-map-marker-alt"></i>{" "}
                            {wonder.location}
                          </p>
                          <p className="build-year">
                            Built:{" "}
                            {wonder.build_year < 0
                              ? `${Math.abs(wonder.build_year)} BCE`
                              : wonder.build_year}
                          </p>
                          <p className="time-period">{wonder.time_period}</p>
                          <span className="view-details">
                            View Details <i className="fas fa-arrow-right"></i>
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <i className="fas fa-chevron-left"></i> Previous
                  </button>
                  <div className="pagination-numbers">
                    {getPageNumbers().map((number) => (
                      <button
                        key={number}
                        onClick={() => paginate(number)}
                        className={currentPage === number ? "active" : ""}
                      >
                        {number}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              )}

              {!loading && currentWonders.length === 0 && (
                <div className="no-results">
                  <i className="fas fa-search fa-3x"></i>
                  <h3>No wonders found</h3>
                  <p>Try searching with different keywords</p>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default WondersPage;
