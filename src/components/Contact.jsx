import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const contacts = [
  {
    label: 'Email',
    value: 'vasanthakumar.saravanan.01@gmail.com',
    href: 'mailto:vasanthakumar.saravanan.01@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'vasanthakumar-saravanan',
    href: 'https://github.com/vasanthakumar-saravanan',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://www.linkedin.com/in/vasanthakumar-s7/',
    icon: Linkedin,
  },
];

export default function Contact() {
  return (
    <section className="section-wrap content-section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45 }}
        >
          <p className="section-kicker">04 / Get in touch</p>
          <h2 id="contact-title">Have a good one in mind<span className="accent">?</span></h2>
          <p className="muted-copy">I&apos;m always glad to meet curious people and talk about building useful things.</p>
        </motion.div>
        <div className="contact-links">
          {contacts.map(({ label, value, href, icon: Icon }) => (
            <a
              className="contact-link"
              href={href}
              key={label}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noreferrer'}
            >
              <span className="contact-link-icon"><Icon size={17} /></span>
              <span className="contact-link-copy"><span>{label}</span><strong>{value}</strong></span>
              <ArrowUpRight size={16} className="contact-arrow" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
