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
            title: 'E-commerce Platform',
            category: 'Full Stack',
            description: 'A modern e-commerce platform with real-time inventory management and payment processing.',
            technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
            image: 'project1',
            liveLink: '#',
            githubLink: '#'
        },
        {
            id: 2,
            title: 'Task Management App',
            category: 'Frontend',
            description: 'Collaborative task management application with drag-and-drop functionality.',
            technologies: ['React', 'Redux', 'Firebase', 'Material-UI'],
            image: 'project2',
            liveLink: '#',
            githubLink: '#'
        },
        {
            id: 3,
            title: 'AI Content Generator',
            category: 'AI/ML',
            description: 'AI-powered content generation tool with custom templates and analytics.',
            technologies: ['Python', 'React', 'OpenAI API', 'FastAPI'],
            image: 'project3',
            liveLink: '#',
            githubLink: '#'
        },
        {
            id: 4,
            title: 'Health Tracker',
            category: 'Mobile',
            description: 'Cross-platform health and fitness tracking application.',
            technologies: ['React Native', 'GraphQL', 'AWS', 'HealthKit'],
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
                    <p className="section-subtitle">Featured works</p>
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