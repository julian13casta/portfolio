import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import './Education.css';

const Education: React.FC = () => {
  const education = [
    {
      id: 1,
      degree: "INGENIERÍA EN SISTEMAS",
      institution: "UNIVERSIDAD IBERO AMERICANA",
      period: "2024 - 2027",
      location: "Colombia",
      description: "Cursando actualmente. Programa enfocado en el desarrollo de sistemas informáticos, programación y gestión de proyectos tecnológicos.",
      status: "En curso"
    },
    {
      id: 2,
      degree: "ANÁLISIS Y DESARROLLO DE LA INFORMACIÓN",
      institution: "SENA CHÍA",
      period: "2022 - 2024",
      location: "Chía, Colombia",
      description: "Tecnología completada. Formación en desarrollo de software, bases de datos, programación web y metodologías ágiles.",
      status: "Completado"
    },
    {
      id: 3,
      degree: "BACHILLER ACADÉMICO",
      institution: "I E D ENRIQUE PARDO PARRA",
      period: "2019",
      location: "Colombia",
      description: "Educación secundaria completada con enfoque en ciencias y matemáticas.",
      status: "Completado"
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
    <section className="education" id="education">
      <div className="education-container">
        <motion.div
          className="education-header"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="section-title">Educación</h2>
          <p className="section-subtitle">Mi formación académica y profesional</p>
        </motion.div>

        <motion.div
          className="education-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              className="education-card"
              variants={itemVariants}
            >
              <div className="education-icon">
                {React.createElement(FaGraduationCap as any)}
              </div>
              <div className="education-content">
                <div className="education-header-card">
                  <h3 className="degree-title">{edu.degree}</h3>
                  <span className={`status-badge ${edu.status === 'En curso' ? 'ongoing' : 'completed'}`}>
                    {edu.status}
                  </span>
                </div>
                <h4 className="institution-name">{edu.institution}</h4>
                <div className="education-meta">
                  <span className="period">
                    {React.createElement(FaCalendarAlt as any)}
                    {edu.period}
                  </span>
                  <span className="location">
                    {React.createElement(FaMapMarkerAlt as any)}
                    {edu.location}
                  </span>
                </div>
                <p className="education-description">{edu.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="education-summary"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="summary-content">
            <h3>Resumen Educativo</h3>
            <div className="education-stats">
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Niveles Educativos</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2</span>
                <span className="stat-label">Programas Completados</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1</span>
                <span className="stat-label">En Progreso</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Años de Estudio</span>
              </div>
            </div>
            <p className="education-note">
              Mi formación combina educación técnica especializada con estudios universitarios, 
              proporcionándome una base sólida tanto en aspectos prácticos como teóricos del desarrollo de software.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education; 