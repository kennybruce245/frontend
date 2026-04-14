import { NavLink } from "react-router-dom";

export default function Navbar() {
  const isLoggedIn = localStorage.getItem('loggedIn') === 'true';

  return (
    <nav className="navbar">
      <h2 className="nav-brand">IWACU Arts</h2>

      <div style={{ display: "flex", gap: "1.5rem" }}>
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
        <NavLink to="/gallery" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Gallery</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
        <NavLink to="/community" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Community</NavLink>
        {isLoggedIn && (
          <>
            <NavLink to="/artist-dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Artist Dashboard</NavLink>
            <NavLink to="/collector-dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Collector Dashboard</NavLink>
          </>
        )}
        {!isLoggedIn && (
          <>
            <NavLink to="/register" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Register</NavLink>
            <NavLink to="/login" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Login</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}