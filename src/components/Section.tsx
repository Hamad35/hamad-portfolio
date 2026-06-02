import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Section({ id, eyebrow, title, intro, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`section-shell scroll-mt-24 ${className}`}>
      <motion.div
        className="mx-auto mb-10 max-w-3xl text-center md:mb-14"
        variants={headerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
      >
        <span className="section-eyebrow">{eyebrow}</span>
        <h2 className="mt-4 text-3xl font-semibold text-slate-950 dark:text-slate-50 md:text-5xl">{title}</h2>
        {intro ? <p className="mt-5 text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">{intro}</p> : null}
      </motion.div>
      {children}
    </section>
  );
}
