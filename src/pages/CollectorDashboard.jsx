import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaEye, FaWallet } from "react-icons/fa";
import API from "../api/api";

export default function CollectorDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    purchasedArtworks: 0,
    favoriteArtworks: 0,
    totalSpent: 0,
    wishlistItems: 0,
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
      purchasedArtworks: 3,
      favoriteArtworks: 8,
      totalSpent: 450.00,
      wishlistItems: 12,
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
          <FaShoppingCart />
          <h3>Purchased Artworks</h3>
          <p>{stats.purchasedArtworks}</p>
        </div>
        <div className="stat-card">
          <FaHeart />
          <h3>Favorite Artworks</h3>
          <p>{stats.favoriteArtworks}</p>
        </div>
        <div className="stat-card">
          <FaWallet />
          <h3>Total Spent</h3>
          <p>${stats.totalSpent}</p>
        </div>
        <div className="stat-card">
          <FaEye />
          <h3>Wishlist Items</h3>
          <p>{stats.wishlistItems}</p>
        </div>
      </div>
      <div className="actions">
        <button onClick={() => navigate("/gallery")}>Browse Gallery</button>
        <button onClick={() => navigate("/settings")}>Manage Profile</button>
      </div>
    </div>
  );
}