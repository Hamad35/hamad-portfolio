import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { navItems } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/60 bg-white/75 px-4 py-3 shadow-2xl shadow-violet-950/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/75 dark:shadow-black/20">
        <a href="#home" className="flex items-center gap-3" onClick={closeMenu} aria-label="Hamad portfolio home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#7C3AED] text-sm font-bold text-white shadow-lg shadow-violet-600/30">
            H
          </span>
          <span className="hidden text-sm font-semibold uppercase tracking-[0.3em] text-slate-950 dark:text-slate-50 sm:inline">
            Hamad
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#contact" className="hidden rounded-full bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:bg-[#6D28D9] md:inline-flex">
            Hire Me
          </a>
          <button className="icon-button lg:hidden" type="button" onClick={() => setIsOpen((value) => !value)} aria-label="Open menu">
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-3xl border border-white/60 bg-white/90 p-3 shadow-2xl shadow-violet-950/10 backdrop-blur-2xl dark:border-white/10 dark:bg-[#111827]/95 lg:hidden"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid gap-1">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="nav-link justify-center py-3" onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
              <a href="#contact" className="mt-2 rounded-full bg-[#7C3AED] px-5 py-3 text-center text-sm font-semibold text-white" onClick={closeMenu}>
                Hire Me
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
