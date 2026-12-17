import { motion } from 'framer-motion';
import { ArrowUpRight, Braces, BrainCircuit, Code2 } from 'lucide-react';

const interests = [
  { icon: Code2, title: 'Competitive programming', detail: 'LeetCode · Codeforces · AtCoder' },
  { icon: Braces, title: 'Full-stack development', detail: 'Useful products, from interface to API' },
  { icon: BrainCircuit, title: 'Machine learning', detail: 'Practical ideas powered by data and AI' },
];

export default function About() {
  return (
    <section className="section-wrap content-section" id="about" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="section-kicker">01 / About</p>
        <h2 id="about-title">Building with curiosity<span className="accent">.</span></h2>
      </div>
      <div className="about-layout">
        <motion.div
          className="about-copy"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <p className="about-lead">
            I&apos;m a B.Tech Information Technology student who enjoys solving problems and
            shipping thoughtful software.
          </p>
          <p className="muted-copy">
            I move between algorithmic challenges, full-stack product work, and machine-learning
            experiments. I care about clear interfaces, solid fundamentals, and learning by
            building.
          </p>
          <a
            className="text-link"
            href="https://github.com/vasanthakumar-saravanan"
            target="_blank"
            rel="noreferrer"
          >
            More about my work <ArrowUpRight size={15} />
          </a>
        </motion.div>
        <div className="interest-list">
          {interests.map(({ icon: Icon, title, detail }, index) => (
            <motion.article
              className="interest-item"
              key={title}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <span className="interest-icon"><Icon size={18} strokeWidth={1.7} /></span>
              <div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
              <span className="interest-number">0{index + 1}</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
