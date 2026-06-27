import React, { useState, useImperativeHandle, forwardRef } from 'react';
import { Home, User, Camera, Briefcase, Mail, X, Building2 } from 'lucide-react';

/**
 * Sidebar accepts an optional `isOpen` + `onClose` prop pair so the
 * mobile-menu-toggle button can live OUTSIDE the animated wrapper in App.jsx.
 * Using forwardRef + useImperativeHandle to expose a `close()` method.
 */
const Sidebar = forwardRef(({ isOpen = false, onClose }, ref) => {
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
        onClose && onClose();
    };

    return (
        <>
            {/* Sidebar Panel */}
            <nav className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-content">
                    {/* Profile Section */}
                    <div className="sidebar-profile">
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
            {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
        </>
    );
});

Sidebar.displayName = 'Sidebar';
export default Sidebar;