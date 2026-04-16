import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    localStorage.removeItem('userProfile');
    localStorage.removeItem('email');
    localStorage.removeItem('userRole');
    localStorage.removeItem('rememberMe');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <h2 className="nav-brand">IWACU Arts</h2>

      <div className="nav-main">
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
        <NavLink to="/gallery" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Gallery</NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
        <NavLink to="/community" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Community</NavLink>
        {isLoggedIn && (
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Dashboard</NavLink>
        )}

        <div className="nav-auth">
          {!isLoggedIn ? (
            <>
              <NavLink to="/register" className={() => "nav-button register-btn"}>Get Started</NavLink>
            </>
          ) : (
            <>
              <span className="nav-username">
                {localStorage.getItem('username')}
              </span>
              <button onClick={handleLogout} className="nav-button logout-btn">
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}