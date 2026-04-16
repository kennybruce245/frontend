import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaPaintBrush, FaEye, FaHeart, FaDollarSign } from "react-icons/fa";
import API from "../api/api";

export default function ArtistDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalArtworks: 0,
    totalViews: 0,
    totalLikes: 0,
    totalEarnings: 0,
  });

  useEffect(() => {
    const fetchUser = async () => {
      const userId = localStorage.getItem("userId");
      if (userId) {
        try {
          const response = await API.get(`/users/${userId}`);
          setUser(response.data);
        } catch (error) {
          console.error("Error fetching user:", error);
        }
      }
    };

    fetchUser();

    // Mock data - replace with actual API calls
    setStats({
      totalArtworks: 5,
      totalViews: 120,
      totalLikes: 45,
      totalEarnings: 250.00,
    });
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      {user && (
        <div className="user-info">
          <h2>Welcome, {user.name}!</h2>
          <p>Email: {user.email}</p>
          <p>Telephone: {user.telephone}</p>
          <p>ID Number: {user.idNumber}</p>
          <p>Role: {user.role}</p>
        </div>
      )}
      <div className="stats-grid">
        <div className="stat-card">
          <FaPaintBrush />
          <h3>Total Artworks</h3>
          <p>{stats.totalArtworks}</p>
        </div>
        <div className="stat-card">
          <FaEye />
          <h3>Total Views</h3>
          <p>{stats.totalViews}</p>
        </div>
        <div className="stat-card">
          <FaHeart />
          <h3>Total Likes</h3>
          <p>{stats.totalLikes}</p>
        </div>
        <div className="stat-card">
          <FaDollarSign />
          <h3>Total Earnings</h3>
          <p>${stats.totalEarnings}</p>
        </div>
      </div>
      <div className="actions">
        <button onClick={() => navigate("/upload")}>Upload New Artwork</button>
        <button onClick={() => navigate("/gallery")}>View Gallery</button>
      </div>
    </div>
  );
}