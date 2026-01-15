// src/components/Experience.js
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Experience = ({ setActiveSection }) => {
    const sectionRef = useRef(null);
    const [activeTab, setActiveTab] = useState('work');

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActiveSection('experience');
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [setActiveSection]);

    const experiences = [
        {
            id: 1,
            type: 'work',
            title: 'Senior Frontend Developer',
            company: 'Tech Corp Inc.',
            period: '2022 - Present',
            description: 'Led frontend development for multiple high-traffic web applications using React and Next.js.',
            technologies: ['React', 'TypeScript', 'Redux', 'GraphQL']
        },
        {
            id: 2,
            type: 'work',
            title: 'Full Stack Developer',
            company: 'Digital Solutions Ltd.',
            period: '2020 - 2022',
            description: 'Developed and maintained full-stack applications using MERN stack.',
            technologies: ['Node.js', 'Express', 'MongoDB', 'React']
        },
        {
            id: 3,
            type: 'education',
            title: 'MSc in Computer Science',
            institution: 'Tech University',
            period: '2018 - 2020',
            description: 'Specialized in Web Technologies and Human-Computer Interaction.',
            achievements: ['Graduated with Honors', 'Best Thesis Award']
        },
        {
            id: 4,
            type: 'education',
            title: 'BSc in Software Engineering',
            institution: 'State University',
            period: '2014 - 2018',
            description: 'Focus on software development methodologies and web technologies.',
            achievements: ['Dean\'s List', 'Programming Competition Winner']
        }
    ];

    const filteredExperiences = experiences.filter(exp => exp.type === activeTab);

    return (
        <section id="experience" className="experience-section" ref={sectionRef}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="section-header"
                >
                    <h2 className="section-title">Experience & Education</h2>
                    <p className="section-subtitle">My professional journey</p>
                </motion.div>

                <div className="experience-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'work' ? 'active' : ''}`}
                        onClick={() => setActiveTab('work')}
                    >
                        Work Experience
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
                        onClick={() => setActiveTab('education')}
                    >
                        Education
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="timeline"
                    >
                        {filteredExperiences.map((exp, index) => (
                            <motion.div
                                key={exp.id}
                                className="timeline-item"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <div className="timeline-marker"></div>
                                <div className="timeline-content">
                                    <div className="timeline-header">
                                        <h3>{exp.title}</h3>
                                        <span className="timeline-period">{exp.period}</span>
                                    </div>
                                    <div className="timeline-subtitle">
                                        {exp.company || exp.institution}
                                    </div>
                                    <p className="timeline-description">{exp.description}</p>

                                    <div className="timeline-tags">
                                        {(exp.technologies || exp.achievements).map((item, i) => (
                                            <span key={i} className="tag">{item}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Experience;