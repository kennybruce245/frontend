import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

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

  const artworks = [
    { id: 1, title: "Sunset Bliss", category: "Painting", artist: "Elena Rodriguez", price: "$150", medium: "Oil on Canvas", featured: true, description: "A vibrant painting capturing the essence of a serene sunset over the ocean.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 2, title: "Neon Dreams", category: "Digital", artist: "Marcus Chen", price: "$200", medium: "Digital Art", featured: true, description: "A futuristic digital art piece with glowing neon lights and abstract forms.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 3, title: "Urban Sculpture", category: "Sculpture", artist: "David Okonkwo", price: "$300", medium: "Mixed Media", featured: false, description: "A modern sculpture representing the chaos and beauty of city life.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 4, title: "Mystic Forest", category: "Painting", artist: "Elena Rodriguez", price: "$180", medium: "Acrylic", featured: false, description: "An enchanting forest scene with mystical creatures hidden in the trees.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 5, title: "Cyber Glow", category: "Digital", artist: "Marcus Chen", price: "$250", medium: "Digital 3D", featured: false, description: "A cyberpunk-inspired artwork with glowing circuits and high-tech elements.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 6, title: "Abstract Waves", category: "Painting", artist: "Sofia Petrov", price: "$120", medium: "Watercolor", featured: false, description: "Fluid abstract waves in blues and greens, evoking motion and tranquility.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 7, title: "Cosmic Voyage", category: "Digital", artist: "Marcus Chen", price: "$220", medium: "Digital Illustration", featured: true, description: "A journey through space with stars and galaxies in vibrant colors.", imageUrl: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 8, title: "Ethereal Landscape", category: "Painting", artist: "Elena Rodriguez", price: "$190", medium: "Oil Pastel", featured: false, description: "A dreamy landscape with floating elements and soft hues.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 9, title: "Geometric Harmony", category: "Digital", artist: "Sofia Petrov", price: "$160", medium: "Digital Vector", featured: false, description: "Intricate geometric patterns creating a sense of balance and order.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 10, title: "Wildlife Portrait", category: "Painting", artist: "David Okonkwo", price: "$210", medium: "Oil on Canvas", featured: false, description: "A detailed portrait of wildlife in their natural habitat.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 11, title: "Surreal Dreams", category: "Digital", artist: "Sofia Petrov", price: "$240", medium: "Digital Painting", featured: false, description: "Surreal elements blending reality with imagination.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 12, title: "Ocean Depths", category: "Painting", artist: "Elena Rodriguez", price: "$175", medium: "Acrylic", featured: false, description: "Exploring the mysterious depths of the ocean with vivid blues.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 13, title: "Golden Hour", category: "Painting", artist: "Marcus Chen", price: "$165", medium: "Oil on Canvas", featured: true, description: "Capturing the warm glow of late afternoon light over rolling hills.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 14, title: "Digital Eden", category: "Digital", artist: "Sofia Petrov", price: "$280", medium: "3D Rendering", featured: false, description: "A lush virtual paradise rendered with stunning detail and color.", imageUrl: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 15, title: "Marble Dreams", category: "Sculpture", artist: "David Okonkwo", price: "$350", medium: "Marble", featured: false, description: "A classical sculpture with contemporary interpretation and flowing forms.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 16, title: "Vibrant Chaos", category: "Painting", artist: "Elena Rodriguez", price: "$195", medium: "Mixed Media", featured: false, description: "Explosive colors collide in a controlled explosion of emotion and energy.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 17, title: "Chrome Reflection", category: "Digital", artist: "Marcus Chen", price: "$275", medium: "Digital Photography Manipulation", featured: false, description: "Futuristic chrome surfaces reflecting impossible geometries.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 18, title: "Minimalist Zen", category: "Painting", artist: "Sofia Petrov", price: "$140", medium: "Ink on Paper", featured: false, description: "Simple brushstrokes creating profound spatial and spiritual balance.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 19, title: "Quantum Flux", category: "Digital", artist: "David Okonkwo", price: "$290", medium: "Generative Art", featured: true, description: "Mesmerizing patterns generated by algorithmic creative processes.", imageUrl: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 20, title: "Botanical Wonder", category: "Painting", artist: "Elena Rodriguez", price: "$155", medium: "Gouache", featured: false, description: "A study of exotic plants rendered with meticulous detail and vibrant hues.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 21, title: "Glass Cathedral", category: "Sculpture", artist: "Sofia Petrov", price: "$320", medium: "Fused Glass", featured: false, description: "Layered glass creating light-refracting structures of breathtaking beauty.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 22, title: "Aurora Skies", category: "Digital", artist: "Marcus Chen", price: "$235", medium: "Digital Composite", featured: false, description: "Nordic lights dancing across an alien landscape rendered in ethereal colors.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 23, title: "Crystal Serenity", category: "Sculpture", artist: "David Okonkwo", price: "$380", medium: "Crystal Glass", featured: false, description: "A mesmerizing crystal sculpture that captures light in infinite reflections.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 24, title: "Digital Storm", category: "Digital", artist: "Marcus Chen", price: "$260", medium: "Digital Animation", featured: false, description: "A dynamic digital storm with lightning and turbulent energy flows.", imageUrl: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 25, title: "Mountain Majesty", category: "Painting", artist: "Elena Rodriguez", price: "$225", medium: "Oil on Canvas", featured: false, description: "Majestic mountain peaks painted with dramatic lighting and atmospheric depth.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 26, title: "Pixel Paradise", category: "Digital", artist: "Sofia Petrov", price: "$185", medium: "Pixel Art", featured: false, description: "A nostalgic pixel art paradise with retro gaming aesthetics.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 27, title: "Bronze Warrior", category: "Sculpture", artist: "David Okonkwo", price: "$450", medium: "Bronze", featured: true, description: "A powerful bronze warrior statue embodying strength and determination.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 28, title: "Neon Nights", category: "Digital", artist: "Marcus Chen", price: "$195", medium: "Digital Neon Art", featured: false, description: "Vibrant neon lights illuminating the darkness of urban nights.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 29, title: "Floral Symphony", category: "Painting", artist: "Elena Rodriguez", price: "$170", medium: "Watercolor", featured: false, description: "A delicate watercolor symphony of flowers in full bloom.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 30, title: "Code Canvas", category: "Digital", artist: "Sofia Petrov", price: "$210", medium: "Code Art", featured: false, description: "Beautiful art created through programming and algorithmic design.", imageUrl: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 31, title: "Stone Guardian", category: "Sculpture", artist: "David Okonkwo", price: "$420", medium: "Stone Carving", featured: false, description: "An ancient stone guardian carved with intricate tribal patterns.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 32, title: "Virtual Reality", category: "Digital", artist: "Marcus Chen", price: "$300", medium: "VR Art", featured: true, description: "Immersive virtual reality artwork that transcends traditional boundaries.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 33, title: "Autumn Whispers", category: "Painting", artist: "Elena Rodriguez", price: "$145", medium: "Acrylic on Canvas", featured: false, description: "The gentle whispers of autumn leaves in warm golden hues.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 34, title: "Data Streams", category: "Digital", artist: "Sofia Petrov", price: "$175", medium: "Data Visualization", featured: false, description: "Beautiful visualizations of data streams flowing through cyberspace.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 35, title: "Ceramic Dreams", category: "Sculpture", artist: "David Okonkwo", price: "$280", medium: "Ceramics", featured: false, description: "Handcrafted ceramic sculptures with organic flowing forms.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 36, title: "Cyberpunk City", category: "Digital", artist: "Marcus Chen", price: "$245", medium: "Digital Cityscape", featured: false, description: "A futuristic cyberpunk cityscape with neon lights and flying vehicles.", imageUrl: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 37, title: "Desert Mirage", category: "Painting", artist: "Elena Rodriguez", price: "$200", medium: "Oil on Canvas", featured: false, description: "A shimmering desert mirage with golden sands and distant oasis.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 38, title: "Algorithmic Beauty", category: "Digital", artist: "Sofia Petrov", price: "$190", medium: "Algorithmic Art", featured: false, description: "Beauty emerging from mathematical algorithms and computational processes.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 39, title: "Wood Spirit", category: "Sculpture", artist: "David Okonkwo", price: "$340", medium: "Wood Carving", featured: false, description: "A mystical wood spirit carved from ancient oak with natural grain patterns.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 40, title: "Digital Phoenix", category: "Digital", artist: "Marcus Chen", price: "$270", medium: "Digital Animation", featured: true, description: "A majestic phoenix rising from digital ashes in spectacular flames.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 41, title: "Spring Awakening", category: "Painting", artist: "Elena Rodriguez", price: "$160", medium: "Pastel on Paper", featured: false, description: "The vibrant awakening of spring with blossoming flowers and new life.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
    { id: 42, title: "Quantum Dreams", category: "Digital", artist: "Sofia Petrov", price: "$320", medium: "Quantum Art", featured: false, description: "Art inspired by quantum physics with particles and wave functions.", imageUrl: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  ];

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