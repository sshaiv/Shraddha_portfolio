
// src/components/Skills.js
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Skills = ({ setActiveSection }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setActiveSection('skills');
                }
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [setActiveSection]);

    const skills = {
        frontend: [
            { name: 'Next.js', level: 85 },
            { name: 'React.js', level: 80 },
            { name: 'HTML', level: 90 },
            { name: 'CSS', level: 88 },
            { name: 'Tailwind CSS', level: 85 },
            { name: 'JavaScript', level: 85 }
        ],
        mobile: [
            { name: 'Flutter', level: 85 },
            { name: 'BLoC Architecture', level: 35 },
            { name: 'State Management', level: 35 }
        ],
        backend: [
            { name: 'Node.js', level: 75 },
            { name: '.NET APIs', level: 50 },
            { name: 'MySQL', level: 75 },
            { name: 'REST APIs', level: 50 }
        ],
        tools: [
            { name: 'Git & GitHub', level: 85 },
            { name: 'Postman', level: 85 },
            { name: 'VS Code', level: 90 },
            { name: 'Figma', level: 75 }
        ]
    };

    return (
        <section id="skills" className="skills-section" ref={sectionRef}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="section-header"
                >
                    <h2 className="section-title">My Skills</h2>
                    <p className="section-subtitle">Technologies I work with</p>
                </motion.div>

                <div className="skills-container">
                    {Object.entries(skills).map(([category, skillList], categoryIndex) => (
                        <motion.div
                            key={category}
                            className="skill-category"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: categoryIndex * 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="category-title">
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </h3>

                            <div className="skills-list">
                                {skillList.map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        className="skill-item"
                                        initial={{ opacity: 0, width: 0 }}
                                        whileInView={{ opacity: 1, width: '100%' }}
                                        transition={{ delay: index * 0.1 + categoryIndex * 0.2, duration: 0.8 }}
                                        viewport={{ once: true }}
                                    >
                                        <div className="skill-header">
                                            <span className="skill-name">{skill.name}</span>
                                            <span className="skill-level">{skill.level}%</span>
                                        </div>

                                        <div className="skill-bar">
                                            <motion.div
                                                className="skill-progress"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                transition={{
                                                    delay: index * 0.1 + categoryIndex * 0.2 + 0.3,
                                                    duration: 1,
                                                    type: "spring"
                                                }}
                                                viewport={{ once: true }}
                                            ></motion.div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="skills-summary"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h3>Additional Skills</h3>
                    <div className="additional-skills">
                        <span className="skill-tag">Healthcare Systems</span>
                        <span className="skill-tag">EMR Development</span>
                        <span className="skill-tag">Nursing Dashboards</span>
                        <span className="skill-tag">Responsive Design</span>
                        <span className="skill-tag">API Integration</span>
                        <span className="skill-tag">Real-Time Data Handling</span>
                        <span className="skill-tag">UI/UX</span>
                        <span className="skill-tag">Redux</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
