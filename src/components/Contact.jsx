import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send, Info, CheckCircle2, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validatedPreview, setValidatedPreview] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (validatedPreview) {
      setValidatedPreview(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedPreview(false);
      return;
    }

    setErrors({});
    setValidatedPreview(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s Build Something Together.</h2>
          <p className="section-subtitle">
            Open to software development internship opportunities, collaborative projects, and
            engineering discussions.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h3>Direct Channels</h3>
              <p className="contact-info-text">
                Reach out directly via email, phone, GitHub, or LinkedIn.
              </p>
            </div>

            <div className="contact-links">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="contact-link-item">
                <span className="contact-link-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="contact-link-label">Email</span>
                  <span className="contact-link-value">{PERSONAL_INFO.email}</span>
                </span>
              </a>

              <a href={`tel:${PERSONAL_INFO.phone}`} className="contact-link-item">
                <span className="contact-link-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="contact-link-label">Phone</span>
                  <span className="contact-link-value">+91 {PERSONAL_INFO.phone}</span>
                </span>
              </a>

              <div className="contact-link-item">
                <span className="contact-link-icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="contact-link-label">Location</span>
                  <span className="contact-link-value">{PERSONAL_INFO.location}</span>
                </span>
              </div>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <span className="contact-link-icon" aria-hidden="true">
                  <Github size={18} />
                </span>
                <span>
                  <span className="contact-link-label">GitHub</span>
                  <span className="contact-link-value">github.com/chirurnayak</span>
                </span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-item"
              >
                <span className="contact-link-icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <span>
                  <span className="contact-link-label">LinkedIn</span>
                  <span className="contact-link-value">linkedin.com/in/chirag-r-nayak</span>
                </span>
              </a>

              <a
                href="/Chirag_R_Nayak_Resume.pdf"
                download="Chirag_R_Nayak_Resume.pdf"
                className="contact-link-item"
              >
                <span className="contact-link-icon" aria-hidden="true">
                  <Download size={18} />
                </span>
                <span>
                  <span className="contact-link-label">Resume (PDF)</span>
                  <span className="contact-link-value">Download Chirag_R_Nayak_Resume.pdf</span>
                </span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input ${errors.name ? 'invalid' : ''}`}
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="name-error" className="form-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input ${errors.email ? 'invalid' : ''}`}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="email-error" className="form-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'invalid' : ''}`}
                  placeholder="Internship opportunity / Project collaboration"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && (
                  <span id="subject-error" className="form-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className={`form-textarea ${errors.message ? 'invalid' : ''}`}
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <span id="message-error" className="form-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {validatedPreview ? (
                <div className="form-notice" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Form validated! Since no backend email service is configured, this message was
                    not sent automatically. Click to{' '}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                        formData.subject
                      )}&body=${encodeURIComponent(
                        `Hi Chirag,\n\n${formData.message}\n\n— ${formData.name} (${formData.email})`
                      )}`}
                      style={{ textDecoration: 'underline', color: '#93c5fd' }}
                    >
                      open your email client
                    </a>{' '}
                    with this message pre-filled.
                  </span>
                </div>
              ) : (
                <div className="form-notice">
                  <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    Frontend validation is active. Submitting prepares a pre-filled email draft for{' '}
                    {PERSONAL_INFO.email} without pretending to send via a backend.
                  </span>
                </div>
              )}

              <button type="submit" className="btn btn-primary">
                <Send size={16} />
                <span>Validate &amp; Prepare Email</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
