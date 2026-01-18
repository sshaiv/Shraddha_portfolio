// src/components/Projects.js
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const Projects = ({ setActiveSection }) => {
    const sectionRef = useRef(null);
    const [hoveredProject, setHoveredProject] = useState(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActiveSection('projects');
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [setActiveSection]);

    const projects = [
        {
            id: 1,
            title: 'Nursing Station Dashboard',
            category: 'Healthcare Web App',
            description:
                'A web-based Nursing Station application that helps ward nurses efficiently manage and update patient records with a responsive and intuitive UI.',
            technologies: ['Next.js', 'Redux', 'Tailwind CSS', 'REST APIs'],
            image: 'project1',
            liveLink: '#',
            githubLink: '#'
        },
        {
            id: 2,
            title: 'Electronic Medical Record (EMR) System',
            category: 'Healthcare System',
            description:
                'A comprehensive EMR system designed for doctors to manage patient examinations, reports, and medical history with secure data handling.',
            technologies: ['Next.js', '.NET API', 'Node.js', 'MySQL'],
            image: 'project2',
            liveLink: '#',
            githubLink: '#'
        },
        {
            id: 3,
            title: 'Patient Mobile Application',
            category: 'Mobile App',
            description:
                'A Flutter-based mobile application that allows patients to access their medical records, appointments, and healthcare services easily.',
            technologies: ['Flutter',  'REST APIs', 'Firebase'],
            image: 'project3',
            liveLink: '#',
            githubLink: '#'
        },
        {
            id: 4,
            title: 'Doctor Mobile Application',
            category: 'Mobile App',
            description:
                'A Doctor-focused mobile app that enables seamless access to patient records, consultation management, and real-time updates.',
            technologies: ['Flutter', '.NET API', 'MySQL', 'REST APIs'],
            image: 'project4',
            liveLink: '#',
            githubLink: '#'
        }
    ];

    return (
        <section id="projects" className="projects-section" ref={sectionRef}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="section-header"
                >
                    <h2 className="section-title">My Projects</h2>
                    <p className="section-subtitle">Healthcare-focused solutions</p>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="project-card"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            onMouseEnter={() => setHoveredProject(project.id)}
                            onMouseLeave={() => setHoveredProject(null)}
                        >
                            <div className="project-image">
                                <div className={`image-placeholder ${project.image}`}></div>
                                <div className="project-overlay">
                                    <div className="project-links">
                                        <a href={project.liveLink} className="project-link">Live Demo</a>
                                        <a href={project.githubLink} className="project-link">GitHub</a>
                                    </div>
                                </div>
                            </div>

                            <div className="project-content">
                                <div className="project-category">{project.category}</div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-technologies">
                                    {project.technologies.map((tech, i) => (
                                        <span key={i} className="technology-tag">{tech}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    viewport={{ once: true }}
                    className="view-more"
                >
                    <a href="#" className="btn btn-secondary">View All Projects →</a>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
