import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaUsers, FaGlobe, FaShareAlt, FaDiscord, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Community() {
  const navigate = useNavigate();

  return (
    <div className="page page-center about-page">
      <div className="about-panel">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div className="about-header">
          <h2>IWACU Arts Community</h2>
          <p>
            Join the IWACU Arts community to connect with fellow creators, collectors, and art enthusiasts. Our community spaces are built for sharing inspiration, asking questions, and staying updated on new drops and events.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <h3><FaUsers /> Community Groups</h3>
            <p>
              Participate in artist showcases, artwork discussions, and member-led challenges. We welcome everyone who loves art and creative culture.
            </p>
          </div>

          <div className="about-card">
            <h3><FaGlobe /> Global Reach</h3>
            <p>
              Our platform connects regional artists and collectors with an international audience. Learn, support, and discover new voices from around the world.
            </p>
          </div>

          <div className="about-card">
            <h3><FaShareAlt /> Community Support</h3>
            <p>
              Ask questions, get help with listing artwork, or find technical support through our public channels and social communities.
            </p>
          </div>
        </div>

        <div className="about-social">
          <h3>Community Links</h3>
          <div className="social-links">
            <a href="https://discord.gg/iwacuarts" target="_blank" rel="noreferrer">
              <FaDiscord /> Discord Server
            </a>
            <a href="https://instagram.com/iwacuarts" target="_blank" rel="noreferrer">
              <FaInstagram /> Instagram
            </a>
            <a href="https://twitter.com/iwacuarts" target="_blank" rel="noreferrer">
              <FaTwitter /> Twitter
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
