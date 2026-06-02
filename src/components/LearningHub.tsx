import { motion } from 'framer-motion';
import { ArrowRight, Clock3 } from 'lucide-react';
import { courses, learningHighlights } from '../data/portfolio';
import { Section } from './Section';

export function LearningHub() {
  return (
    <Section
      id="learn"
      eyebrow="Learning Hub"
      title="Practical courses for developers, marketers, and founders."
      intro="Focused learning paths built around real tools, live projects, and the skills needed to launch, improve, and grow digital products."
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {learningHighlights.map((highlight) => {
            const Icon = highlight.icon;

            return (
              <div key={highlight.label} className="glass-card flex items-center gap-4 px-5 py-4">
                <span className="icon-tile h-11 w-11">
                  <Icon size={18} />
                </span>
                <span className="font-semibold text-slate-950 dark:text-white">{highlight.label}</span>
              </div>
            );
          })}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course, index) => (
            <motion.article
              key={course.title}
              className="glass-card flex min-h-[260px] flex-col p-6"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: index * 0.04 }}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold text-slate-950 dark:text-white">{course.title}</h3>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#06B6D4]/10 px-3 py-1 text-xs font-semibold text-[#0891B2] dark:text-cyan-200">
                  <Clock3 size={14} />
                  {course.duration}
                </span>
              </div>
              <p className="mt-4 flex-1 leading-7 text-slate-600 dark:text-slate-300">{course.description}</p>
              <a href="#contact" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#7C3AED] dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-200">
                Contact
                <ArrowRight size={16} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
