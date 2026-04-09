import React from "react";
import { useParams } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

const artworks = [
  { id: 1, title: "Sunset Bliss", category: "Painting", price: "$150", description: "A vibrant painting capturing the essence of a serene sunset over the ocean.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 2, title: "Neon Dreams", category: "Digital", price: "$200", description: "A futuristic digital art piece with glowing neon lights and abstract forms.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 3, title: "Urban Sculpture", category: "Sculpture", price: "$300", description: "A modern sculpture representing the chaos and beauty of city life.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 4, title: "Mystic Forest", category: "Painting", price: "$180", description: "An enchanting forest scene with mystical creatures hidden in the trees.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 5, title: "Cyber Glow", category: "Digital", price: "$250", description: "A cyberpunk-inspired artwork with glowing circuits and high-tech elements.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 6, title: "Abstract Waves", category: "Painting", price: "$120", description: "Fluid abstract waves in blues and greens, evoking motion and tranquility.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 7, title: "Cosmic Voyage", category: "Digital", price: "$220", description: "A journey through space with stars and galaxies in vibrant colors.", imageUrl: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 8, title: "Ethereal Landscape", category: "Painting", price: "$190", description: "A dreamy landscape with floating elements and soft hues.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 9, title: "Geometric Harmony", category: "Digital", price: "$160", description: "Intricate geometric patterns creating a sense of balance and order.", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 10, title: "Wildlife Portrait", category: "Painting", price: "$210", description: "A detailed portrait of wildlife in their natural habitat.", imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 11, title: "Surreal Dreams", category: "Digital", price: "$240", description: "Surreal elements blending reality with imagination.", imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
  { id: 12, title: "Ocean Depths", category: "Painting", price: "$175", description: "Exploring the mysterious depths of the ocean with vivid blues.", imageUrl: "https://images.unsplash.com/photo-1578321272176-b7bbc0679853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80" },
];

export default function ArtworkDetail() {
  const { id } = useParams();
  const art = artworks.find(a => a.id === parseInt(id));
  const imgRef = React.useRef(null);

  const handleImageFullscreen = () => {
    if (imgRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        imgRef.current.requestFullscreen().catch(err => {
          alert(`Error attempting to enable fullscreen: ${err.message}`);
        });
      }
    }
  };

  if (!art) {
    return <div className="page">Artwork not found</div>;
  }

  return (
    <div className="page" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: '2rem', gap: '1.5rem' }}>
      <img ref={imgRef} src={art.imageUrl} alt={art.title} style={{ maxWidth: '90%', maxHeight: '70vh', objectFit: 'contain', cursor: 'pointer' }} onClick={handleImageFullscreen} />
      <button onClick={handleImageFullscreen} className="primary-btn">
        {document.fullscreenElement ? 'Exit Fullscreen' : 'Fullscreen Painting'}
      </button>
      <h1 style={{ margin: '0.5rem 0' }}>{art.title}</h1>
      <p className="description" style={{ maxWidth: '600px', textAlign: 'center' }}>{art.description}</p>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <p style={{ fontSize: '2rem', color: '#6bb6ff', fontWeight: 'bold', margin: 0 }}>{art.price}</p>
        <span style={{ background: 'rgba(74, 144, 226, 0.2)', padding: '0.5rem 1rem', borderRadius: '20px', color: '#4a90e2', fontWeight: '600', textTransform: 'uppercase', fontSize: '0.85rem' }}>{art.category}</span>
      </div>
      <button className="buy-now-btn-large" onClick={() => alert(`Added "${art.title}" to cart!`)}>
        <FaShoppingCart /> Buy Now - {art.price}
      </button>
    </div>
  );
}