import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';

const groups = [
  { title: 'Languages', items: ['Java', 'Python', 'C', 'JavaScript', 'TypeScript', 'HTML & CSS'] },
  { title: 'Web & backend', items: ['React', 'Node.js', 'REST APIs', 'Full-stack development'] },
  { title: 'Cloud, data & tools', items: ['PostgreSQL', 'Docker', 'Git & GitHub', 'VS Code', 'Machine learning'] },
];

const certifications = [
  'Redis Associate Developer',
  'Oracle Cloud Infrastructure Foundations Associate',
];

export default function Skills() {
  return (
    <section className="section-wrap content-section" id="skills" aria-labelledby="skills-title">
      <div className="section-heading">
        <p className="section-kicker">03 / Toolkit</p>
        <h2 id="skills-title">Skills & credentials<span className="accent">.</span></h2>
      </div>
      <div className="skills-layout">
        <div className="skill-groups">
          {groups.map((group, index) => (
            <motion.div
              className="skill-group"
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
            >
              <h3>{group.title}</h3>
              <ul className="tag-list">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
        <div className="cert-card">
          <p className="mono-label">CERTIFICATIONS</p>
          {certifications.map((certification) => (
            <div className="cert-item" key={certification}>
              <span className="cert-icon"><BadgeCheck size={17} /></span>
              <span>{certification}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
