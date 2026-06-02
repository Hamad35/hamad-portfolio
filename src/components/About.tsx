import { motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { experiences, timeline } from '../data/portfolio';
import { Section } from './Section';

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="A practical creative partner for web, cloud, and growth."
      intro="I help founders, agencies, and teams turn ideas into refined digital experiences with clean engineering, sharp positioning, and measurable business outcomes."
    >
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          className="glass-card p-6 md:p-8"
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="text-lg leading-8 text-slate-700 dark:text-slate-200">
            My work blends frontend development, mobile thinking, WordPress implementation, AWS deployment, SEO, email marketing, and paid acquisition. That mix lets me build websites and apps that look premium, load quickly, and support the growth systems around them.
          </p>
          <p className="mt-5 text-lg leading-8 text-slate-700 dark:text-slate-200">
            I care about interfaces that feel calm, clear, and useful. Every section, animation, card, and call to action is designed to help a real visitor trust the brand and take the next step.
          </p>
        </motion.div>

        <div className="grid gap-6">
          <div className="glass-card p-6 md:p-8">
            <h3 className="text-xl font-semibold text-slate-950 dark:text-white">Timeline</h3>
            <div className="mt-6 grid gap-5">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="relative grid gap-3 border-l border-[#7C3AED]/25 pl-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-white bg-[#7C3AED] dark:border-[#111827]" />
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#7C3AED]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7C3AED] dark:text-cyan-200">
                    <CalendarDays size={14} />
                    {item.period}
                  </span>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-950 dark:text-white">{item.title}</h4>
                    <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;

              return (
                <motion.div
                  key={experience.title}
                  className="glass-card p-5"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                >
                  <span className="icon-tile">
                    <Icon size={20} />
                  </span>
                  <h4 className="mt-5 text-base font-semibold text-slate-950 dark:text-white">{experience.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{experience.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
