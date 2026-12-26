import { motion } from 'framer-motion';
import { Trophy, Users, Medal, Mic, HelpCircle, Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

const ICON_MAP = {
  Achievement: Trophy,
  'Project Leadership': Users,
  Sports: Medal,
  Leadership: Award,
  'Public Speaking': Mic,
  Quiz: HelpCircle,
};

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Achievements &amp; Activities</span>
          <h2 className="section-title">Hackathons, Leadership &amp; Extra-Curriculars</h2>
          <p className="section-subtitle">
            Competitions, team leadership, sports, and campus activities alongside my engineering
            studies.
          </p>
        </motion.div>

        <div className="timeline">
          {ACHIEVEMENTS.map((item, index) => {
            const IconComponent = ICON_MAP[item.type] || Trophy;
            const isViolet = item.accent === 'violet';

            return (
              <motion.article
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <span
                  className={`timeline-marker ${isViolet ? 'violet' : ''}`}
                  aria-hidden="true"
                />
                <div className="timeline-card">
                  <div className="timeline-card-top">
                    <span className={`timeline-badge ${isViolet ? 'violet' : ''}`}>
                      <IconComponent size={14} />
                      {item.type}
                    </span>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-org">{item.organization}</p>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
