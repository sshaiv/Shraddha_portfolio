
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
            title: 'Software Programmer',
            company: 'GSS Medonext, Indore',
            period: 'Aug 2023 - Present',
            description:
                'Working on healthcare-based web and mobile applications including Nursing Station and EMR systems. Responsible for building scalable UIs, integrating APIs, and implementing real-time data workflows.',
            technologies: ['Next.js', 'Flutter', 'Redux',  'REST APIs', 'Tailwind CSS']
        },
        {
            id: 2,
            type: 'work',
            title: 'Web Developer Intern',
            company: 'Sync Interns (Virtual)',
            period: 'Jul 2023 - Aug 2023',
            description:
                'Developed responsive and interactive web pages with a focus on performance, usability, and clean UI design.',
            technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery']
        },
        {
            id: 3,
            type: 'education',
            title: 'B.Tech CSE',
            institution: 'Sri Aurobindo Institute of Technology, Indore',
            period: '2020 - 2024',
            description:
                'Completed B.Tech in Computer Science Engineering with a strong foundation in software development, data structures, and web technologies.',
            achievements: ['CGPA: 7.89', 'Final Year Graduate']
        },
        {
            id: 4,
            type: 'education',
            title: 'Higher Secondary (12th)',
            institution: 'PHSS',
            period: '2019-2020',
            description:
                'Completed Higher Secondary with PCM (Physics,Chemistry,Maths).',
            achievements: ['CGPA: 7.20', ]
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
