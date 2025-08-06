import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './Experience.css';

const Experience: React.FC = () => {
  const experiences = [
    {
      id: 1,
      title: "Practicante",
      company: "CDA SENA Chía",
      period: "JUL 2023 - ENE 2024",
      location: "Chía, Colombia",
      description: "Se realizaron actividades en base a la etapa de seguimiento del CDA SEDE CHIA. Desarrollo de aplicaciones web y soporte técnico.",
      technologies: ["React", "JavaScript", "HTML/CSS", "MySQL"]
    },
    {
      id: 2,
      title: "Auxiliar de Producción Visual",
      company: "Publicity Diseño y Clasificados",
      period: "4 Meses",
      location: "Colombia",
      description: "Desarrollo de contenido visual y diseño gráfico para publicidad y clasificados. Creación de materiales promocionales.",
      technologies: ["Photoshop", "Illustrator", "Diseño Gráfico", "Publicidad"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <motion.div
          className="experience-header"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="section-title">Experiencia Laboral</h2>
          <p className="section-subtitle">Mi trayectoria profesional en el desarrollo de software</p>
        </motion.div>

        <motion.div
          className="experience-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              variants={itemVariants}
            >
              <div className="timeline-content">
                <div className="timeline-header">
                  <div className="timeline-icon">
                    {React.createElement(FaBriefcase as any)}
                  </div>
                  <div className="timeline-info">
                    <h3 className="job-title">{exp.title}</h3>
                    <h4 className="company-name">{exp.company}</h4>
                    <div className="timeline-meta">
                      <span className="period">
                        {React.createElement(FaCalendarAlt as any)}
                        {exp.period}
                      </span>
                      <span className="location">
                        {React.createElement(FaMapMarkerAlt as any)}
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="job-description">{exp.description}</p>
                <div className="technologies">
                  {exp.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="experience-summary"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="summary-card">
            <h3>Resumen de Experiencia</h3>
            <p>
              Mi experiencia incluye desarrollo web, soporte técnico y diseño gráfico. 
              He trabajado en entornos educativos y comerciales, desarrollando habilidades 
              tanto técnicas como de comunicación y trabajo en equipo.
            </p>
            <div className="experience-highlights">
              <div className="highlight-item">
                <span className="highlight-number">6+</span>
                <span className="highlight-text">Meses de Experiencia</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">2</span>
                <span className="highlight-text">Empresas</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">8+</span>
                <span className="highlight-text">Tecnologías</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience; 