import React from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaCode, FaGraduationCap, FaHeart } from 'react-icons/fa';
import './About.css';

const About: React.FC = () => {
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
    <section className="about" id="about">
      <div className="about-container">
        <motion.div
          className="about-header"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="section-title">Sobre Mí</h2>
          <p className="section-subtitle">Conoce más sobre mi trayectoria profesional</p>
        </motion.div>

        <motion.div
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="about-text" variants={itemVariants}>
            <h3>¿Quién soy?</h3>
            <p>
              Soy Julian Andres Castañeda Celis, un desarrollador Jr apasionado por la tecnología 
              y la innovación. Me caracterizo por ser una persona altamente comunicativa y responsable, 
              con habilidades excepcionales para la comunicación interpersonal y la resolución de problemas.
            </p>
            <p>
              Estoy comprometido con el trabajo en equipo y orientado a resultados, con capacidad para 
              adaptarme a diferentes entornos y aprender rápidamente nuevas tareas. Mi objetivo es 
              contribuir al desarrollo de soluciones tecnológicas que generen un impacto positivo.
            </p>
          </motion.div>

          <motion.div className="about-cards" variants={itemVariants}>
            <div className="about-card">
              <div className="card-icon">
                {React.createElement(FaUser as any)}
              </div>
              <h4>Perfil</h4>
              <p>
                Desarrollador Jr con experiencia en tecnologías modernas como React, 
                Node.js, TypeScript y bases de datos. Enfocado en crear aplicaciones web 
                escalables y de alta calidad.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                {React.createElement(FaCode as any)}
              </div>
              <h4>Experiencia</h4>
              <p>
                He trabajado en proyectos de desarrollo web, incluyendo prácticas en el CDA SENA Chía 
                y experiencia como auxiliar de producción visual. Siempre buscando nuevas oportunidades 
                para crecer profesionalmente.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                {React.createElement(FaGraduationCap as any)}
              </div>
              <h4>Educación</h4>
              <p>
                Actualmente cursando Ingeniería en Sistemas en la Universidad Iberoamericana (2024-2027). 
                Tecnólogo en Análisis y Desarrollo de la Información del SENA Chía (2022-2024).
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                {React.createElement(FaHeart as any)}
              </div>
              <h4>Pasiones</h4>
              <p>
                Me apasiona el desarrollo de software, la innovación tecnológica y el aprendizaje 
                continuo. Disfruto trabajando en equipo y enfrentando nuevos desafíos que me 
                permitan crecer tanto personal como profesionalmente.
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="about-stats"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="stat-item">
            <h3>2+</h3>
            <p>Años de Estudio</p>
          </div>
          <div className="stat-item">
            <h3>10+</h3>
            <p>Proyectos Completados</p>
          </div>
          <div className="stat-item">
            <h3>8+</h3>
            <p>Tecnologías Dominadas</p>
          </div>
          <div className="stat-item">
            <h3>100%</h3>
            <p>Compromiso</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 