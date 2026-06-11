import React, { useState } from 'react';
import { ExternalLink, Briefcase, Star, Users, TrendingUp } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'HealthTech Solutions',
    description: 'Revolutionary healthcare management platform serving 50+ hospitals across the Middle East with secure patient data management and telemedicine capabilities.',
    category: 'Healthcare',
    image: '/api/placeholder/400/250',
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
    highlights: ['HIPAA Compliant', '99.9% Uptime', '500K+ Patients'],
    status: 'Active',
    year: '2022-Present'
  },
  {
    id: 2,
    title: 'EduCloud Platform',
    description: 'Next-generation educational technology platform providing AI-powered learning experiences for universities and schools.',
    category: 'Education',
    image: '/api/placeholder/400/250',
    technologies: ['Vue.js', 'Python', 'TensorFlow', 'Docker'],
    highlights: ['AI-Powered', '100+ Institutions', 'Multi-language'],
    status: 'Expanding',
    year: '2021-Present'
  },
  {
    id: 3,
    title: 'CyberShield Enterprise',
    description: 'Advanced cybersecurity suite protecting enterprise infrastructure with real-time threat detection and automated response systems.',
    category: 'Security',
    image: '/api/placeholder/400/250',
    technologies: ['Python', 'ML', 'Kubernetes', 'PostgreSQL'],
    highlights: ['Real-time Monitoring', 'Zero-day Protection', 'SOC Integration'],
    status: 'Active',
    year: '2020-Present'
  },
  {
    id: 4,
    title: 'FinTech Innovation Hub',
    description: 'Digital banking solutions and payment gateways serving fintech startups and traditional banks in the MENA region.',
    category: 'Finance',
    image: '/api/placeholder/400/250',
    technologies: ['React Native', 'Blockchain', 'Node.js', 'Redis'],
    highlights: ['Blockchain Secure', 'Multi-currency', 'PCI Compliant'],
    status: 'Growing',
    year: '2023-Present'
  },
  {
    id: 5,
    title: 'Smart City IoT',
    description: 'Intelligent urban infrastructure management system connecting sensors, traffic systems, and public utilities.',
    category: 'IoT',
    image: '/api/placeholder/400/250',
    technologies: ['IoT', 'Azure', 'C++', 'Time Series DB'],
    highlights: ['10K+ Sensors', 'Real-time Analytics', '3 Cities Live'],
    status: 'Scaling',
    year: '2022-Present'
  },
  {
    id: 6,
    title: 'Green Energy Analytics',
    description: 'Renewable energy optimization platform using AI to maximize solar and wind farm efficiency across the Gulf region.',
    category: 'Energy',
    image: '/api/placeholder/400/250',
    technologies: ['Python', 'TensorFlow', 'Grafana', 'InfluxDB'],
    highlights: ['25% Efficiency Gain', 'Predictive Analytics', 'Carbon Tracking'],
    status: 'Active',
    year: '2021-Present'
  }
];

