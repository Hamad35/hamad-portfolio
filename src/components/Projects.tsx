import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, GitBranch } from 'lucide-react';
import { useMemo, useState } from 'react';
import { projectCategories, projects, type ProjectCategory } from '../data/portfolio';
import { Section } from './Section';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(
    () => projects.filter((project) => activeCategory === 'All' || project.category === activeCategory),
    [activeCategory],
  );

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work with product polish and measurable outcomes."
      intro="Explore a curated set of web, mobile, WordPress, and marketing systems designed for performance, clarity, and trust."
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${activeCategory === category ? 'filter-pill-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.title}
                className="glass-card group flex min-h-[390px] flex-col overflow-hidden p-5"
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 24 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -8 }}
              >
                <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl bg-[#0B0F19]">
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(124,58,237,0.85),rgba(6,182,212,0.75))]" />
                  <div className="absolute inset-4 grid place-items-center rounded-2xl border border-white/20 bg-white/10 text-center text-white backdrop-blur-sm">
                    <span className="text-4xl font-semibold">{project.title.slice(0, 2)}</span>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-950">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#06B6D4]">{project.metric}</p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{project.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full bg-slate-950/5 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <a href={project.github} className="compact-button" target="_blank" rel="noreferrer">
                      <GitBranch size={16} />
                      GitHub
                    </a>
                    <a href={project.demo} className="compact-button compact-button-primary" target="_blank" rel="noreferrer">
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}
