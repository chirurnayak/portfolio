import { motion } from 'framer-motion';
import { Terminal, Layout, Database, BookOpen, Wrench, Users } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  Terminal,
  Layout,
  Database,
  BookOpen,
  Wrench,
  Users,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">Technologies &amp; Core Foundations</h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, computer science fundamentals, and collaborative skills.
          </p>
        </motion.div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category, index) => {
            const IconComponent = CATEGORY_ICONS[category.icon] || Terminal;
            return (
              <motion.article
                key={category.id}
                className="skill-category-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
              >
                <div className="skill-category-header">
                  <div className="skill-category-icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <h3 className="skill-category-title">{category.title}</h3>
                </div>

                <div className="skill-pills">
                  {category.skills.map((skill) => (
                    <span key={skill} className="skill-pill">
                      <span className="skill-pill-dot" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
