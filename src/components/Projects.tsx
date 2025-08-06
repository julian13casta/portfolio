import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaEye } from 'react-icons/fa';
import './Projects.css';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Plataforma de comercio electrónico completa con carrito de compras, sistema de pagos y panel de administración.",
      image: "https://via.placeholder.com/400x250/667eea/ffffff?text=E-commerce",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com/julian13casta/ecommerce",
      live: "https://ecommerce-demo.com",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Aplicación para gestión de tareas con drag & drop, notificaciones y colaboración en tiempo real.",
      image: "https://via.placeholder.com/400x250/764ba2/ffffff?text=Task+App",
      technologies: ["React", "TypeScript", "Firebase", "Framer Motion"],
      github: "https://github.com/julian13casta/task-app",
      live: "https://task-app-demo.com",
      featured: true
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Dashboard del clima con pronósticos detallados, mapas interactivos y datos históricos.",
      image: "https://via.placeholder.com/400x250/4ecdc4/ffffff?text=Weather+App",
      technologies: ["React", "OpenWeather API", "Chart.js", "CSS3"],
      github: "https://github.com/julian13casta/weather-app",
      live: "https://weather-demo.com",
      featured: false
    },
    {
      id: 4,
      title: "Blog Platform",
      description: "Plataforma de blog con sistema de comentarios, categorías y editor de texto enriquecido.",
      image: "https://via.placeholder.com/400x250/ff6b6b/ffffff?text=Blog+App",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
      github: "https://github.com/julian13casta/blog-platform",
      live: "https://blog-demo.com",
      featured: false
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "Sitio web personal con diseño moderno, animaciones suaves y modo oscuro/claro.",
      image: "https://via.placeholder.com/400x250/667eea/ffffff?text=Portfolio",
      technologies: ["React", "TypeScript", "Framer Motion", "CSS3"],
      github: "https://github.com/julian13casta/portfolio",
      live: "https://portfolio-demo.com",
      featured: false
    },
    {
      id: 6,
      title: "API REST Service",
      description: "Servicio API REST completo con autenticación JWT, documentación Swagger y tests automatizados.",
      image: "https://via.placeholder.com/400x250/764ba2/ffffff?text=API+Service",
      technologies: ["Node.js", "Express", "JWT", "Jest"],
      github: "https://github.com/julian13casta/api-service",
      live: "https://api-docs.com",
      featured: false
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
    <section className="projects" id="projects">
      <div className="projects-container">
        <motion.div
          className="projects-header"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="section-title">Proyectos</h2>
          <p className="section-subtitle">Algunos de mis trabajos más destacados</p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className={`project-card ${project.featured ? 'featured' : ''}`}
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="project-link"
                    >
                      {React.createElement(FaGithub as any)}
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="project-link"
                    >
                      {React.createElement(FaExternalLinkAlt as any)}
                    </motion.a>
                  </div>
                </div>
                {project.featured && (
                  <div className="featured-badge">
                    {React.createElement(FaEye as any)}
                    Destacado
                  </div>
                )}
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="projects-cta"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="cta-content">
            <h3>¿Te gusta mi trabajo?</h3>
            <p>Estoy siempre abierto a nuevas oportunidades y proyectos interesantes.</p>
            <motion.button
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contactar
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects; 