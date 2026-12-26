import { motion } from 'framer-motion';
import { FolderGit2, Github, Award, ArrowUpRight, ExternalLink } from 'lucide-react';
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
            Projects from my resume, each linked directly to its corresponding GitHub repository.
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
                {project.role && (
                  <p className="project-role">Role: {project.role}</p>
                )}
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
                  <div className="project-btn-group">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-live-btn"
                        aria-label={`View live demo of ${project.title}`}
                      >
                        <ExternalLink size={15} />
                        <span>View Project</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-github-btn"
                        aria-label={`View source code for ${project.title} on GitHub`}
                      >
                        <Github size={16} />
                        <span>View Source Code</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
