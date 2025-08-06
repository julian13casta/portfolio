import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Hero.css';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-text" variants={itemVariants}>
            <h1 className="hero-title">
              Hola, soy <span className="highlight">Julian Castañeda</span>
            </h1>
            <h2 className="hero-subtitle">
              Desarrollador Jr
            </h2>
            <p className="hero-description">
              Apasionado por crear soluciones digitales innovadoras y aprender nuevas tecnologías.
              Especializado en desarrollo web con React, Node.js y bases de datos.
            </p>
          </motion.div>

          <motion.div className="hero-actions" variants={itemVariants}>
            <motion.button
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Proyectos
            </motion.button>
            <motion.button
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contactar
            </motion.button>
          </motion.div>

          <motion.div className="hero-social" variants={itemVariants}>
            <motion.a
              href="https://github.com/julian13casta"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="social-link"
            >
              {React.createElement(FaGithub as any)}
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/julian-casta%C3%B1eda-24610623b/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="social-link"
            >
              {React.createElement(FaLinkedin as any)}
            </motion.a>
            <motion.a
              href="mailto:julian13casta@gmail.com"
              whileHover={{ scale: 1.2, y: -5 }}
              className="social-link"
            >
              {React.createElement(FaEnvelope as any)}
            </motion.a>
            <motion.a
              href="tel:+573115488951"
              whileHover={{ scale: 1.2, y: -5 }}
              className="social-link"
            >
              {React.createElement(FaPhone as any)}
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="code-animation">
            <div className="code-line">
              <span className="code-keyword">const</span>{" "}
              <span className="code-variable">developer</span> = {"{"}
            </div>
            <div className="code-line">
              <span className="code-property">name:</span>{" "}
              <span className="code-string">"Julian Castañeda"</span>,
            </div>
            <div className="code-line">
              <span className="code-property">role:</span>{" "}
              <span className="code-string">"Desarrollador Jr"</span>,
            </div>
            <div className="code-line">
              <span className="code-property">skills:</span> [
            </div>
            <div className="code-line">
              <span className="code-string">"React"</span>,{" "}
              <span className="code-string">"Node.js"</span>,{" "}
              <span className="code-string">"TypeScript"</span>
            </div>
            <div className="code-line">]</div>
            <div className="code-line">{"}"}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero; 