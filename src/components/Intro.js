// src/components/Intro.js
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ReactTyped } from 'react-typed';
// Import your image (adjust path as needed)
import profileImage from '../assets/images/men.jpg';

const Intro = ({ setActiveSection }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActiveSection('intro');
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [setActiveSection]);

    return (
        <section id="intro" className="intro-section" ref={sectionRef}>
            <div className="intro-background">
                <div className="floating-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                    <div className="shape shape-4"></div>
                </div>
            </div>

            <motion.div
                className="intro-content"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                    className="avatar-container"
                >
                    <div className="avatar">
                        {/* Replace the avatar-image div with actual image */}
                        <img
                            src={profileImage}
                            alt="Profile"
                            className="avatar-image"
                        />
                        <div className="avatar-glow"></div>
                    </div>
                </motion.div>

                <h1 className="intro-title">
                    Hi, I'm <span className="highlight">Developer</span>
                </h1>

                <div className="intro-subtitle">
                    <ReactTyped
                        strings={[
                            'Full Stack Developer',
                            'UI/UX Designer',
                            'React Specialist',
                            'Problem Solver'
                        ]}
                        typeSpeed={50}
                        backSpeed={30}
                        loop
                    />
                </div>

                <motion.p
                    className="intro-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    I create beautiful, functional, and user-friendly web experiences
                    with modern technologies and best practices.
                </motion.p>

                <motion.div
                    className="intro-buttons"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                >
                    <a href="#projects" className="btn btn-primary">
                        View My Work
                        <span className="btn-icon">→</span>
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                        Contact Me
                    </a>
                </motion.div>

                <motion.div
                    className="scroll-indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, 10, 0] }}
                    transition={{ delay: 1.5, repeat: Infinity, duration: 1.5 }}
                >
                    <span>Scroll Down</span>
                    <div className="mouse">
                        <div className="wheel"></div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Intro;