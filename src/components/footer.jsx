import { FaInstagram, FaGithub, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center"}}>
        <a href="https://instagram.com/kennybruc_e" target="_blank" rel="noopener noreferrer" className="footer-link">
          <FaInstagram /> Instagram
        </a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-link">
          <FaGithub /> GitHub
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-link">
          <FaTwitter /> Twitter
        </a>
      </div>
      <span>© 2026 IWACU Arts. All rights reserved.</span>
      <span>Created by NSHUTI Kenny Bruce and UWAYISHIMA Billy</span>
      <button onClick={()=>window.scrollTo({top:0, behavior:"smooth"})} className="footer-button">
        Back to top
      </button>
    </footer>
  )
}