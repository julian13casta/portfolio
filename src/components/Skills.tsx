import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHtml5, FaJs, FaReact, FaNodeJs, 
  FaGitAlt, FaPython 
} from 'react-icons/fa';
import { SiTypescript, SiMysql, SiFastapi } from 'react-icons/si';
import './Skills.css';

interface Skill {
  id: number;
  name: string;
  icon: any;
  level: number;
  category: string;
  color: string;
}

const Skills: React.FC = () => {
  const skills: Skill[] = [
    {
      id: 1,
      name: "HTML/CSS",
      icon: FaHtml5,
      level: 85,
      category: "Frontend",
      color: "#e34f26"
    },
    {
      id: 2,
      name: "JavaScript",
      icon: FaJs,
      level: 80,
      category: "Frontend",
      color: "#f7df1e"
    },
    {
      id: 3,
      name: "TypeScript",
      icon: SiTypescript,
      level: 75,
      category: "Frontend",
      color: "#3178c6"
    },
    {
      id: 4,
      name: "React",
      icon: FaReact,
      level: 80,
      category: "Frontend",
      color: "#61dafb"
    },
    {
      id: 5,
      name: "Node.js",
      icon: FaNodeJs,
      level: 70,
      category: "Backend",
      color: "#339933"
    },
    {
      id: 6,
      name: "Python",
      icon: FaPython,
      level: 65,
      category: "Backend",
      color: "#3776ab"
    },
    {
      id: 7,
      name: "FastAPI",
      icon: SiFastapi,
      level: 60,
      category: "Backend",
      color: "#009688"
    },
    {
      id: 8,
      name: "MySQL",
      icon: SiMysql,
      level: 75,
      category: "Database",
      color: "#4479a1"
    },
    {
      id: 9,
      name: "Git/GitHub",
      icon: FaGitAlt,
      level: 80,
      category: "Tools",
      color: "#f05032"
    }
  ];

  const categories = ["Frontend", "Backend", "Database", "Tools"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
    <section className="skills" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-header"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="section-title">Habilidades Técnicas</h2>
          <p className="section-subtitle">Tecnologías y herramientas que domino</p>
        </motion.div>

        <motion.div
          className="skills-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.div
              key={category}
              className="skills-category"
              variants={itemVariants}
            >
              <h3 className="category-title">{category}</h3>
              <div className="skills-grid">
                {skills
                  .filter(skill => skill.category === category)
                  .map((skill) => (
                    <motion.div
                      key={skill.id}
                      className="skill-card"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="skill-icon" style={{ color: skill.color }}>
                        {React.createElement(skill.icon as any)}
                      </div>
                      <h4 className="skill-name">{skill.name}</h4>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress"
                          style={{ 
                            width: `${skill.level}%`,
                            backgroundColor: skill.color
                          }}
                        />
                      </div>
                      <span className="skill-level">{skill.level}%</span>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="skills-summary"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="summary-card">
            <h3>Resumen de Habilidades</h3>
            <div className="skills-highlights">
              <div className="highlight-item">
                <span className="highlight-number">9</span>
                <span className="highlight-text">Tecnologías</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">4</span>
                <span className="highlight-text">Categorías</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">75%</span>
                <span className="highlight-text">Promedio</span>
              </div>
              <div className="highlight-item">
                <span className="highlight-number">100%</span>
                <span className="highlight-text">Compromiso</span>
              </div>
            </div>
            <p className="skills-note">
              Me mantengo constantemente actualizado con las últimas tecnologías y mejores prácticas. 
              Mi enfoque es desarrollar aplicaciones escalables, mantenibles y de alta calidad.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills; 