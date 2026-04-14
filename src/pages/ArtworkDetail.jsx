import React from "react";
import { useParams } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import artworks from "../data/artworks";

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