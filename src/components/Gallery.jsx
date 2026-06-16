import React from 'react';

export const Gallery = () => {
  // Sheik Salim's 9 WhatsApp images from public folder
  const images = [
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.14 AM.jpeg',
      alt: 'Sheik Salim - Professional moment 1'
    },
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.15 AM (1).jpeg',
      alt: 'Sheik Salim - Professional moment 2'
    },
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.15 AM.jpeg',
      alt: 'Sheik Salim - Professional moment 3'
    },
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.16 AM (1).jpeg',
      alt: 'Sheik Salim - Professional moment 4'
    },
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.16 AM (3).jpeg',
      alt: 'Sheik Salim - Professional moment 5'
    },
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.16 AM.jpeg',
      alt: 'Sheik Salim - Professional moment 6'
    },
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.17 AM (1).jpeg',
      alt: 'Sheik Salim - Professional moment 7'
    },
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.17 AM (2).jpeg',
      alt: 'Sheik Salim - Professional moment 8'
    },
    {
      src: '/WhatsApp Image 2026-06-16 at 10.44.18 AM.jpeg',
      alt: 'Sheik Salim - Professional moment 9'
    },
  ];

  return (
    <section id="gallery" style={{ padding: '4rem 1.5rem', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          fontWeight: '600', 
          color: 'var(--text-primary)', 
          marginBottom: '3rem',
          textAlign: 'center'
        }}>
          Image Gallery
        </h2>
        
        <div className="gallery-grid">
          {images.map((image, index) => (
            <div 
              key={index}
              className="gallery-item glass-panel"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;