import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero section-wrap" aria-labelledby="hero-title">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <p className="eyebrow"><span className="status-dot" /> Available to build something meaningful</p>
          <h1 id="hero-title">
            Vasanthakumar
            <span>Saravanan<span className="accent">.</span></span>
          </h1>
          <p className="hero-summary">
            Pre-final year B.Tech IT student at St. Joseph&apos;s Institute of Technology, Chennai.
            Competitive programmer and full-stack / ML builder.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View projects <ArrowDown size={16} />
            </a>
            <a
              className="button button-secondary"
              href="https://github.com/vasanthakumar-saravanan"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GitHub <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
        <motion.aside
          className="hero-aside"
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: 'easeOut' }}
          aria-label="At a glance"
        >
          <div className="aside-topline">
            <span className="mono-label">A LITTLE ABOUT ME</span>
            <span className="aside-index">01 / 04</span>
          </div>
          <div className="aside-monogram" aria-hidden="true">VS<span>.</span></div>
          <p className="aside-note">
            Curious by default. I like turning complex ideas into useful, thoughtful software.
          </p>
          <div className="aside-bottomline">
            <span>Chennai, India</span>
            <span className="mono-label">13° 04&apos; N</span>
          </div>
        </motion.aside>
      </div>
      <div className="hero-footnote">
        <span className="mono-label">SCROLL TO EXPLORE</span>
        <span className="hero-line" />
        <span className="mono-label">01 — 05</span>
      </div>
    </section>
  );
}
