import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="footer-info">
            <h3>Julian Castañeda</h3>
            <p>Desarrollador Jr</p>
            <p>Apasionado por crear soluciones digitales innovadoras</p>
          </div>

          <div className="footer-links">
            <h4>Enlaces Rápidos</h4>
            <ul>
              <li><a href="#about">Sobre mí</a></li>
              <li><a href="#experience">Experiencia</a></li>
              <li><a href="#skills">Habilidades</a></li>
              <li><a href="#projects">Proyectos</a></li>
              <li><a href="#contact">Contacto</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contacto</h4>
            <p>julian13casta@gmail.com</p>
            <p>+57 311 548 8951</p>
            <p>Colombia</p>
          </div>

          <div className="footer-social">
            <h4>Sígueme</h4>
            <div className="social-links">
              <motion.a
                href="https://github.com/julian13casta"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -5 }}
                className="social-link"
              >
                {React.createElement(FaGithub as any)}
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/julian-casta%C3%B1eda-24610623b/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -5 }}
                className="social-link"
              >
                {React.createElement(FaLinkedin as any)}
              </motion.a>
              <motion.a
                href="mailto:julian13casta@gmail.com"
                whileHover={{ scale: 1.1, y: -5 }}
                className="social-link"
              >
                {React.createElement(FaEnvelope as any)}
              </motion.a>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="footer-divider"></div>
          <div className="footer-copyright">
            <p>
              © {currentYear} Julian Castañeda. Todos los derechos reservados.
            </p>
            <p className="made-with">
              Hecho con {React.createElement(FaHeart as any, { className: "heart" })} en React
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 