// src/components/About.js
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import aboutImage from "../assets/images/men.jpg";

const About = ({ setActiveSection }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveSection("about");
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
    { number: "1.5+", label: "Years Experience" },
    { number: "6+", label: "Healthcare Projects" },
    { number: "4+", label: "Major Applications" },
    { number: "100%", label: "Dedication" },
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
            <div className="image-container mb-10">
              <img
                src={aboutImage}
                alt="Shraddha Shaiv"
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
            <h3>Hello! I'm Shraddha Shaiv</h3>
            <p>
              I am a Flutter and Next.js Developer with 1.5+ year of experience
              in building scalable and high-performance healthcare applications
              for web and mobile platforms.
            </p>
            <p>
              I have worked on systems like EMR platforms, Nursing Station
              dashboards, and patient management tools, focusing on improving
              hospital workflows and user experience.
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
              <a
                href="/ShraddhaShaiv_CV_1+[nextjs].pdf"
                download
                className="btn btn-primary"
              >
                Download CV
              </a>
              <a href="#contact" className="btn btn-secondary">
                Hire Me
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
