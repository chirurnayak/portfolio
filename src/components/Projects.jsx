import { motion } from 'framer-motion';
import { FolderGit2, Github, Award, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Projects</span>
          <h2 className="section-title">Featured Work &amp; Applications</h2>
          <p className="section-subtitle">
            A selection of academic, AI-assisted, and software engineering projects I have built.
          </p>
        </motion.div>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -5 }}
            >
              <div>
                <div className="project-top">
                  <div className="project-folder-icon" aria-hidden="true">
                    <FolderGit2 size={20} />
                  </div>
                  {project.achievement && (
                    <span className="project-achievement-badge">
                      <Award size={14} />
                      CEATHERION-2026 Runner-Up
                    </span>
                  )}
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                {project.achievement && (
                  <p className="project-highlight">{project.achievement}</p>
                )}
              </div>

              <div className="project-footer">
                <div className="project-tags" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-btn"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                    <ArrowUpRight size={14} />
                  </a>
                  {project.isPlaceholderRepo && (
                    <span className="project-repo-note">Profile link (repo TBD)</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
