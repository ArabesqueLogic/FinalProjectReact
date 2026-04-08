import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./WonderDetailPage.css";

function WonderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [wonder, setWonder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchWonderDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://www.world-wonders-api.org/v0/wonders",
        );
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const allWonders = await response.json();
        const decodedId = decodeURIComponent(id);

        const foundWonder = allWonders.find((w) => {
          const urlName = (w.name || "")
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]/g, "");
          return urlName === decodedId || w.name === decodedId;
        });

        if (foundWonder) {
          setWonder(foundWonder);
          setSelectedImage(foundWonder.links?.images?.[0] || null);
        } else {
          setError("Wonder not found");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchWonderDetails();
  }, [id]);

  const formatBuildYear = (year) => {
    if (!year) return "Unknown";
    return year < 0 ? `${Math.abs(year)} BCE` : year;
  };

  const SkeletonLoader = () => (
    <div className="detail-skeleton">
      <div className="skeleton-header">
        <div className="skeleton-title shimmer"></div>
        <div className="skeleton-badge shimmer"></div>
      </div>
      <div className="skeleton-image shimmer"></div>
      <div className="skeleton-section">
        <div className="skeleton-section-title shimmer"></div>
        <div className="skeleton-grid">
          <div className="skeleton-card-item shimmer"></div>
          <div className="skeleton-card-item shimmer"></div>
          <div className="skeleton-card-item shimmer"></div>
        </div>
      </div>
      <div className="skeleton-section">
        <div className="skeleton-section-title shimmer"></div>
        <div className="skeleton-text-block shimmer"></div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="detail-page">
          <div className="container">
            <button
              className="back-button"
              onClick={() => navigate("/wonders")}
            >
              <i className="fas fa-arrow-left"></i> Back to Wonders
            </button>
            <SkeletonLoader />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !wonder) {
    return (
      <>
        <Navbar />
        <main className="detail-page">
          <div className="container">
            <button
              className="back-button"
              onClick={() => navigate("/wonders")}
            >
              <i className="fas fa-arrow-left"></i> Back to Wonders
            </button>
            <div className="error-container">
              <h2>Wonder Not Found</h2>
              <p>{error || "Unable to load wonder details"}</p>
              <button onClick={() => navigate("/wonders")}>
                Browse Wonders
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
      <main className="detail-page">
        <div className="container">
          <button className="back-button" onClick={() => navigate("/wonders")}>
            <i className="fas fa-arrow-left"></i> Back to Wonders
          </button>

          <div className="detail__wrapper">
            <div className="detail__header">
              <h1 className="detail__title">{wonder.name}</h1>
              <div className="detail__location">
                <i className="fas fa-map-marker-alt"></i> {wonder.location}
              </div>
            </div>

            <div className="detail__gallery">
              {wonder.links?.images && wonder.links.images.length > 0 ? (
                <>
                  <img
                    className="detail__main-image"
                    src={selectedImage || wonder.links.images[0]}
                    alt={wonder.name}
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/800x500?text=Image+Not+Available";
                    }}
                  />
                  {wonder.links.images.length > 1 && (
                    <div className="detail__thumbnails">
                      {wonder.links.images.map((img, idx) => (
                        <img
                          key={idx}
                          className={`thumbnail ${selectedImage === img ? "active" : ""}`}
                          src={img}
                          alt={`${wonder.name} view ${idx + 1}`}
                          onClick={() => setSelectedImage(img)}
                          onError={(e) => (e.target.style.display = "none")}
                        />
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="no-image">
                  <i className="fas fa-image fa-4x"></i>
                  <p>No images available</p>
                </div>
              )}
            </div>

            <div className="detail__info">
              <div className="info-section">
                <h2>Key Information</h2>
                <div className="info-grid">
                  <div className="info-card">
                    <i className="fas fa-calendar-alt"></i>
                    <div>
                      <strong>Built</strong>
                      <p>{formatBuildYear(wonder.build_year)}</p>
                    </div>
                  </div>
                  <div className="info-card">
                    <i className="fas fa-clock"></i>
                    <div>
                      <strong>Time Period</strong>
                      <p>{wonder.time_period || "Unknown"}</p>
                    </div>
                  </div>
                  <div className="info-card">
                    <i className="fas fa-globe"></i>
                    <div>
                      <strong>Location</strong>
                      <p>{wonder.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              {wonder.summary && (
                <div className="info-section">
                  <h2>Summary</h2>
                  <div className="description">
                    <p>{wonder.summary}</p>
                  </div>
                </div>
              )}

              {wonder.description && (
                <div className="info-section">
                  <h2>Description</h2>
                  <div className="description">
                    <p>{wonder.description}</p>
                  </div>
                </div>
              )}

              {(wonder.links?.wiki || wonder.links?.wikipedia) && (
                <div className="info-section">
                  <h2>Learn More</h2>
                  <div className="links">
                    <a
                      href={wonder.links?.wiki || wonder.links?.wikipedia}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="external-link"
                    >
                      <i className="fab fa-wikipedia-w"></i> Wikipedia
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default WonderDetailPage;
