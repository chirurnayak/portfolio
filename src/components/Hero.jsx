import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Terminal, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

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
              Open to Opportunities
            </span>
          </motion.div>

          <motion.h1 className="hero-title" variants={itemVariants}>
            Hi, I&apos;m <span className="gradient-text">Chirag Nayak.</span>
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
            <span>Java &bull; React &bull; Python</span>
          </motion.div>

          <div className="dev-card" aria-label="Developer profile summary card">
            <div className="dev-card-header">
              <div className="window-dots" aria-hidden="true">
                <span className="window-dot dot-red" />
                <span className="window-dot dot-yellow" />
                <span className="window-dot dot-green" />
              </div>
              <span className="dev-card-filename">developer.config.js</span>
            </div>

            <div className="dev-card-body">
              <div className="code-line">
                <span className="line-num">1</span>
                <span>
                  <span className="tok-kw">const</span>{' '}
                  <span className="tok-var">developer</span>{' '}
                  <span className="tok-punct">=</span>{' '}
                  <span className="tok-punct">{'{'}</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">2</span>
                <span>
                  &nbsp;&nbsp;<span className="tok-prop">name</span>
                  <span className="tok-punct">:</span>{' '}
                  <span className="tok-str">&apos;Chirag R Nayak&apos;</span>
                  <span className="tok-punct">,</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">3</span>
                <span>
                  &nbsp;&nbsp;<span className="tok-prop">degree</span>
                  <span className="tok-punct">:</span>{' '}
                  <span className="tok-str">&apos;B.E. ISE&apos;</span>
                  <span className="tok-punct">,</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">4</span>
                <span>
                  &nbsp;&nbsp;<span className="tok-prop">location</span>
                  <span className="tok-punct">:</span>{' '}
                  <span className="tok-str">&apos;Mangalore, IN&apos;</span>
                  <span className="tok-punct">,</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">5</span>
                <span>
                  &nbsp;&nbsp;<span className="tok-prop">graduation</span>
                  <span className="tok-punct">:</span>{' '}
                  <span className="tok-num">2028</span>
                  <span className="tok-punct">,</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">6</span>
                <span>
                  &nbsp;&nbsp;<span className="tok-prop">focus</span>
                  <span className="tok-punct">:</span>{' '}
                  <span className="tok-punct">[</span>
                  <span className="tok-str">&apos;Full-Stack&apos;</span>
                  <span className="tok-punct">,</span>{' '}
                  <span className="tok-str">&apos;Java&apos;</span>
                  <span className="tok-punct">,</span>{' '}
                  <span className="tok-str">&apos;AI&apos;</span>
                  <span className="tok-punct">]</span>
                </span>
              </div>
              <div className="code-line">
                <span className="line-num">7</span>
                <span>
                  <span className="tok-punct">{'}'}</span>
                  <span className="tok-punct">;</span>
                </span>
              </div>
            </div>

            <div className="dev-card-footer">
              <div className="dev-stat">
                <span className="dev-stat-value">3rd Year</span>
                <span className="dev-stat-label">B.E. ISE</span>
              </div>
              <div className="dev-stat">
                <span className="dev-stat-value">6+</span>
                <span className="dev-stat-label">Projects</span>
              </div>
              <div className="dev-stat">
                <span className="dev-stat-value">2028</span>
                <span className="dev-stat-label">Graduating</span>
              </div>
            </div>
          </div>

          <motion.div
            className="floating-pill floating-pill-bottom"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sparkles size={15} color="#A78BFA" />
            <span>CEATHERION-2026 Runner-Up</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
