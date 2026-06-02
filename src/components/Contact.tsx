import { motion } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';
import { contactLinks } from '../data/portfolio';
import { Section } from './Section';

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Tell me what you want to build next."
      intro="Share the project, service, or course you are interested in. I will help you shape a clear next step."
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_0.8fr]">
        <motion.form
          className="glass-card grid gap-4 p-6 md:p-8"
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="field-label">
              Name
              <input className="field-input" type="text" placeholder="Your name" />
            </label>
            <label className="field-label">
              Email
              <input className="field-input" type="email" placeholder="you@example.com" />
            </label>
          </div>
          <label className="field-label">
            Subject
            <input className="field-input" type="text" placeholder="Project, service, or course" />
          </label>
          <label className="field-label">
            Message
            <textarea className="field-input min-h-36 resize-none" placeholder="What are we building?" />
          </label>
          <button className="primary-button w-full justify-center sm:w-fit" type="submit">
            Send Message
            <Send size={18} />
          </button>
        </motion.form>

        <motion.aside
          className="glass-card flex flex-col justify-between p-6 md:p-8"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="section-eyebrow">Direct Links</span>
            <h3 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-white">Prefer a faster route?</h3>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
              Use WhatsApp for quick project conversations, email for detailed briefs, or LinkedIn for professional collaboration.
            </p>
          </div>

          <div className="mt-8 grid gap-3">
            {contactLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a key={link.label} href={link.href} className="contact-link" target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                  <span className="icon-tile h-11 w-11">
                    <Icon size={18} />
                  </span>
                  <span>{link.label}</span>
                  <ArrowRight className="ml-auto" size={18} />
                </a>
              );
            })}
          </div>
        </motion.aside>
      </div>
    </Section>
  );
}
