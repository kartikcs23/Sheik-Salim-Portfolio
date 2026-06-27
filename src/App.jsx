import React, { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Sun, Moon, Menu, X } from 'lucide-react';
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
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

      {/*
        FIXED CONTROLS — rendered at React fragment ROOT level, completely
        outside any CSS-animated or transformed parent element.
        This is critical: CSS animations/transforms create a new stacking
        context which BREAKS position:fixed on iOS Safari and many Android
        browsers, causing the button to scroll with the page.
        By placing them here (outside any animated wrapper), they stay
        perfectly pinned at the same position during all scroll events.
      */}
      {revealWebsite && (
        <>
          {/* Mobile Hamburger Menu — fixed top-left */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle Navigation"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Theme Toggle — fixed top-right */}
          <div className="theme-toggle-btn">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="hover-scale glass-panel"
            >
              {theme === 'dark' ? <Sun size={20} style={{ color: '#fbbf24' }} /> : <Moon size={20} style={{ color: '#6366f1' }} />}
            </button>
          </div>
        </>
      )}

      {revealWebsite && (
        <div
          style={{
            opacity: 0,
            animation: 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
          }}
        >
          {/* Sidebar Navigation — receives open state from above */}
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          {/* Moving Particles Background */}
          <ParticlesBackground />

          {/* Floating Animated Blobs */}
          <div className="blob-container">
            <div className="blob blob-1" />
            <div className="blob blob-2" />
            <div className="blob blob-3" />
          </div>

          {/* Page Sections */}
          <main className="main-with-sidebar fixed-controls-offset">
            <Hero />
            <About />
            <Gallery />
            <Projects />
            <Experience />
            <Contact />
            <Footer />
          </main>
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
