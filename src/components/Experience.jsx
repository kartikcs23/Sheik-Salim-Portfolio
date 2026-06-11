import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: 'Managing Director & IT Advisor',
    company: 'Innovatech Ventures',
    duration: '2023 - Present',
    location: 'Bangalore, India',
    details: [
      'Orchestrated strategic funding and operational roadmap for 4 high-growth SaaS startups.',
      'Advised enterprise clients on digital migration pathways and multi-cloud server setups.',
      'Led cross-functional teams of 30+ developers, designers, and marketing strategists.',
    ],
  },
  {
    role: 'Chief Technology Officer (CTO)',
    company: 'CloudFlow Startups',
    duration: '2021 - 2023',
    location: 'Hyderabad, India',
    details: [
      'Directed containerization programs and CI/CD pipelines, saving 40% in build resources.',
      'Authored the corporate tech stack blueprint and selected vendor partnerships for system tools.',
      'Managed data storage audits to guarantee compliance with cybersecurity frameworks.',
    ],
  },
  {
    role: 'IT Consultant & SDE III',
    company: 'AppForge Systems',
    duration: '2019 - 2021',
    location: 'Chennai, India',
    details: [
      'Delivered robust frontend architectures for high-traffic e-commerce solutions.',
      'Optimized database indexes and legacy query systems to improve server response times by 20%.',
      'Bridged client business briefs into actionable execution blueprints for internal dev teams.',
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="section" style={{ position: 'relative' }}>
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
        <div
          className="reveal-on-scroll"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}
        >
          <Briefcase size={16} /> Journey
        </div>
        <h2
          className="reveal-on-scroll delay-100"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        >
          Work <span className="gradient-text">Experience</span>
        </h2>
      </div>

      {/* Timeline Layout */}
      <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
        {/* Central Vertical Line */}
        <div className="timeline-line" />

        {/* Timeline Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {experiences.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  width: '100%',
                }}
                className="timeline-item"
              >
                {/* Visual Icon Node on central line */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '0',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                    background: 'var(--accent-gradient)',
                    color: '#ffffff',
                    padding: '0.5rem',
                    borderRadius: '50%',
                    boxShadow: '0 0 0 4px var(--bg-primary), 0 4px 10px rgba(0,0,0,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  className="timeline-node"
                >
                  <Briefcase size={16} />
                </div>

                {/* Left/Right Container */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '4rem',
                    width: '100%',
                  }}
                  className="timeline-content-wrapper"
                >
                  {/* Left Column content */}
                  {isLeft ? (
                    <div
                      className="glass-panel experience-card reveal-left"
                      style={{ padding: '1.75rem', textAlign: 'left', cursor: 'pointer' }}
                    >
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: 'var(--accent-primary)',
                          background: 'var(--accent-glow)',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <Calendar size={12} /> {exp.duration}
                      </span>
                      <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '0.25rem' }}>
                        {exp.role}
                      </h3>
                      <h4 style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '0.5rem' }}>
                        {exp.company}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1rem' }}>
                        <MapPin size={12} /> {exp.location}
                      </p>
                      <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                        {exp.details.map((detail, dIdx) => (
                          <li key={dIdx}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div />
                  )}

                  {/* Right Column content */}
                  {!isLeft ? (
                    <div
                      className="glass-panel experience-card reveal-right"
                      style={{ padding: '1.75rem', textAlign: 'left', cursor: 'pointer' }}
                    >
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: 'var(--accent-primary)',
                          background: 'var(--accent-glow)',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <Calendar size={12} /> {exp.duration}
                      </span>
                      <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '0.25rem' }}>
                        {exp.role}
                      </h3>
                      <h4 style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '0.5rem' }}>
                        {exp.company}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '1rem' }}>
                        <MapPin size={12} /> {exp.location}
                      </p>
                      <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                        {exp.details.map((detail, dIdx) => (
                          <li key={dIdx}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-node {
            left: 20px !important;
            transform: none !important;
          }
          .timeline-content-wrapper {
            grid-template-columns: 1fr !important;
            padding-left: 50px !important;
            gap: 0 !important;
          }
          .timeline-content-wrapper > div:nth-child(even) {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};
export default Experience;
