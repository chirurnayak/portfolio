import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck, Link2Off } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-title">Verified Credentials &amp; Courses</h2>
          <p className="section-subtitle">
            Technical certifications earned through NPTEL, SoloLearn, and Spoken Tutorial IIT Bombay.
          </p>
        </motion.div>

        <div className="certifications-grid">
          {CERTIFICATIONS.map((cert, index) => {
            const isViolet = cert.accent === 'violet';
            return (
              <motion.article
                key={cert.id}
                className="cert-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                whileHover={{ y: -4 }}
              >
                <div className="cert-card-top">
                  <div
                    className={`cert-icon ${isViolet ? 'violet' : ''}`}
                    aria-hidden="true"
                  >
                    <Award size={20} />
                  </div>
                  {cert.verificationUrl ? (
                    <span className="cert-verified-pill">
                      <ShieldCheck size={13} />
                      Verified Link
                    </span>
                  ) : (
                    <span className="cert-unlinked-pill">
                      <Link2Off size={13} />
                      No URL in Resume
                    </span>
                  )}
                </div>

                <div className="cert-body">
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                </div>

                <div className="cert-footer">
                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-btn"
                      aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={15} />
                    </a>
                  ) : (
                    <span className="cert-unavailable">
                      Verification link unavailable
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
