import React, { useState } from 'react';
import { Home, User, Camera, Briefcase, Mail, Menu, X, MapPin, Building2 } from 'lucide-react';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'about', label: 'About', icon: User },
        { id: 'gallery', label: 'Gallery', icon: Camera },
        { id: 'projects', label: 'Ventures', icon: Building2 },
        { id: 'experience', label: 'Experience', icon: Briefcase },
        { id: 'contact', label: 'Contact', icon: Mail },
    ];

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
        setIsOpen(false); // Close mobile menu after selection
    };

    return (
        <>
            {/* Mobile Menu Toggle */}
            <button
                className="mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Navigation"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            <nav className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-content">
                    {/* Profile Section */}
                    <div className="sidebar-profile">
                        <div className="profile-image">
                            <div className="profile-fallback">
                                <User size={40} />
                            </div>
                        </div>
                        <h3 className="profile-name">Sheik Salim Abdul Rahaman</h3>
                        <p className="profile-title">Executive Director, Techproxima</p>
                    </div>

                    {/* Navigation Menu */}
                    <ul className="sidebar-nav">
                        {navItems.map((item) => {
                            const IconComponent = item.icon;
                            return (
                                <li key={item.id}>
                                    <button
                                        className="nav-item"
                                        onClick={() => scrollToSection(item.id)}
                                    >
                                        <IconComponent size={20} />
                                        <span>{item.label}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Social Links */}
                    <div className="sidebar-social">
                        <a href="http://www.linkedin.com/in/sheik-salim-abdul-rahaman-008b5a13" target="_blank" rel="noopener noreferrer">
                            LinkedIn
                        </a>
                        <a href="https://www.instagram.com/sheiksalim01" target="_blank" rel="noopener noreferrer">
                            Instagram
                        </a>
                    </div>
                </div>
            </nav>

            {/* Overlay for mobile */}
            {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}
        </>
    );
};

export default Sidebar;