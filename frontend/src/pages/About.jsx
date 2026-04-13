import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaInstagram, FaDiscord, FaTwitter } from "react-icons/fa";

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="page page-center about-page">
      <div className="about-panel">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div className="about-header">
          <h2>About IWACU Arts</h2>
          <p>
            IWACU Arts is a digital art platform and community built for creators, collectors, and curious art lovers. Our mission is to connect talented artists from across Africa and around the world with an audience that appreciates authentic stories, bold visuals, and meaningful cultural experiences.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <h3>Who We Are</h3>
            <p>
              We are a small team of artists, designers, and developers who believe in celebrating creative voices through a polished, immersive gallery experience. IWACU Arts brings together original work, artist support, and community-driven discovery in one easy-to-use app.
            </p>
          </div>

          <div className="about-card">
            <h3>What We Do</h3>
            <p>
              We help artists show their work, collectors discover new pieces, and everyone explore the stories behind the art. Our platform supports uploads, payments, artwork details, and community interaction.
            </p>
          </div>

          <div className="about-card">
            <h3>Our Values</h3>
            <ul>
              <li>Creativity without borders</li>
              <li>Respect for artists and collectors</li>
              <li>Transparency and safe transactions</li>
              <li>Community-first growth</li>
            </ul>
          </div>
        </div>

        <div className="about-contact">
          <h3>Contact Us</h3>
          <div className="contact-item">
            <FaEnvelope />
            <span>hello@iwacuarts.com</span>
          </div>
          <div className="contact-item">
            <FaPhoneAlt />
            <span>+250 788 123 456</span>
          </div>
          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>Kigali, Rwanda</span>
          </div>
        </div>

        <div className="about-social">
          <h3>Stay Connected</h3>
          <div className="social-links">
            <a href="https://instagram.com/iwacuarts" target="_blank" rel="noreferrer">
              <FaInstagram /> Instagram
            </a>
            <a href="https://twitter.com/iwacuarts" target="_blank" rel="noreferrer">
              <FaTwitter /> Twitter
            </a>
            <a href="https://discord.gg/iwacuarts" target="_blank" rel="noreferrer">
              <FaDiscord /> Discord
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
