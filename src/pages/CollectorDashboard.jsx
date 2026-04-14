import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaEye, FaWallet } from "react-icons/fa";

export default function CollectorDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    purchasedArtworks: 0,
    favoriteArtworks: 0,
    totalSpent: 0,
    wishlistItems: 0,
  });

  // Mock data - replace with actual API calls
  useEffect(() => {
    // Fetch collector's data
    setStats({
      purchasedArtworks: 3,
      favoriteArtworks: 8,
      totalSpent: 450.00,
      wishlistItems: 12,
    });
  }, []);

  return (
    <div className="dashboard-container">
      <h1>Collector Dashboard</h1>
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