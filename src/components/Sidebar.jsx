import { FaCog, FaSignOutAlt, FaHeart, FaClock, FaFire, FaDollarSign, FaSortAmountDown, FaUpload, FaCartPlus, FaShoppingCart, FaTrash, FaPalette } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ categories, selectedCategory, onSelectCategory, artists, selectedArtist, onSelectArtist, cartItems, onRemoveCartItem, priceRange, onPriceChange, sortBy, onSortChange }) {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'Artist';
  const profileImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80";

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    navigate('/');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-profile">
        <img src={profileImage} alt="Profile" className="profile-image" />
        <div className="profile-info">
          <h3>{username}</h3>
          <span className="profile-badge">Collector</span>
        </div>
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-stats">
        <div className="stat-item">
          <FaHeart />
          <span>Wishlist</span>
          <strong>{cartItems.length}</strong>
        </div>
        <div className="stat-item">
          <FaClock />
          <span>Recent</span>
          <strong>5</strong>
        </div>
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section cart-section">
        <h4><FaCartPlus /> Shopping Cart</h4>
        {cartItems.length === 0 ? (
          <p className="empty-cart">No items added yet.</p>
        ) : (
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <span>{item.title}</span>
                  <strong>{item.price}</strong>
                </div>
                <button className="cart-remove-btn" onClick={() => onRemoveCartItem(item.id)}>
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        )}
        {cartItems.length > 0 && (
          <button className="sidebar-btn checkout-btn" onClick={() => navigate('/payment')}>
            <FaShoppingCart /> Checkout
          </button>
        )}
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        <h4>Categories</h4>
        <div className="category-list">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        <h4><FaPalette /> Artists</h4>
        <div className="artist-list">
          {artists.map((artist) => (
            <button
              key={artist}
              className={`artist-btn ${selectedArtist === artist ? 'active' : ''}`}
              onClick={() => onSelectArtist(artist)}
            >
              {artist}
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        <h4><FaDollarSign /> Price Range</h4>
        <input
          type="range"
          min="0"
          max="500"
          value={priceRange}
          onChange={(e) => onPriceChange(e.target.value)}
          className="price-slider"
        />
        <div className="price-display">
          <span>$0</span>
          <span className="price-value">${priceRange}</span>
        </div>
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        <h4><FaSortAmountDown /> Sort By</h4>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="sort-select"
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="artist">By Artist</option>
          <option value="trending">Trending</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      <div className="sidebar-divider"></div>

      <div className="sidebar-section">
        <h4><FaFire /> Trending Now</h4>
        <div className="trending-list">
          <button className="trending-btn">Abstract Waves</button>
          <button className="trending-btn">Neon Dreams</button>
          <button className="trending-btn">Ocean Depth</button>
        </div>
      </div>

      <div className="sidebar-actions">
        <button className="sidebar-btn settings-btn" onClick={() => navigate('/settings')} title="Settings">
          <FaCog /> Settings
        </button>
        <button className="sidebar-btn upload-btn" onClick={() => navigate('/upload')} title="Upload Art">
          <FaUpload /> Upload Art
        </button>
        <button className="sidebar-btn logout-btn" onClick={handleLogout} title="Logout">
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
}
