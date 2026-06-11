import React, { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import ParticlesBackground from './components/ParticlesBackground';
import './App.css';

function MainAppContent() {
  const [showPreloader, setShowPreloader] = useState(false); // Temporarily disable preloader
  const [revealWebsite, setRevealWebsite] = useState(true); // Show website immediately
  const { theme, toggleTheme } = useTheme();
  // Dynamic circular favicon generator
  useEffect(() => {
    const img = new Image();
    img.src = '/sheik-salim-favicon.png';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      
      // Render as circle
      ctx.beginPath();
      ctx.arc(64, 64, 64, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      
      ctx.drawImage(img, 0, 0, 128, 128);
      
      let link = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.type = 'image/png';
      link.href = canvas.toDataURL('image/png');
    };
  }, []);

  // Global intersection observer for elements revealing on viewport entry
  useEffect(() => {
    if (!revealWebsite) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const revealElements = document.querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, [revealWebsite]);

  // Global card spotlight hover tracker
  useEffect(() => {
    if (!revealWebsite) return;

    const handleMouseMove = (e) => {
      const card = e.target.closest('.glass-panel');
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [revealWebsite]);

  return (
    <>
      {/* Preloader Animation Screen */}
      {showPreloader && (
        <Preloader
          onFadeStart={() => setRevealWebsite(true)}
          onComplete={() => setShowPreloader(false)}
        />
      )}

      {revealWebsite && (
        <div
          style={{
            opacity: 0,
            animation: 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        >
          {/* Sidebar Navigation */}
          <Sidebar />

          {/* Moving Particles Background */}
          <ParticlesBackground />

          {/* Floating Animated Blobs */}
          <div className="blob-container">
            <div className="blob blob-1" />
            <div className="blob blob-2" />
            <div className="blob blob-3" />
          </div>

          {/* Floating Theme Toggle */}
          <div
            style={{
              position: 'fixed',
              top: '1.5rem',
              right: '1.5rem',
              zIndex: 1000,
            }}
          >
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              style={{
                background: 'var(--bg-glass)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                padding: '0.75rem',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--shadow-md)',
                outline: 'none',
                width: '45px',
                height: '45px',
                transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease',
              }}
              className="hover-scale glass-panel"
            >
              {theme === 'dark' ? <Sun size={20} style={{ color: '#fbbf24' }} /> : <Moon size={20} style={{ color: '#6366f1' }} />}
            </button>
          </div>

          {/* Page Sections */}
          <main className="main-with-sidebar">
            <Hero />
            <About />
            <Gallery />
            <Projects />
            <Experience />
            <Contact />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <MainAppContent />
    </ThemeProvider>
  );
}

export default App;
