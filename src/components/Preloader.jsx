import React, { useEffect, useState } from 'react';

export const Preloader = ({ onFadeStart, onComplete }) => {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Wait for the letter reveal animation to complete fully (approx 1.0s)
    // and hold it settled for 250ms before fading out.
    const timer = setTimeout(() => {
      setIsFadingOut(true);
      if (onFadeStart) onFadeStart();
    }, 1250);

    return () => clearTimeout(timer);
  }, [onFadeStart]);

  // Trigger onComplete after the CSS fade-out finishes
  useEffect(() => {
    if (isFadingOut) {
      const timer = setTimeout(() => {
        onComplete();
      }, 400); // matches CSS transition duration
      return () => clearTimeout(timer);
    }
  }, [isFadingOut, onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--bg-primary)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2rem',
        opacity: isFadingOut ? 0 : 1,
        transition: 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: isFadingOut ? 'none' : 'auto',
      }}
    >
      {/* Brand Monogram */}
      <div
        style={{
          display: 'flex',
          fontSize: 'clamp(3.5rem, 9vw, 6rem)',
          fontWeight: 800,
          fontFamily: 'var(--font-heading)',
          letterSpacing: '0.15em',
          color: 'var(--text-primary)',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {['S', 'H', 'E', 'I', 'K', ' ', 'S', 'A', 'L', 'I', 'M'].map((char, index) => {
          if (char === ' ') {
            return <span key={index} style={{ width: '0.5em' }} />;
          }
          return (
            <span
              key={index}
              style={{
                color: index >= 6 ? 'var(--accent-primary)' : 'inherit',
                opacity: 0,
                transform: 'translateY(24px)',
                animation: 'preloader-letter-reveal 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
                animationDelay: `${index * 0.05}s`,
                display: 'inline-block',
              }}
            >
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default Preloader;
