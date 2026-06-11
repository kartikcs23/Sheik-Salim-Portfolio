import React from 'react';
import { ArrowUp, Phone } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)', padding: '2.5rem 1.5rem', marginTop: '4rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>

        {/* Back to top icon */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="glass-panel hover-up-scale"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            border: '1px solid var(--border-color)',
            outline: 'none',
          }}
        >
          <ArrowUp size={18} />
        </button>

        {/* Branding & Text */}
        <div style={{
          textAlign: 'center',
          fontSize: '0.95rem',
          color: 'var(--text-secondary)',
          marginLeft: 'calc(280px / 2)' // Offset by half sidebar width to center in visible area
        }}>
          <span>© {new Date().getFullYear()} Sheik Salim Abdul Rahaman. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
