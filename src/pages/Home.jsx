import { useNavigate } from "react-router-dom";
import artworks from "../data/artworks";

export default function Home() {
  const navigate = useNavigate();

  // Get featured artworks
  const featuredArtworks = artworks.filter(art => art.featured);

  const handleArtworkClick = (artId) => {
    navigate(`/artwork/${artId}`);
  };

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <div className="home-hero">
        <div className="hero-content-home">
          <h1 className="hero-title-home">IWACU Arts</h1>
          <p className="hero-subtitle-home">
            Where artists express creativity and collectors discover masterpieces. A Hub of creators and collectors for breathtaking work.
          </p>
          <div className="home-hero-buttons">
            <button
              onClick={() => navigate("/register")}
              className="hero-btn-home primary"
            >
              Get Started
            </button>
            <button
              onClick={() => navigate("/gallery")}
              className="hero-btn-home secondary"
            >
              Browse Art
            </button>
          </div>
        </div>
      </div>

      <div className="home-background-art">
        {featuredArtworks.slice(0, 5).map((art, idx) => {
          const positions = [
            { top: "10%", left: "6%", size: "180px", delay: "0s", duration: "32s" },
            { top: "15%", left: "75%", size: "180px", delay: "4s", duration: "28s" },
            { top: "45%", left: "10%", size: "200px", delay: "2s", duration: "36s" },
            { top: "55%", left: "72%", size: "160px", delay: "6s", duration: "30s" },
            { top: "75%", left: "40%", size: "220px", delay: "8s", duration: "34s" },
          ];
          const position = positions[idx] || positions[0];

          return (
            <div
              key={`bg-art-${art.id}`}
              className="bg-art-card"
              style={{
                top: position.top,
                left: position.left,
                width: position.size,
                height: position.size,
                animationDelay: position.delay,
                animationDuration: position.duration,
                backgroundImage: `url(${art.imageUrl})`,
              }}
              aria-hidden="true"
            />
          );
        })}
      </div>

      {/* CTA Section */}
      <div className="home-cta-section">
        <h2>Join the Creative Revolution</h2>
        <p>Upload your artwork or start collecting today</p>
        <div className="home-cta-buttons">
          <button className="cta-btn upload-cta" onClick={() => navigate("/upload")}>
            Upload Art
          </button>
          <button className="cta-btn gallery-cta" onClick={() => navigate("/gallery")}>
            Browse Gallery
          </button>
        </div>
      </div>
    </div>
  );
}
