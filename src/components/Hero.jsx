import React, { useState, useEffect } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import sheikSalimImg from '../assets/sheik salim.png';

const GithubIcon = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 20 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="m16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Hero = () => {
  const words = ['Executive Director', 'Cyber Security Expert', 'Technology Leader'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('Executive Director');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentWord = words[currentWordIndex];

    if (!isDeleting && displayText === currentWord) {
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    } else if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
      }, 100);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentWordIndex]);

  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '60px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem', width: '100%', alignItems: 'center' }} className="hero-grid">
        {/* Hero Content Left */}
        <div
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'left' }}
        >
          <h1
            className="hero-animate hero-delay-2"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              lineHeight: 1.1,
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)',
            }}
          >
            <span className="gradient-text">Sheik Salim Abdul Rahaman</span>
          </h1>

          <div
            className="hero-animate hero-delay-3"
            style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
              color: 'var(--text-primary)',
              fontWeight: 600,
              marginTop: '0.5rem',
              marginBottom: '0.5rem',
              minHeight: '3.2rem', // More breathing room
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ display: 'block', lineHeight: '1.4' }}>
              I am a{' '}
              <div 
                style={{ 
                  color: 'var(--accent-primary)',
                  display: 'inline-block',
                  minWidth: '280px', // More space for longer text
                  verticalAlign: 'baseline'
                }}
              >
                {displayText}
                <span className="typewriter-cursor">|</span>
              </div>
            </div>
          </div>

          <p
            className="hero-animate hero-delay-4"
            style={{
              fontSize: '1.15rem',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              lineHeight: 1.7,
              marginTop: '0.5rem',
            }}
          >
            Executive Director at Techproxima, Dubai. Technology leader and cyber security expert with nearly 20 years of experience in IT. Specializing in digital transformation, healthcare and education solutions, and advanced cyber security protocols.
          </p>

          {/* Social Links */}
          <div className="hero-animate hero-delay-5" style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            {[
              { icon: <LinkedinIcon size={20} />, href: 'http://www.linkedin.com/in/sheik-salim-abdul-rahaman-008b5a13', label: 'Linkedin' },
              { icon: <InstagramIcon size={20} />, href: 'https://www.instagram.com/sheiksalim01', label: 'Instagram' },
              { icon: <Mail size={20} />, href: 'mailto:director@techproxima.com', label: 'Email' },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="glass-panel social-link-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '45px',
                  height: '45px',
                  borderRadius: '50%',
                  color: 'var(--text-primary)',
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hero-animate hero-delay-6" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem' }}>
            <a href="#projects" className="glow-btn">
              View Ventures
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="glass-panel hover-scale"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.8rem 1.8rem',
                borderRadius: '9999px',
                fontWeight: 600,
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
              }}
            >
              Let's Connect
            </a>
          </div>
        </div>

        {/* Hero Interactive Visualization Right */}
        <div
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}
          className="hero-graphics"
        >
          {/* Back light glow circle */}
          <div
            style={{
              position: 'absolute',
              width: '90%',
              height: '90%',
              background: 'var(--accent-gradient)',
              filter: 'blur(50px)',
              opacity: 0.15,
              zIndex: -1,
              borderRadius: '50%',
              animation: 'float 10s infinite alternate ease-in-out',
            }}
          />

          {/* Profile image wrapper (for drop-shadow) */}
          <div className="profile-image-wrapper">
            {/* Profile image card (with clip-path and border) */}
            <div
              className="profile-image-card"
              style={{
                width: 'min(420px, 85vw)',
                height: 'min(420px, 85vw)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={sheikSalimImg}
                alt="Sheik Salim Abdul Rahaman"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes morphing {
          0% {
            border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          }
          100% {
            border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
          }
        }
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
        .typewriter-cursor {
          animation: blink 0.75s step-end infinite;
          font-weight: 300;
          margin-left: 1px;
          display: inline;
          vertical-align: baseline;
          line-height: inherit;
          position: relative;
          top: 0;
        }
        .social-link-btn {
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, border-color 0.2s ease;
        }
        .social-link-btn:hover {
          transform: translateY(-4px) scale(1.1) !important;
          background-color: var(--bg-glass-hover) !important;
          border-color: var(--border-focus) !important;
        }
        .social-link-btn:active {
          transform: scale(0.95) !important;
        }
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
            text-align: center;
          }
          .hero-grid > div {
            text-align: center !important;
            align-items: center !important;
          }
          .hero-graphics {
            order: -1;
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </section>
  );
};
export default Hero;
