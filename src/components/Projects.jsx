import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <section className="section-wrap content-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading section-heading-row">
        <div>
          <p className="section-kicker">02 / Selected work</p>
          <h2 id="projects-title">Things I&apos;ve built<span className="accent">.</span></h2>
        </div>
        <a
          className="text-link all-projects-link"
          href="https://github.com/vasanthakumar-saravanan?tab=repositories"
          target="_blank"
          rel="noreferrer"
        >
          All repositories <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card${project.featured ? ' project-card-featured' : ''}`}
            key={project.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <div className="project-card-top">
              <span className="project-type">{project.category}</span>
              <span className="project-count">0{index + 1}</span>
            </div>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
            <ul className="tag-list" aria-label="Technologies">
              {project.stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="project-links">
              <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.name} source repository`}>
                <Github size={16} /> Source <ArrowUpRight size={13} />
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}>
                  <ExternalLink size={15} /> Live demo
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
