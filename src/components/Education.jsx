import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic Background</h2>
          <p className="section-subtitle">
            Academic qualifications in Information Science and Engineering and CBSE schooling.
          </p>
        </motion.div>

        <div className="timeline">
          {EDUCATION.map((edu, index) => {
            const isViolet = edu.accent === 'violet';

            return (
              <motion.article
                key={edu.id}
                className="timeline-item"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <span
                  className={`timeline-marker ${isViolet ? 'violet' : ''}`}
                  aria-hidden="true"
                />
                <div className="timeline-card">
                  <div className="timeline-card-top">
                    <span className={`timeline-badge ${isViolet ? 'violet' : ''}`}>
                      <GraduationCap size={14} />
                      {edu.badge}
                    </span>
                    <span className="timeline-period">{edu.period}</span>
                  </div>
                  <h3 className="timeline-title">
                    {edu.degree} &mdash; {edu.field}
                  </h3>
                  <p className="timeline-org">{edu.institution}</p>
                  <div className="education-meta-row">
                    <span className="education-score">
                      <Award size={14} />
                      {edu.score}
                    </span>
                    <span className="education-location">
                      <MapPin size={14} />
                      {edu.location}
                    </span>
                  </div>
                  {edu.status && <p className="timeline-desc">{edu.status}</p>}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
