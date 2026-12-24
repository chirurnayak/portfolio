import { motion } from 'framer-motion';
import { GraduationCap, Code2, Cpu, Sparkles, MapPin, Calendar } from 'lucide-react';
import { ABOUT_CARDS, PERSONAL_INFO } from '../data/portfolioData';

const ICON_MAP = {
  GraduationCap,
  Code2,
  Cpu,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">Building Practical Software Through Continuous Learning</h2>
          <p className="section-subtitle">
            Combining strong computer science fundamentals with hands-on application development.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-story"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <p>
              I am <strong>{PERSONAL_INFO.name}</strong>, a{' '}
              <strong>{PERSONAL_INFO.role}</strong> at{' '}
              <strong>{PERSONAL_INFO.college}</strong>. My journey in technology is driven by
              curiosity about how software systems work and how thoughtful engineering can solve
              everyday problems.
            </p>
            <p>
              From developing database-backed Java applications to building AI-powered study and
              accessibility tools with React and Python, I enjoy turning ideas into reliable,
              user-friendly software.
            </p>
            <p>
              I am currently strengthening my foundation in Data Structures, Object-Oriented
              Programming, and full-stack web development while staying open to internships,
              collaborative projects, and new learning opportunities.
            </p>

            <div className="about-meta-strip">
              <span className="meta-chip">
                <MapPin size={16} />
                {PERSONAL_INFO.location}
              </span>
              <span className="meta-chip">
                <Calendar size={16} />
                Class of {PERSONAL_INFO.graduation}
              </span>
            </div>
          </motion.div>

          <div className="about-cards-grid">
            {ABOUT_CARDS.map((card, index) => {
              const IconComponent = ICON_MAP[card.icon] || Code2;
              return (
                <motion.article
                  key={card.id}
                  className="info-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <div className="info-card-icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
