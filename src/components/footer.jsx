import { FaInstagram, FaGithub, FaTwitter, FaWhatsapp, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">IWACU Arts</h3>
          <p className="footer-description">
            Connecting artists and collectors in a vibrant community of creativity and appreciation.
          </p>
        </div>
        <div className="footer-section">
          <h4 className="footer-subtitle">Follow Us</h4>
          <div className="footer-links">
            <a href="https://instagram.com/kennybruc_e" target="_blank" rel="noopener noreferrer" className="footer-link">
              <FaInstagram /> Instagram
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="footer-link">
              <FaWhatsapp /> WhatsApp
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">
              <FaGithub /> GitHub
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-link">
              <FaTwitter /> Twitter
            </a>
          </div>
        </div>
        <div className="footer-section">
          <h4 className="footer-subtitle">Quick Links</h4>
          <div className="footer-links">
            <a href="/gallery" className="footer-link">Gallery</a>
            <a href="/about" className="footer-link">About</a>
            <a href="/community" className="footer-link">Community</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copyright">
          <span>© 2026 IWACU Arts. All rights reserved.</span>
          <span>Created by NSHUTI Kenny Bruce and UWAYISHIMA Billy</span>
        </div>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="footer-button">
          <FaArrowUp /> Back to Top
        </button>
      </div>
    </footer>
  );
}