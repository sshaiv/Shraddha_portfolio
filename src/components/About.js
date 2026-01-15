// src/components/About.js
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Import your about image (adjust path as needed)
import aboutImage from '../assets/images/men.jpg';

const About = ({ setActiveSection }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActiveSection('about');
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [setActiveSection]);

    const stats = [
        { number: '50+', label: 'Projects Completed' },
        { number: '3+', label: 'Years Experience' },
        { number: '100%', label: 'Client Satisfaction' },
        { number: '24/7', label: 'Availability' }
    ];

    return (
        <section id="about" className="about-section" ref={sectionRef}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="section-header"
                >
                    <h2 className="section-title">About Me</h2>
                    <p className="section-subtitle">Get to know me better</p>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="about-image"
                    >
                        <div className="image-container">
                            {/* Replace main-image div with actual image */}
                            <img
                                src={aboutImage}
                                alt="About Me"
                                className="main-image"
                            />
                            <div className="image-border"></div>
                            <div className="image-dots"></div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="about-text"
                    >
                        <h3>Hello! I'm a Passionate Developer</h3>
                        <p>
                            With over 3 years of experience in web development, I specialize in creating
                            modern, responsive, and high-performance web applications. My expertise spans
                            across front-end and back-end technologies.
                        </p>
                        <p>
                            I believe in writing clean, maintainable code and creating intuitive user
                            experiences that solve real-world problems.
                        </p>

                        <div className="about-stats">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    className="stat-item"
                                    initial={{ opacity: 0, scale: 0 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1, type: "spring" }}
                                    viewport={{ once: true }}
                                >
                                    <div className="stat-number">{stat.number}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            viewport={{ once: true }}
                            className="about-buttons"
                        >
                            <a href="#contact" className="btn btn-primary">Download CV</a>
                            <a href="#contact" className="btn btn-secondary">Hire Me</a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;