import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Terminal, GraduationCap, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import profilePhoto from '../assets/chirag-profile.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <span className="status-badge">
              <span className="status-dot" aria-hidden="true" />
              Open to Internship Opportunities
            </span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Hi, I&apos;m <span className="gradient-text">Chirag R Nayak.</span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            {PERSONAL_INFO.subtitle}
          </motion.p>

          <motion.p className="hero-description" variants={itemVariants}>
            {PERSONAL_INFO.intro}
          </motion.p>

          <motion.div className="hero-actions" variants={itemVariants}>
            <a href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowRight size={17} />
            </a>
            <a
              href="/Chirag_R_Nayak_Resume.pdf"
              download="Chirag_R_Nayak_Resume.pdf"
              className="btn btn-secondary"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} />
              <span>Get In Touch</span>
            </a>
          </motion.div>

          <motion.div className="hero-socials" variants={itemVariants}>
            <span className="hero-social-label">Connect:</span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub Profile"
            >
              <Github size={19} />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={19} />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="social-icon-btn"
              aria-label="Email Chirag R Nayak"
            >
              <Mail size={19} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-visual-glow" aria-hidden="true" />

          <motion.div
            className="floating-pill floating-pill-top"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Terminal size={15} color="#60A5FA" />
            <span>Java &bull; Python &bull; React</span>
          </motion.div>

          <div className="hero-portrait-card">
            <div className="hero-portrait-frame">
              <img
                src={profilePhoto}
                alt="Chirag R Nayak — Information Science and Engineering Student"
                className="hero-portrait-img"
              />
            </div>

            <div className="hero-portrait-info">
              <div className="hero-portrait-identity">
                <span className="hero-portrait-name">{PERSONAL_INFO.name}</span>
                <span className="hero-portrait-role">
                  <GraduationCap size={14} />
                  B.E. ISE &bull; Class of {PERSONAL_INFO.graduation}
                </span>
              </div>

              <div className="dev-card-footer">
                <div className="dev-stat">
                  <span className="dev-stat-value">3rd Year</span>
                  <span className="dev-stat-label">ISE</span>
                </div>
                <div className="dev-stat">
                  <span className="dev-stat-value">{PERSONAL_INFO.cgpa}</span>
                  <span className="dev-stat-label">CGPA</span>
                </div>
                <div className="dev-stat">
                  <span className="dev-stat-value">4+</span>
                  <span className="dev-stat-label">Projects</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