const categories = ['All', 'Healthcare', 'Education', 'Security', 'Finance', 'IoT', 'Energy'];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const getStatusColor = (status) => {
    const colors = {
      'Active': '#10b981',
      'Expanding': '#f59e0b', 
      'Growing': '#3b82f6',
      'Scaling': '#8b5cf6'
    };
    return colors[status] || '#6b7280';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Healthcare': '🏥',
      'Education': '🎓', 
      'Security': '🛡️',
      'Finance': '💳',
      'IoT': '🌐',
      'Energy': '⚡'
    };
    return icons[category] || '💼';
  };

  return (
    <section id="projects" className="section">
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div
          className="reveal-on-scroll"
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            color: 'var(--accent-primary)', 
            fontWeight: 600, 
            fontSize: '0.9rem', 
            textTransform: 'uppercase', 
            letterSpacing: '0.1em', 
            marginBottom: '0.5rem' 
          }}
        >
          <Briefcase size={16} /> Portfolio
        </div>
        <h2
          className="reveal-on-scroll delay-100"
          style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        >
          Business <span className="gradient-text">Ventures</span>
        </h2>
        <p 
          className="reveal-on-scroll delay-200"
          style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '1.1rem', 
            maxWidth: '600px', 
            margin: '1rem auto 0',
            lineHeight: 1.6
          }}
        >
          Strategic technology ventures and enterprise solutions delivering innovation across multiple industries in the Middle East and beyond.
        </p>
      </div>

      {/* Category Filters */}
      <div className="reveal-on-scroll delay-300" style={{ display: 'flex', justifyContent: 'center', marginBottom: '3rem' }}>
        <div style={{ 
          display: 'flex', 
          gap: '0.5rem', 
          flexWrap: 'wrap',
          background: 'var(--bg-glass)',
          padding: '0.5rem',
          borderRadius: '12px',
          border: '1px solid var(--border-color)'
        }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                background: activeCategory === category ? 'var(--accent-gradient)' : 'transparent',
                color: activeCategory === category ? 'white' : 'var(--text-secondary)',
                fontWeight: activeCategory === category ? 600 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontSize: '0.9rem'
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div 
        className="reveal-on-scroll delay-400"
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', 
          gap: '2rem',
          marginBottom: '2rem'
        }}
      >
        {filteredProjects.map((project, index) => (
          <div
            key={project.id}
            className="glass-panel project-card"
            onMouseEnter={() => setHoveredProject(project.id)}
            onMouseLeave={() => setHoveredProject(null)}
            style={{
              padding: '1.5rem',
              cursor: 'pointer',
              textAlign: 'left',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Status Badge */}
            <div style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: getStatusColor(project.status),
              color: 'white',
              padding: '0.25rem 0.75rem',
              borderRadius: '12px',
              fontSize: '0.75rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }} />
              {project.status}
            </div>

            {/* Category & Year */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '1.2rem' }}>{getCategoryIcon(project.category)}</span>
              <span style={{ 
                color: 'var(--accent-primary)', 
                fontWeight: 600, 
                fontSize: '0.9rem' 
              }}>
                {project.category}
              </span>
              <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>
                • {project.year}
              </span>
            </div>

            {/* Project Title */}
            <h3 style={{ 
              fontSize: '1.4rem', 
              fontWeight: 700, 
              color: 'var(--text-primary)', 
              marginBottom: '0.75rem',
              lineHeight: 1.2
            }}>
              {project.title}
            </h3>

            {/* Description */}
            <p style={{ 
              color: 'var(--text-secondary)', 
              lineHeight: 1.6,
              marginBottom: '1.25rem',
              fontSize: '0.95rem'
            }}>
              {project.description}
            </p>

            {/* Highlights */}
            <div style={{ 
              display: 'flex', 
              gap: '0.5rem', 
              flexWrap: 'wrap',
              marginBottom: '1.25rem' 
            }}>
              {project.highlights.map((highlight, idx) => (
                <span
                  key={idx}
                  style={{
                    background: 'var(--accent-glow)',
                    color: 'var(--accent-primary)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}
                >
                  <Star size={10} />
                  {highlight}
                </span>
              ))}
            </div>

            {/* Technologies */}
            <div style={{ 
              display: 'flex', 
              gap: '0.5rem', 
              flexWrap: 'wrap',
              marginBottom: '1rem'
            }}>
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  style={{
                    background: 'var(--bg-tertiary)',
                    color: 'var(--text-secondary)',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 500
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Links */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
              <button style={{
                background: 'var(--accent-gradient)',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'transform 0.2s ease'
              }}>
                <ExternalLink size={14} />
                Learn More
              </button>
            </div>

            {/* Hover Effect Overlay */}
            {hoveredProject === project.id && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(135deg, var(--accent-glow), transparent)',
                pointerEvents: 'none',
                opacity: 0.1
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="reveal-on-scroll delay-500" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '1.5rem',
        marginTop: '3rem'
      }}>
        {[
          { icon: <TrendingUp size={24} />, value: '6+', label: 'Active Ventures' },
          { icon: <Users size={24} />, value: '500K+', label: 'Users Served' },
          { icon: <Star size={24} />, value: '15+', label: 'Industry Awards' },
          { icon: <Briefcase size={24} />, value: '$50M+', label: 'Revenue Generated' }
        ].map((stat, index) => (
          <div
            key={index}
            className="glass-panel"
            style={{
              padding: '1.5rem',
              textAlign: 'center',
              borderBottom: '3px solid var(--accent-primary)'
            }}
          >
            <div style={{ 
              color: 'var(--accent-primary)', 
              marginBottom: '0.75rem',
              display: 'flex',
              justifyContent: 'center'
            }}>
              {stat.icon}
            </div>
            <div style={{ 
              fontSize: '2rem', 
              fontWeight: 800, 
              color: 'var(--text-primary)', 
              marginBottom: '0.25rem' 
            }}>
              {stat.value}
            </div>
            <div style={{ 
              fontSize: '0.85rem', 
              color: 'var(--text-tertiary)', 
              fontWeight: 500, 
              textTransform: 'uppercase' 
            }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .project-card {
          animation: grid-entry 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .project-card:nth-child(1) { animation-delay: 0.1s; }
        .project-card:nth-child(2) { animation-delay: 0.2s; }
        .project-card:nth-child(3) { animation-delay: 0.3s; }
        .project-card:nth-child(4) { animation-delay: 0.4s; }
        .project-card:nth-child(5) { animation-delay: 0.5s; }
        .project-card:nth-child(6) { animation-delay: 0.6s; }
        
        @keyframes grid-entry {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default Projects;