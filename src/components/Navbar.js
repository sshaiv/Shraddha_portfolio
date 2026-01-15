// src/components/Navbar.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';


const Navbar = ({ sections, activeSection, setActiveSection }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 80; // Adjust based on your navbar height
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
        setMobileMenuOpen(false);
    };

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="nav-container">
                <motion.div
                    className="nav-logo"
                    whileHover={{ scale: 1.05 }}
                >
                    <a href="#intro" onClick={() => scrollToSection('intro')}>
                        <span className="logo-text">Portfolio</span>
                        <span className="logo-dot">.</span>
                    </a>
                </motion.div>

                <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    {sections.map((section) => (
                        <motion.a
                            key={section.id}
                            href={`#${section.id}`}
                            className={`nav-link ${activeSection === section.id ? 'active' : ''}`}
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(section.id);
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {section.name}
                            {activeSection === section.id && (
                                <motion.div
                                    className="underline"
                                    layoutId="underline"
                                />
                            )}
                        </motion.a>
                    ))}
                    <motion.button
                        className="nav-contact-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => scrollToSection('contact')}
                    >
                        Let's Talk
                    </motion.button>
                </div>

                <button
                    className="mobile-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <span className={`bar ${mobileMenuOpen ? 'active' : ''}`}></span>
                    <span className={`bar ${mobileMenuOpen ? 'active' : ''}`}></span>
                    <span className={`bar ${mobileMenuOpen ? 'active' : ''}`}></span>
                </button>
            </div>
        </motion.nav>
    );
};

export default Navbar;