import React from 'react';
import { User, Cpu, Shield, Zap } from 'lucide-react';

const stats = [
  { value: '20+', label: 'Years IT Experience' },
  { value: '50+', label: 'Enterprise Projects' },
  { value: '25+', label: 'Security Implementations' },
  { value: '100%', label: 'Client Satisfaction' },
];

const highlights = [
  {
    icon: <Cpu size={24} style={{ color: 'var(--accent-primary)' }} />,
    title: 'Digital Transformation Leadership',
    desc: 'Leading enterprise-wide digital transformation initiatives across healthcare, education, and corporate sectors with proven success.',
  },
  {
    icon: <Shield size={24} style={{ color: 'var(--accent-primary)' }} />,
    title: 'Cyber Security & Compliance',
    desc: 'Implementing advanced security protocols, data protection regulations, and encrypted communication systems for critical infrastructure.',
  },
  {
    icon: <Zap size={24} style={{ color: 'var(--accent-primary)' }} />,
    title: 'Strategic IT Management',
    desc: 'Optimizing complex IT ecosystems, cloud migration strategies, and enterprise architecture for maximum efficiency and reliability.',
  },
];

export const About = () => {
  return (
    <section id="about" className="section">
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div
          className="reveal-on-scroll"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}
        >
          <User size={16} /> Discover
        </div>
        <h2
          className="reveal-on-scroll delay-100"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        >
          About <span className="gradient-text">Me</span>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '4rem', alignItems: 'center' }} className="about-grid">
        {/* Left Content */}
        <div
          className="reveal-left"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}
        >
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Sheik Salim Abdul Rahaman is a distinguished Executive Director at Techproxima, Dubai, with nearly 20 years of comprehensive experience in IT and cyber security. He specializes in digital transformation, healthcare solutions, and advanced cyber security protocols across multiple sectors.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7 }}>
            With extensive expertise in enterprise architecture and strategic leadership, Sheik Salim has successfully implemented cutting-edge technology solutions while maintaining the highest standards of data integrity and system security for organizations across the Middle East.
          </p>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginTop: '1rem' }} className="stats-grid">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-panel"
                style={{ padding: '1.25rem', textAlign: 'center', borderBottom: '3px solid var(--accent-primary)' }}
              >
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', fontWeight: 500, textTransform: 'uppercase' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Content - Cards */}
        <div
          className="reveal-right"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="glass-panel about-card"
              style={{
                display: 'flex',
                gap: '1.25rem',
                padding: '1.5rem',
                textAlign: 'left',
                alignItems: 'flex-start',
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  background: 'var(--accent-glow)',
                  padding: '0.75rem',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {highlight.icon}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {highlight.title}
                </h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                  {highlight.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .about-card {
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
          will-change: transform, box-shadow;
        }
        .about-card:hover {
          transform: translateX(8px) scale(1.02);
          box-shadow: 0 10px 30px rgba(96, 165, 250, 0.12) !important;
        }
        .about-card:active {
          transform: translateX(4px) scale(1.01);
        }
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
export default About;
