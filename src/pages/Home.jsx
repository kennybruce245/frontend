import artworks from "../data/artworks";

export default function Home() {

  // Get featured artworks
  const featuredArtworks = artworks.filter(art => art.featured);

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <div className="home-hero">
        <div className="hero-content-home">
          <h1 className="hero-title-home">IWACU Arts</h1>
          <p className="hero-subtitle-home">
            Where artists express creativity and collectors discover masterpieces. A Hub of creators and collectors for breathtaking work.
          </p>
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

    </div>
  );
}
