import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import heroImage from '../assets/profile-card.svg';
import { stats } from '../data/portfolio';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.18 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden px-4 pb-20 pt-32 md:px-6 md:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-16 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7C3AED]/20 blur-3xl" />
        <div className="absolute bottom-20 right-8 h-64 w-64 rounded-full bg-[#06B6D4]/20 blur-3xl" />
      </div>

      <motion.span
        className="floating-shape left-[8%] top-[28%] h-16 w-16 border-[#06B6D4]/40"
        animate={{ y: [0, -18, 0], rotate: [0, 14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="floating-shape bottom-[20%] right-[10%] h-20 w-20 border-[#7C3AED]/45"
        animate={{ y: [0, 20, 0], rotate: [0, -18, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/25 bg-white/70 px-4 py-2 text-sm font-medium text-[#7C3AED] shadow-lg shadow-violet-950/5 backdrop-blur-xl dark:bg-white/5 dark:text-cyan-200">
            <Sparkles size={16} />
            Premium developer portfolio
          </motion.div>

          <motion.h1 variants={itemVariants} className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.03] text-slate-950 dark:text-[#F8FAFC] md:text-7xl xl:text-8xl">
            Building elegant digital products for modern brands.
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 md:text-xl">
            I am Hamad, a developer and growth specialist crafting React apps, Flutter experiences, WordPress platforms, cloud solutions, and performance marketing systems.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="primary-button">
              View Projects
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="secondary-button">
              Download CV
              <Download size={18} />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card px-4 py-5 text-center">
                <strong className="block text-2xl font-semibold text-slate-950 dark:text-white">{stat.value}</strong>
                <span className="mt-1 block text-xs font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[520px]"
          initial={{ opacity: 0, scale: 0.92, y: 36 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[#7C3AED]/30 via-transparent to-[#06B6D4]/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/60 p-4 shadow-2xl shadow-violet-950/10 backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 dark:shadow-black/40">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-[#111827]">
              <img src={heroImage} alt="Hamad profile portrait" className="h-full w-full object-cover" />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-[#0B0F19]/70 p-4 text-white backdrop-blur-xl">
                <p className="text-sm font-medium text-cyan-200">Available for premium builds</p>
                <p className="mt-1 text-2xl font-semibold">React + Cloud + Growth</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
