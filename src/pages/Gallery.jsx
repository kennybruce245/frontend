import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import artworks from "../data/artworks";

function Gallery() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArtist, setSelectedArtist] = useState("All");
  const [priceRange, setPriceRange] = useState(500);
  const [sortBy, setSortBy] = useState("newest");
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("iwacuCart");
    return stored ? JSON.parse(stored) : [];
  });

  const categories = ["All", "Painting", "Digital", "Sculpture"];
  const artists = ["All", ...new Set(artworks.map(art => art.artist))];
  
  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem("iwacuCart", JSON.stringify(items));
  };

  const handleAddToCart = (art) => {
    const exists = cartItems.some((item) => item.id === art.id);
    const nextItems = exists ? cartItems : [...cartItems, art];
    saveCart(nextItems);
    navigate(`/payment`);
  };

  const handleRemoveCartItem = (id) => {
    saveCart(cartItems.filter((item) => item.id !== id));
  };

  const filteredArtworks = selectedCategory === "All" 
    ? artworks 
    : artworks.filter(art => art.category === selectedCategory);

  const artistFiltered = selectedArtist === "All"
    ? filteredArtworks
    : filteredArtworks.filter(art => art.artist === selectedArtist);

  const priceFiltered = artistFiltered.filter((art) => Number(art.price.replace(/[^0-9]/g, "")) <= priceRange);

  const sortedArtworks = [...priceFiltered].sort((a, b) => {
    const aPrice = Number(a.price.replace(/[^0-9]/g, ""));
    const bPrice = Number(b.price.replace(/[^0-9]/g, ""));

    if (sortBy === "price-low") return aPrice - bPrice;
    if (sortBy === "price-high") return bPrice - aPrice;
    if (sortBy === "popular") return bPrice - aPrice;
    if (sortBy === "artist") return a.artist.localeCompare(b.artist);
    return b.id - a.id;
  });

  return (
    <div className="gallery-layout">
      <Sidebar 
        categories={categories} 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory}
        artists={artists}
        selectedArtist={selectedArtist}
        onSelectArtist={setSelectedArtist}
        cartItems={cartItems}
        onRemoveCartItem={handleRemoveCartItem}
        priceRange={priceRange}
        onPriceChange={setPriceRange}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />
      <div className="gallery-container">
        <div className="gallery-grid">
          {sortedArtworks.map((art) => (
            <div key={art.id} className="art-card">
              {art.featured && <div className="featured-badge">Featured</div>}
              <img src={art.imageUrl} alt={art.title} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '15px', marginBottom: '1rem', cursor: 'pointer' }} onClick={() => navigate(`/artwork/${art.id}`)} />
              <h3>{art.title}</h3>
              <p className="art-artist">{art.artist}</p>
              <p className="art-medium">{art.medium}</p>
              <p className="description">{art.description}</p>
              <div className="art-card-footer">
                <div className="art-card-info">
                  <span className="price">{art.price}</span>
                  <span className="category">{art.category}</span>
                </div>
                <button className="buy-now-btn" onClick={() => handleAddToCart(art)}>
                  <FaShoppingCart /> Buy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gallery;